import { fileURLToPath } from 'node:url';
import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    include: ['src/**/*.test.ts'],
    // The Studio kit's tests (PORTS.md cards 106 to 120) are PORTABLE copies
    // written for node:test, byte-identical to the starter's, so they run under
    // `npm run test:kit` (node --test) instead. Everything else is vitest.
    exclude: [
      ...configDefaults.exclude,
      'src/lib/studio-*.test.ts',
      'src/lib/deploy-status.test.ts',
      'src/lib/preview-share.test.ts',
      'src/lib/custom-code.test.ts',
      'src/lib/photo-post.test.ts',
      'src/lib/earlier-versions.test.ts',
      'src/lib/guide-shots.test.ts',
      'src/lib/hero-video.test.ts',
      'src/lib/photo-hero.test.ts',
      'src/lib/heading-accent.test.ts',
      'src/lib/google-auth.test.ts',
      // Card 242 (2026-12-19), the Site Guide wiki: node:test files.
      'src/lib/guide-wiki.test.ts',
      'src/lib/guide-glossary.test.ts',
      'src/lib/guide-wording.test.ts',
      'src/lib/preview-menu.test.ts',
      'src/lib/preview-structure.test.ts',
      'src/lib/preview-posted-draft.test.ts',
      'src/lib/preview-inline-edit.test.ts',
      'src/lib/inline-rich-write.test.ts',
      'src/lib/page-path.test.ts',
      'src/lib/published-links.test.ts',
      'src/lib/wayfinding.test.ts',
      'src/lib/business-hours.test.ts',
      'src/lib/business-facts.test.ts',
      'src/lib/site-layout.test.ts',
      'src/lib/section-anchors.test.ts',
      'src/lib/cta-budget.test.ts',
      'src/lib/preview-union-retry.test.ts',
      // Refoundation phase B (2026-10-28): node:test files.
      'src/lib/builder-blocks.test.ts',
      'src/lib/surfaces.test.ts',
      'src/lib/insert-groups.test.ts',
      'src/lib/lightbox.test.ts',
      'src/lib/track.test.ts',
      'src/lib/event-kinds.test.ts',
      'src/lib/events-map.test.ts',
      'src/lib/video-ranges.test.ts',
      // Card 98 (2026-11-20): node:test file.
      'src/lib/format-date.test.ts',
      // Card 241 (2026-12-19), the Studio interface: node:test files.
      'src/lib/editor-layout.test.ts',
      'src/lib/preview-outline.test.ts',
      'src/lib/section-editor.test.ts',
      'src/lib/section-hidden.test.ts',
      'src/lib/section-picker.test.ts',
      'src/lib/section-lists.test.ts',
      // Cards 245 to 247 (2026-12-19): node:test files (the studio-* ones are covered above).
      'src/lib/page-title.test.ts',
      'src/lib/deploy-files.test.ts',
      'src/lib/web-address.test.ts',
      'src/lib/sanity-gaps.test.ts',
      'src/lib/short-links.test.ts',
      'src/lib/no-scheduled-publishing.test.ts',
      'src/lib/page-addresses.test.ts',
    ],
  },
});
