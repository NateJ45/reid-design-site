// Run: node --test scripts/lib/og-margins.test.mjs
// Draws real share cards and measures them: no word may come closer than
// CARD.safe (48px) to an edge. It exists because a newer satori counted the
// column's padding outside its height and put the last line on the bottom edge,
// which nobody saw until the live pictures were opened (2027-01-01).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { CARD, createRenderer, prepareCard } from './og-render.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));

// The brand fonts are fetched, never committed.
if (!existsSync(`${root}/scripts/.og-fonts/Zodiak-300.woff`)) {
  execFileSync(process.execPath, ['scripts/fetch-fonts.mjs'], { cwd: root, stdio: 'inherit' });
}

const base = {
  tone: 'walnut',
  kind: 'page',
  nameTag: { name: 'Staci Perkins', role: 'Designer and owner' },
};
const CARDS = {
  'a short name and a fact': { ...base, tone: 'paper', label: 'Portfolio', fact: '21 photos' },
  'a long name and a line': {
    ...base,
    label: 'Kitchen and pantry organizing for young families',
    line: 'Plainfield and Indianapolis, by appointment',
  },
  'a long project title': {
    ...base,
    kind: 'project',
    label: 'Portfolio',
    title: 'A young family dining room, quietly repaired and enlarged for big gatherings',
    fact: 'Plainfield',
  },
  'the price tag': {
    ...base,
    label: 'Contact',
    tag: { label: 'Book a consult', price: '$225' },
  },
  'the tape measure': { ...base, label: 'Process', fact: '4 steps', object: 'tape' },
};

const pixels = (png) => sharp(png).removeAlpha().raw().toBuffer();

test('every word stays inside the margin', async () => {
  const renderer = await createRenderer({ root });
  for (const [name, card] of Object.entries(CARDS)) {
    const prepared = await prepareCard(card, null, { root, warn: () => {} });
    const [a, b] = await Promise.all([
      pixels(await renderer.render(prepared)),
      pixels(prepared.background),
    ]);
    let [left, top, right, bottom] = [CARD.width, CARD.height, 0, 0];
    for (let y = 0; y < CARD.height; y++) {
      // The left strip holds the photo and the name tag, checked by eye.
      for (let x = 360; x < CARD.width; x++) {
        const i = (y * CARD.width + x) * 3;
        const diff =
          Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
        if (diff < 60) continue;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
      }
    }
    assert.ok(bottom > 0, `${name}: no words were drawn`);
    assert.ok(top >= CARD.safe, `${name}: top ${top}px`);
    assert.ok(CARD.width - 1 - right >= CARD.safe, `${name}: right ${CARD.width - 1 - right}px`);
    assert.ok(
      CARD.height - 1 - bottom >= CARD.safe,
      `${name}: bottom ${CARD.height - 1 - bottom}px`,
    );
  }
});
