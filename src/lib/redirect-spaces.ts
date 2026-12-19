// Safe to edit by hand
// Leave out any redirect with a space in its address, so one bad entry can
// never stop the whole site from deploying.
//
// Each `_redirects` line is "from to status", split on spaces. A space inside an
// address adds a piece, and Cloudflare then refuses the entire upload ("Expected
// exactly 2 or 3 whitespace-separated tokens"). It happened on 2026-12-19: a
// post was published at "Christmas Eve 2026", its address was corrected, and the
// Studio filed the old one as a redirect. Every deploy after that failed.
//
// The entry stays in the Studio. astro.config.mjs names it in the build log.
// Spaces at either end are fine: redirects.ts trims them.
import type { RedirectDoc } from './redirects.ts';

const hasInnerSpace = (value: unknown): boolean =>
  typeof value === 'string' && /\s/.test(value.trim());

export function leaveOutSpacedRedirects(docs: readonly RedirectDoc[]): {
  usable: RedirectDoc[];
  skipped: string[];
} {
  const usable: RedirectDoc[] = [];
  const skipped: string[] = [];
  for (const doc of docs) {
    if (hasInnerSpace(doc?.from) || hasInnerSpace(doc?.to)) {
      skipped.push(`"${doc.from}" to "${doc.to}"`);
    } else usable.push(doc);
  }
  return { usable, skipped };
}
