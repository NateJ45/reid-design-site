// Safe to edit by hand
// =============================================================================
// slugRule: what a web address may hold
// =============================================================================
// Small letters, numbers and dashes. A space in an address is the costly one: when
// the address is corrected later the old one is filed as a redirect, and a redirect
// with a space in it makes Cloudflare refuse the whole deploy (src/lib/redirect-spaces.ts
// is the second line of defence). Custom pages have this rule in page.ts, with their
// reserved addresses.

import type { SlugRule } from 'sanity';

export const slugRule = (Rule: SlugRule) =>
  Rule.required().custom((slug) => {
    const value = slug?.current;
    if (!value) return true; // required() already says so
    return (
      /^[a-z0-9-]+$/.test(value) ||
      'Use only small letters, numbers and dashes. Click Generate to make a new one.'
    );
  });
