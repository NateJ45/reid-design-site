// Safe to edit by hand. How to write an entry: docs/agent/studio-guides.md, "The glossary".
// =============================================================================
// This site's own words in the Site Guide's glossary (PORTS.md card 243)
// =============================================================================
// Hover or tap a word in a guide and its meaning shows. The words every site shares
// (draft, publish, hero, alt text and so on) come with the kit; these are Reid Design's.
// Plain text only: no backticks, bold or links. Never explain a word with another one
// Staci would have to look up. The service scope in content.ts holds here too.
// =============================================================================

import type { GlossaryEntry } from '../../lib/guide-glossary.ts';

/** This site's own words. An entry with the same `word` as a shared one replaces what it gives. */
export const GLOSSARY: GlossaryEntry[] = [
  {
    word: 'Accent word',
    means: 'One word of a heading set in the handwriting lettering.',
    more: 'At the top of the home page it can be a short phrase, and it shows in italic instead.',
    guide: 'accent-word',
  },
  {
    word: 'Availability line',
    means:
      'The short sentence beside the green dot on Contact, saying whether you are taking new clients.',
    also: ['availability status'],
    guide: 'availability',
  },
  {
    word: 'Band',
    means: 'A section that runs the full width of the page, usually with its own background.',
    guide: 'section-kinds',
  },
  {
    word: 'Built-in page',
    means:
      'A page that came with the website, like Home or About. You can change it, not remove it.',
    guide: 'edit-a-page',
  },
  {
    word: 'Caption',
    means: 'The words shown under a photo.',
    guide: 'portfolio-photos#Add a caption',
  },
  {
    word: 'E-Design',
    means: 'Your design service done online, with no visit to the home.',
    guide: 'prices#E-Design prices',
    mark: false,
  },
  {
    word: 'Google profile',
    means:
      'The free listing Google shows for your business, with your hours, photos, stars and reviews.',
    also: ['Google Business Profile'],
    guide: 'google-rating',
  },
  {
    word: 'Internal price',
    means:
      'The price as a plain number. Clients read the price in words; Google reads this one, so keep the two the same.',
    guide: 'prices',
  },
  {
    word: 'Layout',
    means: 'A page already filled in with sections, ready for your own words and photos.',
    also: ['page layout'],
    guide: 'page-templates',
    mark: false,
  },
  {
    word: 'Look',
    means:
      'How much a section stands out: Standard for most, Quiet to sit back, Feature for the dark background.',
    guide: 'section-kinds#Standard, Quiet or Feature',
    mark: false,
  },
  {
    word: 'Photo library',
    means: 'Every photo you have uploaded, in one place. It is called Media in the menu.',
    guide: 'photo-library',
  },
  {
    word: 'Press mention',
    means: 'Somewhere you were featured, like a magazine, a blog or a podcast.',
    guide: 'press',
  },
  {
    word: 'Pricing tier',
    means: 'One of the E-Design packages, with its own name and price.',
    also: ['tier'],
    guide: 'prices#E-Design prices',
  },
  {
    word: 'Scheduling link',
    means: 'The Calendly address clients use to book a call with you.',
    also: ['booking link'],
    guide: 'enquiries#Change the booking link or its words',
  },
  {
    word: 'Service area',
    means: 'A town or neighborhood you work in.',
    guide: 'availability',
  },
  {
    word: 'Travel fee',
    means: 'What you charge to reach a home, set by how long the drive is.',
    also: ['travel fee tier'],
    guide: 'availability',
  },
];

/** Shared words this Studio has no use for, by `word`. */
export const GLOSSARY_LEAVE_OUT: string[] = ['Short link', 'Banner message'];
