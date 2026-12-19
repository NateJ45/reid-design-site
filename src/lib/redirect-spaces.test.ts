import { test } from 'vitest';
import assert from 'node:assert/strict';
import { buildRedirectMap } from './redirects.ts';
import { leaveOutSpacedRedirects } from './redirect-spaces.ts';

// The entry that stopped every deploy on 2026-12-19.
const CHRISTMAS = {
  from: '/post/Christmas Eve 2026',
  to: '/post/Christmas_Eve_2026',
  permanent: true,
};

test('a redirect with spaces in its old address is left out and named', () => {
  const good = { from: '/team', to: '/ministers', permanent: true };
  const { usable, skipped } = leaveOutSpacedRedirects([CHRISTMAS, good]);
  assert.deepEqual(usable, [good]);
  assert.deepEqual(skipped, ['"/post/Christmas Eve 2026" to "/post/Christmas_Eve_2026"']);
});

test('spaces in the new address, tabs and off-site links are caught too', () => {
  const { usable, skipped } = leaveOutSpacedRedirects([
    { from: '/a', to: '/b c' },
    { from: '/a\tb', to: '/c' },
    { from: '/d', to: 'https://example.org/a b' },
  ]);
  assert.deepEqual(usable, []);
  assert.equal(skipped.length, 3);
});

test('every address that is kept is one piece, so each rule stays valid', () => {
  const { usable } = leaveOutSpacedRedirects([CHRISTMAS, { from: ' /old ', to: '/new ' }]);
  const map = buildRedirectMap(usable);
  assert.deepEqual(map, { '/old': { status: 301, destination: '/new' } });
  for (const [from, { destination }] of Object.entries(map)) {
    assert.doesNotMatch(from + destination, /\s/);
  }
});

test('an empty list and a missing side are left to buildRedirectMap', () => {
  assert.deepEqual(leaveOutSpacedRedirects([]), { usable: [], skipped: [] });
  assert.equal(leaveOutSpacedRedirects([{ from: null, to: '/x' }]).usable.length, 1);
});
