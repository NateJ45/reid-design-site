// Safe to edit by hand
// =============================================================================
// Site Guide content for Reid Design: plain-language how-tos for Staci
// =============================================================================
// PORTS.md cards 41 and 106. This is DATA, not code: each guide is a list of
// typed blocks, rendered read-only by GuideView, searched and printed by the
// Site Guide tool (src/sanity/kit/GuideTool.tsx), and offered beside each
// document in "Help for this page" (GUIDES_FOR_TYPE at the bottom).
//
// 2026-10-18: these replace the how-tos that lived in the `studioGuide`
// document ("Start Here > How the website works"). Those were seeded by a
// script, said "the blue Publish button" and "the Preview tab", and could be
// deleted by the person who needed them. The useful ones are rewritten here in
// today's Studio words; the old document is left in the dataset untouched.
//
// Rules for editing:
//   - **double asterisks** for a word worth emphasis.
//   - `backticks` for a THING YOU CLICK (it renders as a small button chip).
//   - _underscores_ for a light aside.
//   - No em-dashes. Commas, colons, or "and".
//   - The service scope holds in every example: Staci styles around the
//     existing basics (furniture, color and paint, decor, rugs, basic hardware
//     and fixture swaps, light trim). Nothing here may suggest remodeling,
//     cabinets, tile, appliances or moving walls.
//   - { kind: 'shot', key } asks for a picture of the Studio from ./shots.ts
//     (card 130); a key with no capture yet draws the wireframe.
//   - src/lib/studio-guides.test.ts checks the structure (slugs, categories,
//     "See also" titles, em-dashes).
// =============================================================================

import { phoneGuides } from './phoneGuides.ts';
import type { FieldGuideMap } from '../../lib/studio-kit';

export type DiyLevel = 'self' | 'ask' | 'mixed';

/** Where a "Where in the Studio" breadcrumb can link to. */
export type PathLink = { doc: string; type?: string } | { pane: string } | { tool: string };

export type GuideBlock =
  | { kind: 'h'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'steps'; items: string[] }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'path'; items: string[]; link?: PathLink }
  | {
      kind: 'callout';
      tone?: 'primary' | 'positive' | 'caution' | 'critical' | 'default';
      title?: string;
      text: string;
    }
  | { kind: 'seealso'; items: string[] }
  /** A picture of the Studio by key from ./shots.ts (PORTS.md card 130). */
  | { kind: 'shot'; key: string; caption?: string }
  /** A clip by key from ./videos.ts (PORTS.md card 137). */
  | { kind: 'video'; key: string; caption?: string }
  /** A line to copy, like a message to send (card 128). */
  | { kind: 'quote'; text: string; cite?: string };

/** Names the prose refers to. */
export const SITE = {
  /** Who Staci asks when a guide does not cover it. */
  contactName: 'Nathan',
};

export const GUIDE_CATEGORIES = [
  'Start here',
  'Portfolio',
  'Pages and words',
  'Services, prices and reviews',
  'Pictures',
  'Housekeeping',
] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export interface Guide {
  slug: string;
  category: GuideCategory;
  title: string;
  /** A meaning from the icon registry, or an old guide icon name (the kit maps both). */
  icon: string;
  lead: string;
  diy: DiyLevel;
  body: GuideBlock[];
  /**
   * Optional short clip of the job being done (PORTS.md card 115): a file in
   * public/ ("/guides/<slug>.mp4"), or a YouTube or Vimeo link. Shows under
   * "Watch how it is done" on Home and in the Site Guide. Under two minutes.
   */
  video?: string;
}

export const guides: Guide[] = [
  // ---------------------------------------------------------------- Start here
  {
    slug: 'start-here',
    category: 'Start here',
    title: 'Start here: how this all works',
    icon: 'info',
    lead: 'Two minutes that make everything else make sense.',
    diy: 'self',
    body: [
      { kind: 'h', text: 'The Studio and the website are two different things' },
      {
        kind: 'p',
        text: 'What you are looking at now is the **Studio**. It is private, and it is where reiddesignllc.com gets edited. The **website** is what your clients see. You change things here, and they appear on the website a few minutes later.',
      },
      { kind: 'h', text: 'You cannot break the website by editing' },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Nothing is live until you press Publish.',
        text: 'While you type you are editing a private **draft**. The website does not change at all until you click `Publish`. So open things, click around, and only publish when it looks right. If you make a mess and have not published, click `Discard changes` in the menu beside Publish and it goes back to how it was.',
      },
      { kind: 'h', text: 'How a change reaches the website' },
      {
        kind: 'steps',
        items: [
          'Open the page or list you want from the menu on the left, or from a button on Home. On a phone, tap the three lines at the top left first.',
          'Change the words or pictures. Your typing saves itself as a draft as you go.',
          'When it looks right, click `Publish` at the bottom right.',
          'Give it about three minutes. `Your website`, on Home, says "Updating the website" and then "Website up to date".',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Give it a few minutes.',
        text: 'The website is built ahead of time so it loads fast on a phone, which means it rebuilds in the background after each Publish. Publish, make a coffee, then refresh the page you changed.',
      },
      { kind: 'seealso', items: ['What Home shows you', 'Change the words on a page'] },
    ],
  },
  {
    slug: 'studio-home',
    category: 'Start here',
    title: 'What Home shows you',
    icon: 'home',
    lead: 'The page the Studio opens on, card by card.',
    diy: 'self',
    body: [
      {
        kind: 'bullets',
        items: [
          '**The big buttons**: your most common jobs, one click each. Add portfolio photos, change a price, add a review, update your Google rating.',
          '**This week**: a short list of the jobs that keep inquiries coming. Some check themselves when the Studio can see they are done; the rest you check by hand, and the list starts fresh every Monday.',
          '**On your Portfolio**: the photos on your Portfolio page, in their order. Click any of them to change the list.',
          '**What clients see**: your services and prices, your Google rating, how many reviews are showing, and your availability. Click any of them to change it.',
          '**Needs you**: drafts you started and have not published, and anything the Checkup found, each with a button that opens the right box.',
          '**Your website**: whether your last Publish has reached the website yet.',
          '**Coming up**: announcements about to go up or come down. It only shows when there is one.',
          '**Recent edits**: the last things anyone changed, so you can pick up where you left off.',
          '**Visitors**: how many people came to the website this week, which pages they read, and how they found you.',
          '**The menu**: every page and list on the website, one click away.',
        ],
      },
      { kind: 'shot', key: 'home-overview' },
      {
        kind: 'callout',
        tone: 'default',
        title: 'Visitors says "not set up yet"?',
        text: 'The visitor numbers need a setting only Nathan can add. Nothing else is affected.',
      },
      { kind: 'seealso', items: ['Is my change on the website yet?', 'Help for this page'] },
    ],
  },
  {
    slug: 'website-status',
    category: 'Start here',
    title: 'Is my change on the website yet?',
    icon: 'activity',
    lead: 'It tells you whether the website has caught up with you.',
    diy: 'self',
    body: [
      {
        kind: 'bullets',
        items: [
          '**Website up to date**: everything you published is on the website.',
          '**Updating the website, about 3 minutes**: you just published and the website is rebuilding. Carry on working.',
          '**Taking longer than usual**: it has been more than a quarter of an hour. Usually it catches up by itself. If it still says this an hour later, tell Nathan.',
        ],
      },
      {
        kind: 'callout',
        tone: 'default',
        title: 'It cannot say?',
        text: 'Then the Studio could not ask the website when it was last built. Your edits are still safe.',
      },
    ],
  },
  {
    slug: 'help-panel',
    category: 'Start here',
    title: 'Help for this page',
    icon: 'bulb',
    lead: 'The panel beside any page with tips for exactly that page.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Open any page or list item.',
          'Click `Help for this page` at the top right of the form.',
          'The panel shows anything worth a look on this page (a photo with no description, an empty section), then the guides that fit it.',
        ],
      },
      { kind: 'shot', key: 'help-panel' },
      {
        kind: 'p',
        text: 'Nothing in the panel stops you publishing. It is a second pair of eyes.',
      },
    ],
  },

  // ----------------------------------------------------------------- Portfolio
  {
    slug: 'portfolio-photos',
    category: 'Portfolio',
    title: 'Add photos to your portfolio',
    icon: 'image',
    lead: 'Pick them, put them in order, press Publish. No writing needed.',
    diy: 'self',
    video: 'add-portfolio-photos',
    body: [
      {
        kind: 'p',
        text: 'The Portfolio page is your photos, with a short caption under any photo you give one to. They show at their full shape, so nothing gets cropped. Now and then a wide photo with a caption shows larger; the website picks those for you.',
      },
      { kind: 'h', text: 'Add them' },
      { kind: 'shot', key: 'portfolio-photos' },
      {
        kind: 'steps',
        items: [
          'On Home, click `Add portfolio photos`.',
          'Click `Choose photos` and pick as many as you like. On a computer you can also drag a batch from a folder onto the box. This works the same on your phone.',
          'Drag any photo to change its place. The first photos are the first thing clients see, so lead with your favorites.',
          'Click `Publish`. They are on the website within a few minutes.',
        ],
      },
      { kind: 'h', text: 'To take one off' },
      {
        kind: 'steps',
        items: ['Click the three dots on the photo and choose `Remove`.', 'Click `Publish`.'],
      },
      { kind: 'h', text: 'One photo from your phone, on the go' },
      { kind: 'video', key: 'post-portfolio-photo' },
      {
        kind: 'p',
        text: 'Open `Quick update` and tap `Post a photo`. Pick the photo, add a few words about it, choose `Portfolio` and save. It waits as a draft until you open the Portfolio and press `Publish`.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Ask first.',
        text: "Only show a client's home if they are happy for you to. It is worth asking before you take the photos.",
      },
      {
        kind: 'callout',
        tone: 'default',
        title: 'Captions are optional.',
        text: 'Click a photo and type in `Caption`. The words show under the photo on the page, and people who cannot see the photo hear them, and Google reads them. Leave it empty and that photo shows no caption.',
      },
      {
        kind: 'seealso',
        items: ['Photos that look good on your portfolio', 'Turn a part of the website on or off'],
      },
    ],
  },
  {
    slug: 'portfolio-photo-tips',
    category: 'Portfolio',
    title: 'Photos that look good on your portfolio',
    icon: 'image',
    lead: 'Three kinds of shot, and how to take them.',
    diy: 'self',
    body: [
      {
        kind: 'bullets',
        items: [
          '**The wide shot**: the whole room and how it works. These make the best first photos.',
          '**The before**: from the exact spot of the after, same height and zoom, so the two line up. It is allowed to look messy.',
          '**The details**: the throw on the sofa arm, the new hardware, the lamp you hunted for. These are the easiest shots to make look designed.',
        ],
      },
      {
        kind: 'p',
        text: 'Turn on every lamp, open the curtains, and shoot from a corner at chest height. Upload the photos straight from the camera or phone: the website shrinks them for you.',
      },
      {
        kind: 'p',
        text: '_There is a longer photo checklist under Start Here, "Grow your studio", in the Content list._',
      },
    ],
  },

  // ----------------------------------------------------------- Pages and words
  {
    slug: 'edit-a-page',
    category: 'Pages and words',
    title: 'Change the words on a page',
    icon: 'document',
    lead: 'See the real page as you type.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Click `Live preview` in the menu.',
          'Pick the page from the list on the left. The real page appears beside it.',
          'Click any words on the page to jump to the box that holds them.',
          'Type. The page updates as you go.',
          'Click `Publish` when it reads right.',
        ],
      },
      { kind: 'shot', key: 'publish-button' },
      {
        kind: 'p',
        text: 'You can also open a page from `Pages` in the menu, and edit the boxes directly. Every page has its own boxes in the order the page shows them.',
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Live preview shows your draft.',
        text: 'What you see there is your unpublished draft, not the website. That is the point: you see the change before any client does.',
      },
      { kind: 'seealso', items: ['Check a page before you publish', 'Undo a change'] },
    ],
  },
  {
    slug: 'extra-sections',
    category: 'Pages and words',
    title: 'Add, move or hide a section on a main page',
    icon: 'blocks',
    lead: 'Home, About, Services, Process and E-Design can be rearranged.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page, then the `Page layout` box near the top.',
          'Each built-in part of the page is a row. Drag a row to move that part up or down.',
          'Click `+ Add a section here` above a row, or `Add a section` under the list, to drop in an extra section: words, photos, fold-out questions, a dated notice, your contact details and more. The guide on choosing a section says what each one is for.',
          'To hide a part, remove its row. Nothing is deleted: add the row back and the part returns with its words.',
          'Check it in `Live preview`, then click `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'In `Live preview` you can do the same on the page itself: hover a section for its menu (add above or below, duplicate, move, remove) or drag it by its handle. An extra section you added also shows a small round button in its top corner; click it to change its layout, like the width of the text or which side the photo sits.',
      },
      {
        kind: 'p',
        text: 'The FAQ, Contact and Privacy pages have an `Extra sections` box near the bottom instead. Whatever you add there shows at the foot of that page.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'The design looks after itself.',
        text: 'Colors, spacing and fonts are set by where a section sits, so a page always looks like the rest of the website.',
      },
      { kind: 'seealso', items: ['Choose a section and its look'] },
    ],
  },
  {
    slug: 'section-kinds',
    category: 'Pages and words',
    title: 'Choose a section and its look',
    icon: 'blocks',
    lead: 'What each kind of section is for, and what Standard, Quiet and Feature do.',
    diy: 'self',
    body: [
      {
        kind: 'p',
        text: 'Click `Add a section` under a page’s sections list. The window shows a small picture of each kind, in these groups, with a search box if you know what you want.',
      },
      { kind: 'h', text: 'Banners and buttons' },
      {
        kind: 'bullets',
        items: [
          '`Opening banner` and `Closing invitation`: a big opener, or a band that asks for the booking.',
        ],
      },
      { kind: 'h', text: 'Text, quotes and numbers' },
      {
        kind: 'bullets',
        items: [
          '`Text` and `Text in columns`: a few paragraphs, or two or three short columns side by side.',
          '`One quote` and `Numbers row`: one client’s words, or a few figures worth knowing.',
          '`Row of buttons`: where to go next, as buttons or as cards with a line of text.',
        ],
      },
      { kind: 'h', text: 'Photos and video' },
      {
        kind: 'bullets',
        items: ['`Photo beside words`, `Photo gallery` and `Video` (a YouTube or Vimeo link).'],
      },
      { kind: 'h', text: 'Rooms and photos' },
      {
        kind: 'bullets',
        items: [
          '`One wide photo`: opens bigger when someone taps it.',
          '`Cards with photos`: a few rooms or services side by side, each with a line of text and a link.',
          '`Groups of cards`: a longer set of cards in named groups, with a list of the groups beside them.',
        ],
      },
      { kind: 'h', text: 'Notes and notices' },
      {
        kind: 'bullets',
        items: [
          '`A letter`: a short note in your own words, signed by you. Good on About or Contact.',
          '`Notice`: one slim line, like "Spring consultations are open". Give it a last day and it takes itself down.',
          '`Timeline`: dated steps, like how a project went from first visit to reveal.',
        ],
      },
      { kind: 'h', text: 'Fold-outs and tabs' },
      {
        kind: 'bullets',
        items: [
          '`Fold-out answers`: the questions people ask, each opening on a tap.',
          '`Tabs`: a few short panels a visitor switches between.',
        ],
      },
      { kind: 'h', text: 'Contact and booking' },
      {
        kind: 'bullets',
        items: [
          '`Contact details`: fills itself from your business info, so it never needs retyping.',
          '`Steps on a path`: from the first call to the reveal, with a button at the end.',
        ],
      },
      { kind: 'h', text: 'Standard, Quiet or Feature' },
      {
        kind: 'p',
        text: 'Most of the sections with words or photos have a `Look` choice. A few offer only Standard and Quiet.',
      },
      {
        kind: 'bullets',
        items: [
          '**Standard**: the page’s usual rhythm of linen and paper. Leave it here most of the time.',
          '**Quiet**: always on linen, for a section that should sit back.',
          '**Feature**: the dark ink band, for the one section you want noticed. If it would sit right beside another dark band, or at the very end of the page, it stays Standard on its own.',
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'One Feature per page is plenty.',
        text: 'The dark band works because it is rare. The website keeps two dark bands from touching, but it cannot tell you which one matters most.',
      },
      {
        kind: 'seealso',
        items: ['Add, move or hide a section on a main page', 'Reuse a section on other pages'],
      },
    ],
  },
  {
    slug: 'add-a-page',
    category: 'Pages and words',
    title: 'Add a new page',
    icon: 'add',
    lead: 'A page of your own, from a ready-made layout or from blank.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Page, from a layout`.',
          'Pick a starting point: `Service page`, `Town page`, `Seasonal styling offer`, `What happens at a consultation`, `Project spotlight`, `Questions page`, `Simple page` or `Blank page`. A ready-made one arrives with its sections in place and every piece of text in [square brackets] saying what to write.',
          'Type the page title, then click `Generate` beside the web address.',
          'Replace every bracket, including the ones in the `SEO` tab, and add your photos.',
          'To put it in the menu, open the `Menu placement` tab and turn on `Show in the top menu`. Leave it off to keep the page unlisted and just share its link.',
          'Click `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Think about the web address before you publish.',
        text: 'Changing it later breaks links people have saved. If you have to, the Studio files a forward from the old address for you; see the guide on renaming.',
      },
      {
        kind: 'seealso',
        items: ['Start a page from a ready-made layout', 'Rename a page without breaking links'],
      },
    ],
  },
  {
    slug: 'page-templates',
    category: 'Pages and words',
    title: 'Start a page from a ready-made layout',
    icon: 'blocks',
    lead: 'Which layout to pick, and what each one gives you.',
    diy: 'self',
    body: [
      {
        kind: 'bullets',
        items: [
          '**Service page**: one service explained in full. What they get, how the visit works, what it costs, a client quote.',
          '**Town page**: for a town you work in, like Carmel or Avon. The homes there, recent rooms, a client from that town. Good for being found on Google.',
          '**Seasonal styling offer**: holiday styling or a spring refresh, with what is included, the dates and how to book.',
          '**What happens at a consultation**: for someone about to book and a little nervous. What you cover, how to get ready, what comes after.',
          '**Project spotlight**: one finished room on a page of its own. The big photo, what the client asked for, what changed, and their words.',
          '**Questions page**: the questions people ask before they book, as fold-outs, with your contact details under them.',
          '**Simple page**: a banner, some words, photos and a way to get in touch.',
          '**Blank page**: nothing yet; add sections yourself.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Replace every [square bracket].',
        text: 'Each one says what to write there. While any are left, a yellow note under the sections says so, and the page would show the brackets to clients.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Keep to styling.',
        text: 'Every layout talks about furniture, color and paint, decor, rugs, lighting, hardware and trim. Keep it that way: nothing about cabinets, tile, appliances or moving walls.',
      },
      { kind: 'seealso', items: ['Add a new page', 'Reuse a section on other pages'] },
    ],
  },
  {
    slug: 'reuse-sections',
    category: 'Pages and words',
    title: 'Reuse a section on other pages',
    icon: 'copy',
    lead: 'Save a band once, add it anywhere: as your own copy, or synced.',
    diy: 'self',
    body: [
      { kind: 'h', text: 'Save a section' },
      {
        kind: 'steps',
        items: [
          'Open the page that has the section you like.',
          'Click the small arrow beside `Publish` and choose `Save a section as preset...`.',
          'Check the section (or several that go together), give it a name, and save.',
          'It is kept under `Pages` in the menu, then `Saved sections`.',
        ],
      },
      { kind: 'h', text: 'Add it to another page' },
      {
        kind: 'steps',
        items: [
          'Open the other page and find its sections list.',
          'Click `Add a section`, choose `Saved sections` and pick one.',
          '`Add a copy` gives this page its own copy to change freely. `Add synced` shows the saved section itself, so it stays the same everywhere.',
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'A copy is yours to change.',
        text: 'Changing a copy changes only that page. Changing the saved section later does not touch the copies.',
      },
      { kind: 'seealso', items: ['Keep a section the same on every page'] },
    ],
  },
  {
    slug: 'synced-sections',
    category: 'Pages and words',
    title: 'Keep a section the same on every page',
    icon: 'sync',
    lead: 'A synced section changes everywhere when you change it once.',
    diy: 'self',
    body: [
      {
        kind: 'p',
        text: 'Good for the things that should always match: your booking band, your service area line, a review you want on several pages.',
      },
      {
        kind: 'steps',
        items: [
          'Add the saved section to each page with `Add a section`, then `Saved sections`, then `Add synced`.',
          'To change it, open `Pages` in the menu, then `Saved sections`, change it, and click `Publish`.',
          'Every page that shows it updates with the next website update.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Changing it changes it everywhere.',
        text: 'If one page needs different words, use `Add a copy` on that page instead.',
      },
    ],
  },
  {
    slug: 'seasonal-patterns',
    category: 'Pages and words',
    title: 'Add a seasonal band to a page',
    icon: 'clock',
    lead: 'Holiday styling, a spring refresh, "booking for next season": ready to drop in.',
    diy: 'self',
    body: [
      {
        kind: 'p',
        text: 'A few saved sections come ready for the times of year clients think about their homes: holiday styling, a spring refresh, a fall "get ready for hosting" band, and "booking for next season" when your calendar fills.',
      },
      {
        kind: 'p',
        text: 'Three more sit with them, for any time of year: `Season: Booking notice with dates` (a slim notice that takes itself down after its last day), `What a consultation includes` (three short columns) and `A note from Staci` (a short letter you sign). Their [Placeholder: ...] lines say what to write; add them with `Add a copy`.',
      },
      {
        kind: 'steps',
        items: [
          'Open the page (Home works well), find its sections list, click `Add a section`, and choose `Saved sections`.',
          'Pick the one for the season and choose `Add a copy`.',
          'Replace the [square brackets] with your dates and words, and move it where you want it.',
          'Click `Publish`. Remove it again when the season is over.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Use "Add a copy", not "Add synced", for these.',
        text: 'Each season you will want different dates and words, so a copy you can change is the right fit.',
      },
      { kind: 'seealso', items: ['Post an announcement'] },
    ],
  },
  {
    slug: 'accent-word',
    category: 'Pages and words',
    title: 'Add a handwritten accent word to a heading',
    icon: 'document',
    lead: 'One word in the script lettering, like on your Instagram graphics.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Find the heading on the page. Many have an `accent` box right below them.',
          'Type ONE word that already appears in the heading, spelled exactly the same.',
          'That word shows in the handwritten lettering; the rest stays in the usual type.',
          'Leave the box empty for no accent.',
        ],
      },
      {
        kind: 'p',
        text: 'Use it on one word per heading, and not on every heading, so it stays special.',
      },
    ],
  },
  {
    slug: 'announcement',
    category: 'Pages and words',
    title: 'Post an announcement',
    icon: 'bolt',
    lead: 'A bar across the top of the website, or a popup, for a few days or weeks.',
    diy: 'self',
    video: 'post-notice',
    body: [
      {
        kind: 'steps',
        items: [
          'Click `Announcements` in the menu, then `New announcement`. Or on your phone, use `Quick update`, then `Post a notice`.',
          'Give it a name for you only, like "Booking for spring".',
          'Write the message, one or two short sentences.',
          'Pick `Bar across the top` or `Popup window`, and a look: calm, warm or urgent.',
          'Set `Show until` so it takes itself down. `Show from` is optional.',
          'Click `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'Good uses: "Booking consultations for March", "Studio closed Thanksgiving week", a holiday styling offer.',
      },
    ],
  },
  {
    slug: 'section-visibility',
    category: 'Pages and words',
    title: 'Turn a part of the website on or off',
    icon: 'check',
    lead: 'Hide the Portfolio or E-Design pages until you are ready.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Open `Site settings`, then the `Section visibility` tab.',
          'Turn the switch for Portfolio or E-Design off, or back on.',
          'Click `Publish`. In a few minutes the part leaves the menu, footer and home page, and its page forwards visitors to the home page.',
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Turning it off deletes nothing.',
        text: 'Your words and photos stay where they are. Turn it back on and everything returns.',
      },
    ],
  },
  {
    slug: 'about-off-the-clock',
    category: 'Pages and words',
    title: 'Fill in the "Off the clock" part of About',
    icon: 'document',
    lead: 'A few personal answers clients love to read.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Click `Pages` in the menu, then `About`.',
          'Scroll to the personal section: `Currently`, `Rapid fire`, `Favorite local spots`, `Beyond design` and a candid photo.',
          'Fill in whatever feels right and leave the rest empty.',
          'The section stays hidden until `Personal section headline` has words in it, so nothing shows half finished.',
          'Click `Publish`.',
        ],
      },
    ],
  },
  {
    slug: 'rename-a-page',
    category: 'Pages and words',
    title: 'Rename a page without breaking links',
    icon: 'arrow',
    lead: 'The Studio files a forward from the old address for you.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Change the web address (the slug) of a published page.',
          'Click `Publish`. The Studio files a forward from the old address to the new one before it publishes.',
          'Anyone using an old link lands on the new page.',
        ],
      },
      {
        kind: 'p',
        text: 'The forwards are listed under `Pages` in the menu, then `Redirects (old links)`. Add one by hand for an address that never existed here, like an old Squarespace link someone still shares.',
      },
      {
        kind: 'callout',
        tone: 'default',
        title: 'Forwards cost nothing to keep.',
        text: 'Leave them in place. Removing one breaks the old link again.',
      },
    ],
  },
  {
    slug: 'share-a-preview',
    category: 'Pages and words',
    title: 'Show a draft to someone before it goes live',
    icon: 'copy',
    lead: 'A private link to your draft for a client or a friend.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page. Click the small arrow beside `Publish` and choose `Share a preview`.',
          'Pick how long the link should work: 1, 3, 7 or 14 days.',
          'Copy the link and send it in a text or an email. They see your draft as the website will show it, without signing in.',
          'Done with it early? Open `Share a preview` again and click `Stop this link`.',
        ],
      },
      {
        kind: 'p',
        text: 'For a quick look, `Copy share link` in the same menu makes a link that works for about an hour.',
      },
    ],
  },
  {
    slug: 'check-page',
    category: 'Pages and words',
    title: 'Check a page before you publish',
    icon: 'search',
    lead: 'A second pair of eyes for photos, empty sections and links.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Click the small arrow beside `Publish` and choose `Check this page...`.',
          'It reads your draft and lists photos with no description, sections with nothing in them, and links to an address on this site where no page lives.',
          'Fix what you agree with. Nothing in it stops you publishing.',
        ],
      },
      { kind: 'seealso', items: ['Help for this page'] },
    ],
  },
  {
    slug: 'undo',
    category: 'Pages and words',
    title: 'Undo a change',
    icon: 'restore',
    lead: 'Today, this week, or further back.',
    diy: 'mixed',
    body: [
      { kind: 'h', text: 'Just now' },
      {
        kind: 'p',
        text: 'Click the small arrow beside `Publish` and choose `Undo last change`, as many times as you need. `Redo` puts it back. Ctrl+Z and Ctrl+Shift+Z do the same when you are not typing in a box (Cmd on a Mac).',
      },
      { kind: 'h', text: 'Since you last published' },
      {
        kind: 'p',
        text: '`Discard changes` in the same menu throws away the whole draft and goes back to what is on the website.',
      },
      { kind: 'h', text: 'Earlier this week or before' },
      {
        kind: 'p',
        text: 'The Studio keeps a few days of history (the clock icon at the top right of a page). For anything older, tell Nathan the page and the day it was right: there is a nightly copy of the whole website he can bring one page back from, as a draft for you to check.',
      },
    ],
  },
  {
    slug: 'menus-and-footer',
    category: 'Pages and words',
    title: 'Change the menu or the footer',
    icon: 'menu',
    lead: 'The top menu, the header button and the footer links.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Open `Site settings`, then the `Menus & header button` tab.',
          'Drag menu items to reorder them, or add one with `Add item`.',
          'The footer columns and its small print links are in the same tab.',
          'Click `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'A short menu books more consultations.',
        text: 'Every extra item makes the one that matters harder to find. Keep it to six or so.',
      },
    ],
  },

  // ------------------------------------------- Services, prices and reviews
  {
    slug: 'prices',
    category: 'Services, prices and reviews',
    title: 'Change a price or a service',
    icon: 'document',
    lead: 'The paint-chip prices on Services and the home page.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'On Home, click `Change a price`. Or click `Services and prices` in the menu.',
          'Click the service.',
          'Change `Price display`, exactly as clients should read it. Start it with "Starting at" when the price can go up with the size of the job.',
          'Change `Internal price (number)` to match: it feeds the price Google sees.',
          'Edit the short description and features if what is included has changed.',
          'Click `Publish`. Every page that shows that price updates.',
        ],
      },
      {
        kind: 'p',
        text: 'Drag services up or down in the list to change their order on the website. E-Design has its own prices on the E-Design page.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Describe styling, not construction.',
        text: 'Furniture, color and paint, decor, rugs, lighting, hardware and trim. Not cabinets, tile, appliances or changing the layout.',
      },
    ],
  },
  {
    slug: 'google-rating',
    category: 'Services, prices and reviews',
    title: 'Update your Google rating',
    icon: 'check',
    lead: 'The stars on Home, Services, About and Contact.',
    diy: 'self',
    video: 'update-rating',
    body: [
      {
        kind: 'steps',
        items: [
          'Look up "Reid Design" on Google and note the rating, the number beside the stars.',
          'On your phone, use `Quick update`, then `Update your Google rating`, type the rating, and you are done. At your desk, on Home, click `Update your Google rating`. It opens `Site settings` at the `Reviews` tab.',
          'Type the rating into `Google star rating` and set `Rating last checked` to today.',
          'Paste the `"Leave a review" link` from your Google profile if it has changed: on Google, `Ask for reviews`, then `Copy link`.',
          'Click `Publish`.',
        ],
      },
      { kind: 'shot', key: 'google-rating-fields' },
      {
        kind: 'p',
        text: 'Home asks you once a month. The website never shows a review count, because a typed number goes out of date.',
      },
      { kind: 'seealso', items: ['Add a client review', 'Ask a client for a Google review'] },
    ],
  },
  {
    slug: 'add-review',
    category: 'Services, prices and reviews',
    title: 'Add a client review',
    icon: 'add',
    lead: 'A Google review, a kind text, an email: their words, on your website.',
    diy: 'self',
    video: 'add-review',
    body: [
      {
        kind: 'steps',
        items: [
          'On Home, click `Add a review`. On your phone, use `Quick update`, then `Add a review`.',
          'Paste their words exactly as they wrote them. Do not tidy them up.',
          'Add their first name and town, like "Jen, Avon".',
          'Pick where it came from. For Google, pick the stars too, and paste the link to the review if you have it.',
          'Click `Publish`. Google reviews with stars appear on the home page by themselves, newest first.',
        ],
      },
      { kind: 'shot', key: 'quick-update-review' },
      { kind: 'h', text: 'Feature one, or hide one' },
      {
        kind: 'bullets',
        items: [
          'To put a favorite review forward, open it from `Reviews` in the menu, and check `Featured`.',
          'To keep one off the website without deleting it, check `Hide on the website`.',
          'A review added from your phone is not featured. Open it in the full editor to change that, or to add the link to the review on Google.',
        ],
      },
      { kind: 'seealso', items: ['Ask a client for a Google review', 'Update your Google rating'] },
    ],
  },
  {
    slug: 'press',
    category: 'Services, prices and reviews',
    title: 'Add a press mention',
    icon: 'add',
    lead: 'Featured in a magazine, a blog or a podcast? Put it on the website.',
    diy: 'self',
    video: 'add-press',
    body: [
      {
        kind: 'steps',
        items: [
          'On your phone, use `Quick update`, then `Add a press mention`. At your desk, click `Press` in the menu, then `New press mention`.',
          'Type where it appeared, like "Indianapolis Monthly", and the date it came out.',
          'Paste the link if it is online, and a short line they wrote about you, exactly as written, if there is one.',
          'Click `Publish` (on your phone, `Put it on the website`). Want to add their logo? Open it in the full editor on your laptop.',
        ],
      },
      {
        kind: 'p',
        text: 'It shows wherever a `Press mentions` section sits, newest first. To add that section to a page, open the page, click `Add a section` under its sections, and pick `Press mentions` under "Reviews and press". Nothing shows until there is at least one mention.',
      },
    ],
  },
  {
    slug: 'availability',
    category: 'Services, prices and reviews',
    title: 'Availability, service areas and travel fees',
    icon: 'clock',
    lead: 'The line by the green dot on Contact, the towns you serve, what travel costs.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Just the availability line? On your phone, use `Quick update`, then `Change your availability`.',
          'For everything else, click `Business info` in the menu.',
          'Change `Availability status`, like "Booking for spring 2027".',
          'Add or remove a town under `Service areas`, or change a travel fee.',
          'Click `Publish`. Contact, Services, the footer and what Google reads all update together.',
        ],
      },
      {
        kind: 'p',
        text: 'Your email and phone number are in `Site settings`, on the `Identity & contact` tab.',
      },
    ],
  },

  {
    slug: 'enquiries',
    category: 'Services, prices and reviews',
    title: 'Where inquiries and bookings go',
    icon: 'contact',
    lead: 'The contact form and your booking link, and the weekly check on Home.',
    diy: 'self',
    body: [
      {
        kind: 'p',
        text: 'Inquiries do not arrive in the Studio. A message from the contact form comes to your email, and a discovery call booked through your scheduling link comes from Calendly. The Studio cannot see either, so This week on Home has a hand check for them.',
      },
      { kind: 'h', text: 'Each week' },
      {
        kind: 'steps',
        items: [
          'Reply to every contact form message and new booking in your email.',
          "On Home, under `This week`, check `Answer this week's inquiries`. The list starts fresh every Monday.",
        ],
      },
      { kind: 'h', text: 'Change the booking link or its words' },
      {
        kind: 'steps',
        items: [
          'Click `Pages` in the menu, then `Contact`, and click the `Scheduling` tab.',
          'Paste the new link into `Scheduling link (Calendly)`, or change the words beside it in `Scheduling link label`.',
          'Leave `Availability note override` empty unless Contact should say something different from the rest of the website.',
          'Click `Publish`.',
        ],
      },
      { kind: 'shot', key: 'contact-scheduling' },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Not getting form messages?',
        text: 'Check your spam folder first. If they are not there either, ask Nathan: the form is set up outside the Studio.',
      },
      { kind: 'seealso', items: ['Availability, service areas and travel fees'] },
    ],
  },
  {
    slug: 'ask-for-review',
    category: 'Services, prices and reviews',
    title: 'Ask a client for a Google review',
    icon: 'testimonial',
    lead: 'One a week adds up fast. Here is the link and a line to send.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Open `Site settings` (Home, `Your pages`, `Google rating`) and copy your `"Leave a review" link`.',
          'Text or email it to a client who is happy with their room, while it is still new to them.',
          'On Home, under `This week`, check `Ask a happy client for a Google review`.',
          'When the review comes in, add it from your phone with `Quick update`, then `Add a review`.',
        ],
      },
      {
        kind: 'quote',
        text: 'It was such a joy working on your living room. If you have a minute, a short Google review helps other families find me: [your link]',
      },
      {
        kind: 'p',
        text: 'Keep it personal and short. Ask once, and thank them either way.',
      },
      { kind: 'seealso', items: ['Add a client review', 'Update your Google rating'] },
    ],
  },
  {
    slug: 'add-question',
    category: 'Services, prices and reviews',
    title: 'Add a question to the Questions page',
    icon: 'question',
    lead: 'Asked the same thing twice this month? Answer it once on the website.',
    diy: 'self',
    video: 'add-question',
    body: [
      {
        kind: 'steps',
        items: [
          'On your phone, use `Quick update`, then `Add a question`. At your desk, click `Questions and answers` in the menu, then `New question`.',
          'Type the question the way a client would ask it.',
          'Write the answer in a few short sentences. An empty line starts a new paragraph.',
          'Pick its group: Getting Started, Pricing & Cost, The Process, Logistics or Service Area.',
          'Put it on the website. It goes at the end of its group.',
        ],
      },
      { kind: 'h', text: 'Move it, or show it on Process too' },
      {
        kind: 'bullets',
        items: [
          'Change `Display order` to move it within its group: lower numbers show first.',
          'Check `Also show on Process page` to add it to the questions at the bottom of Process.',
          'Links and bold words are added in the full editor, not from your phone.',
        ],
      },
      { kind: 'seealso', items: ['Quick update from your phone'] },
    ],
  },

  // ------------------------------------------------------------------ Pictures
  {
    slug: 'images-and-alt',
    category: 'Pictures',
    title: 'Add or change a picture',
    icon: 'image',
    lead: 'And the one sentence every picture needs.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Click the picture box, then `Upload` (or drag a photo in), or `Select` to reuse one from your library.',
          'Click the crop icon and drag the circle onto the part of the photo that matters, so phones crop around it.',
          'Fill in `Alt text`: what the photo shows, in one plain sentence, like "Dining room with a round walnut table under a linen pendant".',
          'Click `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Why the description matters.',
        text: 'Google reads it, and so do people who use a screen reader. The Checkup lists any picture that is missing one.',
      },
      {
        kind: 'callout',
        tone: 'default',
        title: 'Do not shrink photos before uploading.',
        text: 'Upload the original. The website makes the right sizes for phones and laptops by itself.',
      },
      { kind: 'h', text: 'Every photo you have uploaded' },
      {
        kind: 'p',
        text: 'Click `Media` in the menu to see all of your photos in one place. Click a photo to change its description or see where it is used.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Deleting a photo there is for good.',
        text: 'It removes the original, and it does not go to the Trash. Click the photo and look at `References` first: that tab lists everywhere it is used. To take a photo off one page only, remove it on that page instead.',
      },
    ],
  },
  {
    slug: 'home-hero',
    category: 'Pictures',
    title: 'The photos at the top of the home page',
    icon: 'home',
    lead: 'One photo, or a slow slideshow of a few.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Click `Pages` in the menu, then `Home`, and find `Hero images`.',
          'One photo shows as a still. Two or more fade slowly into each other.',
          'Drag your strongest photo to the top: it is the one every visitor sees first.',
          'Click `Publish`.',
        ],
      },
    ],
  },
  {
    slug: 'instagram',
    category: 'Pictures',
    title: 'Your Instagram feed on the website',
    icon: 'image',
    lead: 'Your latest posts on Home and Contact, refreshed every week.',
    diy: 'mixed',
    body: [
      {
        kind: 'p',
        text: 'Once it is switched on, the website shows your newest Instagram posts and refreshes them by itself every Monday and after every Publish. Nothing to upload by hand.',
      },
      {
        kind: 'steps',
        items: [
          'The heading and the words above the feed are in `Site settings`, on the `Instagram feed` tab.',
          'The same tab has a switch for Home and one for Contact.',
          'Switching the feed on the first time needs a one-off approval from your Instagram account. Nathan walks you through it.',
        ],
      },
    ],
  },

  // -------------------------------------------------------------- Housekeeping
  {
    slug: 'quick-update',
    category: 'Housekeeping',
    title: 'Quick update from your phone',
    icon: 'bolt',
    lead: 'Eight small jobs, each under a minute between clients.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'Open reiddesignllc.com/studio on your phone and sign in.',
          'Tap `Quick update` in the menu.',
          'Pick a job, fill in the few boxes, and tap the button. It goes on the website straight away.',
          'Want to add more later? Open it in the full editor on your laptop.',
        ],
      },
      { kind: 'shot', key: 'quick-update-tiles' },
      { kind: 'h', text: 'What each one does' },
      {
        kind: 'bullets',
        items: [
          '**Add a review**: their words, name, town and stars. Google reviews with stars show on Home by themselves.',
          '**Post a notice**: a line across the top of every page that takes itself down after the day you pick.',
          '**Add a press mention**: where you were featured, when, and a link.',
          '**Add a question**: a question clients keep asking, with your answer, at the end of its group on the Questions page.',
          '**Update your Google rating**: the rating and the day you checked it.',
          '**Change your availability**: the line by the green dot on Contact.',
          '**Post a photo**: one photo for your Portfolio. Take or choose the photo, say what it shows, and it is added as a draft. Open the Portfolio and press Publish when you are ready.',
        ],
      },
      { kind: 'shot', key: 'quick-update-photo' },
      {
        kind: 'p',
        text: 'The phone adds photos one at a time. To add a big batch, drag them in on your laptop: Home, then `Add portfolio photos`.',
      },
      {
        kind: 'seealso',
        items: [
          'Add a client review',
          'Post an announcement',
          'Add a press mention',
          'Add a question to the Questions page',
        ],
      },
    ],
  },
  {
    slug: 'trash',
    category: 'Housekeeping',
    title: 'Move something to the Trash, and bring it back',
    icon: 'restore',
    lead: 'Nothing you remove is gone for good.',
    diy: 'self',
    body: [
      {
        kind: 'steps',
        items: [
          'In a service, review or question, click the small arrow beside `Publish` and choose `Move to Trash`.',
          'It leaves the website at the next update.',
          'Changed your mind? Click `Trash` in the menu, open the thing, and choose `Bring it back`.',
        ],
      },
      {
        kind: 'p',
        text: 'If something else still uses it (a service linked from a menu, say), the Studio asks you to change that first, so nothing on the website is left with a gap.',
      },
    ],
  },
  {
    slug: 'seo-fields',
    category: 'Housekeeping',
    title: 'What the Google and sharing boxes do',
    icon: 'search',
    lead: 'The title and sentence Google shows, and the picture a shared link shows.',
    diy: 'self',
    body: [
      {
        kind: 'bullets',
        items: [
          '**SEO title**: the blue headline in Google results. Name the service and the town, like "Interior Designer in Plainfield, IN | Reid Design".',
          '**SEO description**: the sentence under it. Say who you help and what happens next, in about 150 characters.',
          '**Social share image**: the picture when someone shares the page in a text or on Facebook. A room photo works best.',
        ],
      },
      {
        kind: 'callout',
        tone: 'default',
        title: 'Google decides in the end.',
        text: 'These are suggestions Google usually follows. Changes can take a week or two to show in results.',
      },
    ],
  },
  {
    slug: 'housekeeping',
    category: 'Housekeeping',
    title: 'The occasional tidy-up',
    icon: 'check',
    lead: 'Ten minutes a month keeps the website feeling current.',
    diy: 'self',
    body: [
      {
        kind: 'bullets',
        items: [
          'Open `Checkup` in the menu and work down "Needs doing".',
          'Take down announcements whose dates have passed.',
          'Check your Google rating and availability line still say the right thing.',
          'Look at Pick up where you left off on Home: publish or discard old drafts.',
        ],
      },
      {
        kind: 'callout',
        tone: 'critical',
        title: 'Never click "Remove field".',
        text: 'If the Studio ever shows an "Unknown field" box with a `Remove field` button, leave it alone and tell Nathan. That button deletes the words in that box on every page, and they cannot be brought back.',
      },
    ],
  },
];

/**
 * Which guides "Help for this page" shows for each document type (kit.config.ts
 * guide.forType, PORTS.md card 110). '*' is the fallback for anything unlisted.
 */
export const GUIDES_FOR_TYPE: Record<string, string[]> = {
  '*': ['edit-a-page', 'help-panel'],
  portfolioPage: ['portfolio-photos', 'portfolio-photo-tips', 'section-visibility'],
  homePage: [
    'edit-a-page',
    'extra-sections',
    'section-kinds',
    'seasonal-patterns',
    'home-hero',
    'accent-word',
  ],
  aboutPage: ['about-off-the-clock', 'extra-sections', 'section-kinds', 'accent-word'],
  servicesPage: ['prices', 'extra-sections', 'section-kinds'],
  eDesignPage: ['prices', 'extra-sections', 'section-kinds', 'section-visibility'],
  processPage: ['extra-sections', 'section-kinds', 'edit-a-page'],
  service: ['prices'],
  testimonial: ['add-review', 'ask-for-review', 'google-rating'],
  faqItem: ['add-question'],
  contactPage: ['enquiries', 'availability', 'extra-sections'],
  faqPage: ['add-question', 'extra-sections'],
  announcement: ['announcement'],
  page: [
    'add-a-page',
    'page-templates',
    'section-kinds',
    'reuse-sections',
    'share-a-preview',
    'rename-a-page',
  ],
  sectionPreset: ['reuse-sections', 'synced-sections', 'seasonal-patterns'],
  pressMention: ['press', 'quick-update'],
  siteSettings: [
    'menus-and-footer',
    'google-rating',
    'ask-for-review',
    'section-visibility',
    'instagram',
  ],
  businessInfo: ['availability'],
  redirect: ['rename-a-page'],
  trashedItem: ['trash'],
};

// ── The Studio app (PORTS.md card 125) ───────────────────────────────────────
// Shared by every site (src/sanity/guides/phoneGuides.ts, PORTABLE). Reid
// Design takes only the home-screen guide for now: "Post a photo" and "Earlier
// versions" are not switched on here (kit.config.ts), so their guides, and the
// home-screen guide's See also line pointing at one, would promise something
// the Studio does not do.
guides.push(
  ...phoneGuides(SITE.contactName)
    .filter((guide) => guide.slug === 'studio-on-your-phone')
    .map((guide) => ({ ...guide, body: guide.body.filter((b) => b.kind !== 'seealso') })),
);

/**
 * Which guide explains a field (kit.config.ts guide.forField, PORTS.md card 134). A
 * field named here gets a quiet "How to" chip after its description that opens the
 * guide; add `section` (the text of one of the guide's `{ kind: 'h' }` blocks) to
 * open at that heading. Name fields that mean one thing everywhere: `seoTitle`, not
 * `title`. src/lib/studio-guides.test.ts checks every guide and heading exists.
 */
export const GUIDE_FOR_FIELD: FieldGuideMap = {
  fields: {
    seoTitle: { guide: 'seo-fields' },
    seoDescription: { guide: 'seo-fields' },
    seoImage: { guide: 'seo-fields' },
    alt: { guide: 'images-and-alt' },
    pageBuilder: { guide: 'edit-a-page' },
    slug: { guide: 'rename-a-page' },
    // 2026-10-19 (docs/agent/studio-plan.md): the fields people get wrong.
    googleRating: { guide: 'google-rating' },
    googleReviewsUpdatedAt: { guide: 'google-rating' },
    googleWriteReviewUrl: { guide: 'ask-for-review' },
    availabilityStatus: { guide: 'availability' },
    schedulingLink: { guide: 'enquiries', section: 'Change the booking link or its words' },
    alsoShowOnProcessPage: { guide: 'add-question', section: 'Move it, or show it on Process too' },
    hideOnWebsite: { guide: 'add-review', section: 'Feature one, or hide one' },
    gallery: { guide: 'portfolio-photos' },
    showUntil: { guide: 'announcement' },
  },
  // Schema type name -> section, for a type used in many places (none yet).
  types: {},
};
