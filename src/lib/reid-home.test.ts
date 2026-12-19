import { describe, expect, it } from 'vitest';
import { comingRows, markerName, wallSrc, wallTiles } from './reid-home';

const photo = (key: string) => ({ key, url: `https://cdn.sanity.io/${key}.jpg` });

describe('the photo wall', () => {
  it('shows the published photos when there is no draft', () => {
    expect(wallTiles(null, [photo('a'), photo('b')]).map((t) => [t.key, t.published])).toEqual([
      ['a', true],
      ['b', true],
    ]);
  });
  it('follows the draft order and marks a photo that is not on the website yet', () => {
    const tiles = wallTiles([photo('new'), photo('a')], [photo('a'), photo('gone')]);
    expect(tiles.map((t) => [t.key, t.published])).toEqual([
      ['new', false],
      ['a', true],
    ]);
  });
  it('shows an emptied draft as empty, and drops a photo still uploading', () => {
    expect(wallTiles([], [photo('a')])).toEqual([]);
    expect(wallTiles([{ key: 'up', url: null }], null)).toEqual([]);
  });
  it('crops on the hotspot when there is one', () => {
    expect(wallSrc({ ...photo('a'), x: 0.25, y: 0.5 }, 320)).toContain(
      'w=320&h=400&fit=crop&crop=focalpoint&fp-x=0.250&fp-y=0.500',
    );
    expect(wallSrc(photo('a'), 320)).not.toContain('focalpoint');
  });
});

describe('coming up', () => {
  const now = Date.parse('2026-12-19T12:00:00Z');
  it('lists the next step of each notice, soonest first', () => {
    const rows = comingRows(
      [
        { id: '1', name: 'Showing now', from: null, until: '2027-01-05T00:00:00Z' },
        { id: '2', name: 'Later', from: '2026-12-26T00:00:00Z', until: '2027-02-01T00:00:00Z' },
        { id: '3', name: 'Over', from: null, until: '2026-12-01T00:00:00Z' },
      ],
      now,
    );
    expect(rows.map((r) => [r.name, r.what])).toEqual([
      ['Later', 'Goes up'],
      ['Showing now', 'Comes down'],
    ]);
  });
});

describe('built-in section names', () => {
  const list = [{ title: 'Hero', value: 'hero' }];
  it('reads the label from the field choices, and says nothing it does not know', () => {
    expect(markerName('hero', list)).toBe('Hero');
    expect(markerName('gone', list)).toBeUndefined();
    expect(markerName(undefined, list)).toBeUndefined();
  });
});
