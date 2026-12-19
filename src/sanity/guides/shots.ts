// Safe to edit by hand
// =============================================================================
// This site's pictures of the Studio for the Site Guide (PORTS.md card 130)
// =============================================================================
// A guide asks for a picture by KEY, so the guide text stays the same on every
// site while each site draws its own screenshots:
//
//     { kind: 'shot', key: 'publish-button' }          // in guides/content.ts
//
// and this file says what that key shows on THIS site: the image in
// public/guide-shots/ and the marks laid over it. A key with no entry here
// falls back to the wireframe drawing (public/guide-shots/example-editor.svg),
// so a guide never shows a hole. Adding a capture is: save a WebP under
// public/guide-shots/ (crop to the useful part, cover any avatar or personal
// name, under about 150 KB), add its entry below, and the guide picks it up.
//
// Positions are PERCENT of the picture, so a recapture at another size keeps
// its marks. To place one from a capture, divide the pixel position inside the
// cropped image by its width or height and multiply by 100. See
// docs/agent/studio-kit.md ("Real captures in the guides") for the recipe, and
// src/lib/guide-shots.test.ts for what is checked (the file exists, the alt text
// is there, the marks sit inside the picture).
//
// Shape of an entry: GuideShotData in src/lib/studio-look.ts.
// =============================================================================

import type { GuideShotData } from '../../lib/studio-look.ts';

export const GUIDE_SHOTS: Record<string, GuideShotData> = {
  // Retaken 2026-12-19 in the new Studio, from the test bench (the real Studio with a pretend
  // signed-in user and the public dataset; nothing is written), light.
  'publish-button': {
    src: '/guide-shots/publish-button.webp',
    alt: 'The top of a page in the editor: the Changes label, and the Publish button at the right.',
    width: 900,
    height: 377,
    marks: [],
  },
  'publish-menu': {
    src: '/guide-shots/publish-menu.webp',
    alt: 'The foot of a page in the editor, with the menu open from the three dots beside Publish: Share a preview, Save a section as preset, Check this page, Undo last change, Redo and Copy share link.',
    width: 700,
    height: 501,
    marks: [{ kind: 'stone', x: 93, y: 91.5, label: 'Click the three dots to open this menu.' }],
  },
  'quick-update-tiles': {
    src: '/guide-shots/quick-update-tiles.webp',
    alt: 'Quick update on a phone: seven big buttons, Post a photo, Add a review, Post a notice, Add a press mention, Add a question, Update your Google rating and Change your availability.',
    width: 585,
    height: 1547,
    marks: [],
  },
  'portfolio-photos': {
    src: '/guide-shots/portfolio-photos.webp',
    alt: 'The Portfolio in the editor, with the Choose photos button under Portfolio photos.',
    width: 897,
    height: 329,
    marks: [{ kind: 'stone', x: 93, y: 84, label: 'Pick as many as you like.' }],
  },
  'google-rating-fields': {
    src: '/guide-shots/google-rating-fields.webp',
    alt: 'Site settings on the Reviews tab: the Google star rating box, the Leave a review link, the place ID and the Rating last checked date.',
    width: 760,
    height: 1075,
    marks: [
      { kind: 'stone', x: 90, y: 19.4, label: 'Type the rating Google shows.' },
      { kind: 'stone', x: 90, y: 50.5, label: 'The link you send when you ask for a review.' },
      { kind: 'stone', x: 80, y: 96.4, label: 'Set this to the day you looked.' },
    ],
  },
  'help-panel': {
    src: '/guide-shots/help-panel.webp',
    alt: 'Help for this page open beside the Portfolio: Worth a look, with nothing to flag, then How to, the guides for this page.',
    width: 520,
    height: 600,
    marks: [],
  },
};
