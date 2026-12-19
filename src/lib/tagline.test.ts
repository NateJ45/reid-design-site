import { describe, expect, it } from 'vitest';
import { taglineParts } from './tagline';

const LINE = 'Plainfield interior design for homes that feel completely yours.';
// A stand-in for the hidden run on a preview string: four zero-width spaces, then the payload two
// bits at a time. The last of the four characters is U+FEFF, the one \s matches.
const DIGITS = ['\u200b', '\u200c', '\u200d', '\ufeff'];
const RUN =
  DIGITS[0].repeat(4) +
  [...JSON.stringify({ origin: 'sanity.io', href: '/studio/intent/edit' })]
    .map((c) => [6, 4, 2, 0].map((shift) => DIGITS[(c.charCodeAt(0) >> shift) & 3]).join(''))
    .join('');

describe('taglineParts', () => {
  it('puts the last two words in the accent', () => {
    expect(taglineParts(LINE)).toEqual({
      lead: 'Plainfield interior design for homes that feel',
      accent: 'completely yours.',
    });
    expect(taglineParts('Rooms')).toEqual({ lead: '', accent: 'Rooms' });
  });

  it('keeps the preview run whole, once, and the same words', () => {
    const { lead, accent } = taglineParts(LINE + RUN);
    expect(lead).toBe('Plainfield interior design for homes that feel');
    expect(RUN).toMatch(/\s/); // the trap: a plain split would cut here
    expect(accent).toBe('completely yours.' + RUN);
  });
});
