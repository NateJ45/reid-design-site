// Safe to edit by hand
// The footer tagline, split for the site's accent: its last two words go in italics.
//
// PREVIEW (stega): the hidden run on a preview string contains U+FEFF, which JavaScript's \s
// matches, so splitting the raw string on spaces shreds the run and the click-to-edit overlay
// logs "Failed to decode stega". Split the clean words, then put the run back once, whole.
// On the live site there is no run and this is a plain split.
import { splitStega } from './preview-stega';

export function taglineParts(tagline: string): { lead: string; accent: string } {
  const { cleaned, encoded } = splitStega(tagline);
  const words = cleaned.trim().split(/\s+/);
  return { lead: words.slice(0, -2).join(' '), accent: words.slice(-2).join(' ') + encoded };
}
