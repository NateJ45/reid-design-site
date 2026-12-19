// Safe to edit by hand
// =============================================================================
// Names in this site's guides that are NOT in this Studio (PORTS.md card 242)
// =============================================================================
// src/lib/guide-wording.test.ts fails when a guide puts a button, menu or screen in
// `backticks` that this Studio does not have. A few names really do belong somewhere else:
// the phone's own menus, the browser, another website. List those here, each under where it
// is found, so it stays easy to see why the name is allowed. Never list a Studio name here
// to quiet the test: fix the guide.
//
// The names used by the shared phone guides (phoneGuides.ts) are kept in that file.
// =============================================================================

export const OUTSIDE_NAMES: Record<string, string[]> = {
  // The photo library is a plugin with its own words, which the test does not read.
  // Seen on the live Studio, 2026-12-19.
  'Media, the photo library plugin': ['References'],
  'Google Business Profile': ['Ask for reviews', 'Copy link'],
};
