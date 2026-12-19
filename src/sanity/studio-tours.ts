// Safe to edit by hand
// =============================================================================
// Reid Design's Studio tours, welcome and "What's new" (PORTS.md card 137)
// =============================================================================
// Plain data, kept out of kit.config.ts so src/lib/studio-tour.test.ts can read
// it in bare Node and catch a typo (a welcome naming a tour that is not there,
// an em-dash, a date that is not a date). kit.config.ts passes these on as
// `tours`, `welcome` and `whatsNew`. The jobs behind them are in
// docs/agent/studio-plan.md.
//
// Anchors: kit hooks ('home-banner', 'home-quick-actions', 'home-this-week',
// 'home-is-it-live', 'home-help', 'quick-list', 'guide-index', ...), a Quick
// update tile ('quick:<form id>'), a menu row ('tool-<tool name>'), Sanity's own UI (
// 'publish', 'document-form', 'pane:list', ...) or 'css:<selector>'. No anchor:
// the popover sits in the middle. Full list: docs/agent/studio-kit.md,
// "Spotlight tours".
//
// Words follow the Site Guide's rules: plain, warm, no em-dashes, and nothing
// that suggests remodeling (see guides/content.ts).
// =============================================================================

import type { TourDef, WelcomeConfig, WhatsNewEntry } from '../lib/studio-tour.ts';

export const TOURS: TourDef[] = [
  {
    id: 'first-run',
    title: 'Your Studio in two minutes',
    firstRun: true,
    steps: [
      {
        anchor: 'home-banner',
        title: 'Home opens first',
        short: 'Home',
        meaning: 'home',
        body: 'Home shows your jobs for the week, whether your last change is on the website yet, and anything that needs fixing.',
      },
      {
        anchor: 'home-quick-actions',
        title: 'Your big jobs',
        short: 'Jobs',
        meaning: 'image',
        body: 'Add portfolio photos, change a price, add a review or update your Google rating, one click each.',
      },
      {
        anchor: 'home-this-week',
        title: 'This week',
        short: 'Week',
        meaning: 'step',
        body: 'A short list that keeps inquiries coming. Some jobs check themselves; the rest you check by hand, and it starts fresh every Monday.',
      },
      {
        anchor: 'tool-quick-update',
        title: 'Quick update is for your phone',
        short: 'Phone',
        meaning: 'quickUpdate',
        body: 'Reviews, notices, press, questions, your rating and your availability, each in under a minute between clients.',
      },
      {
        anchor: 'shell-rail',
        title: 'The menu has everything',
        short: 'Menu',
        meaning: 'content',
        body: 'Your photos, prices, reviews, pages and settings each have their own line in the menu. On a phone, tap the three lines at the top left to open it.',
      },
      {
        anchor: 'tool-presentation',
        title: 'Live preview shows the real page',
        short: 'Preview',
        meaning: 'preview',
        body: 'See the website as clients will, with your unpublished changes in place. Click any words to edit them.',
      },
      {
        title: 'Nothing is public until you press Publish',
        short: 'Publish',
        meaning: 'publishing',
        body: 'Your changes are private until you press Publish. After that the website updates itself in a few minutes.',
      },
      {
        anchor: 'home-help',
        title: 'Help is one click away',
        short: 'Help',
        meaning: 'help',
        body: 'The Site Guide has step-by-step help for every job. Stuck? The links here, at the foot of Home, open it or start an email to Nathan.',
      },
    ],
  },
  {
    id: 'home',
    title: 'How this screen works',
    tool: 'home',
    steps: [
      {
        anchor: 'home-this-week',
        title: 'This week',
        meaning: 'step',
        body: 'Answer inquiries, ask for a review, check your rating, clear the Checkup. The list starts fresh every Monday.',
      },
      {
        anchor: 'home-is-it-live',
        title: 'Your website',
        meaning: 'publishing',
        body: 'After you publish, this says when the website has caught up, usually within a few minutes.',
      },
      {
        anchor: 'home-fix-it',
        title: 'Needs you',
        meaning: 'checkup',
        body: 'Drafts you have not published and anything the Checkup found, each with a button that opens the right box.',
      },
    ],
  },
  {
    id: 'quick-update',
    title: 'How this screen works',
    tool: 'quick-update',
    steps: [
      {
        anchor: 'quick-list',
        title: 'One job per button',
        meaning: 'quickUpdate',
        body: 'Pick a job, fill in a few boxes and press the button at the bottom. It shows on the website a few minutes later. A photo is the exception: it waits as a draft until you publish it.',
      },
      {
        anchor: 'quick:review',
        title: 'Add a review',
        meaning: 'testimonial',
        body: 'Paste their words exactly, with their first name and town. Google reviews keep their stars.',
      },
      {
        anchor: 'quick:question',
        title: 'Add a question',
        meaning: 'question',
        body: 'Asked the same thing twice? Answer it once, and it goes at the end of its group on the Questions page.',
      },
    ],
  },
  {
    id: 'portfolio-photos',
    title: 'Add portfolio photos',
    steps: [
      {
        anchor: 'home-quick-actions',
        title: 'Start here',
        meaning: 'image',
        body: 'Add portfolio photos opens the list of photos on your Portfolio page.',
      },
      {
        anchor: 'document-form',
        title: 'Choose your photos',
        meaning: 'image',
        goTo: { doc: 'portfolioPage', field: 'gallery' },
        body: 'Click Choose photos and pick as many as you like, or drop a batch from a folder onto the box. Drag any photo to change its place.',
      },
      {
        anchor: 'publish',
        title: 'Publish when they look right',
        meaning: 'publishing',
        body: 'They appear on the Portfolio within a few minutes. There is nothing to write.',
      },
    ],
  },
];

export const WELCOME: WelcomeConfig = {
  title: 'Welcome to your Studio',
  body: 'This is where you look after the Reid Design website. Nothing you do here is public until you press Publish, and anything you remove can be brought back.',
  points: [
    'Home shows your jobs for the week.',
    'Quick update has the short jobs, made for your phone.',
    'The Site Guide explains every job, step by step.',
  ],
};

export const WHATS_NEW: WhatsNewEntry[] = [
  {
    date: '2026-12-19',
    title: 'The Site Guide is all new',
    items: [
      'Every page is rewritten for the new Studio, with the answer first and the extra detail tucked into fold-outs.',
      'The contents stay beside the page you are reading, and the search looks through every word.',
      'A word with dots under it has a meaning: point at it, or tap it. The Glossary lists them all.',
      'New pages: finding your way around, using Live preview, your photo library, tidying a list, opening hours and holidays, taking something off the website, and what to do when something is not right.',
    ],
  },
  {
    date: '2026-12-19',
    title: 'A new look, with your photos first',
    items: [
      'Home opens with the photos on your Portfolio, then what clients see: your prices, your Google rating and your availability. Click any of them to change it.',
      'One menu holds everything: photos, prices, reviews, press, questions, announcements and pages each have their own line.',
      'Reviews, press, questions and announcements are lists you can search and sort, and you can change several at once.',
      'Needs you, on Home, gathers unfinished drafts and anything the Checkup found.',
      'New, at the top of every screen, starts a review, an announcement, a press mention, a question or a page.',
      'Nothing on the website itself changed, and everything you used before is still here.',
    ],
    tour: 'first-run',
  },
  {
    date: '2026-11-04',
    title: 'Your Portfolio is now just your photos',
    items: [
      'Add portfolio photos, on Home, opens one list of photos. Choose them, put them in order and press Publish. There is nothing to write.',
      'Room stories are gone, so ignore anything older here that mentions them.',
      'Post a photo, on Quick update, now adds a photo to your Portfolio.',
    ],
  },
  {
    date: '2026-10-28',
    title: 'New kinds of sections',
    items: [
      'Add a section now offers columns of text, a row of buttons, one wide photo, fold-out questions, tabs, a dated notice, a timeline, a letter, cards with photos, your contact details and steps on a path.',
      'Most sections have a Look: Standard, Quiet, or Feature for the dark band.',
      'Two new page layouts, Project spotlight and Questions page, and three ready-made saved sections to fill in.',
      'In Live preview, a section you added to Home, About, Services, Process or E-Design has the round layout button too.',
      'The Site Guide has a new page: Choose a section and its look.',
    ],
  },
  {
    date: '2026-10-19',
    title: 'More from your phone, and a tour',
    items: [
      'Quick update can now add a press mention or a question, update your Google rating, change your availability and start a room story from a photo.',
      'The Site Guide has pictures of the Studio for the jobs you do most.',
      'Show me around, on Home, walks you through the Studio.',
      'Post a photo, on Quick update, adds a photo to a room story you already started. It is saved as a draft, so nothing goes live until you press Publish.',
    ],
    tour: 'first-run',
  },
];
