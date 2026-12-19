// Safe to edit by hand
// =============================================================================
// Site Guide content for Reid Design: plain-language pages for Staci
// =============================================================================
// PORTS.md cards 41, 106 and 242. This is DATA, not code: each guide is a page of
// typed blocks, drawn by the kit (src/sanity/kit/guide/), searched and printed by the
// Site Guide, and offered beside each document in "Help for this page"
// (GUIDES_FOR_TYPE at the bottom). How to write one, with every block:
// docs/agent/studio-guides.md.
//
// Rules for editing:
//   - One job per page. The answer first; the background in a fold-out.
//   - Say what to click, then what she will see.
//   - `backticks` for a THING YOU CLICK OR SEE, exactly as the Studio writes it.
//     src/lib/guide-wording.test.ts fails on a name this Studio does not have.
//   - **double asterisks** for a word worth emphasis, and for anything typed.
//   - [the words](guide:slug) or [the words](guide:slug#Heading) to link a guide.
//   - A fold with `fix: true` is also listed under "Something's wrong?", so title it
//     the way she would say the problem.
//   - No em-dashes, no prices. `checked` is the day somebody last followed the page.
//   - Never change a slug: "How to" buttons and printed copies point at it.
//   - The service scope holds in every example: Staci styles around the existing
//     basics (furniture, color and paint, decor, rugs, basic hardware and fixture
//     swaps, light trim). Nothing here may suggest remodeling, cabinets, tile,
//     appliances or moving walls.
// =============================================================================

import type { KitGuideBlock } from '../kit/guide/GuidePage';
import { phoneGuides } from './phoneGuides.ts';
import type { FieldGuideMap, StudioTarget } from '../../lib/studio-kit';

export type DiyLevel = 'self' | 'ask' | 'mixed';

/** Where a "Take me there" link goes: a page, a list, a tool, or something new. */
export type PathLink = StudioTarget;

/** Every block a guide can hold: the list in src/lib/guide-wiki.ts. */
export type GuideBlock = KitGuideBlock;

/** Names the prose refers to. */
export const SITE = {
  /** Who Staci asks when a guide does not cover it. */
  contactName: 'Nathan',
};

/** The sections of the guide, in the order the contents list them. */
export const GUIDE_CATEGORIES = [
  'Start here',
  'On your phone',
  'Portfolio and photos',
  'Prices, reviews and questions',
  'Change a page',
  'New pages and saved sections',
  'Business details and notices',
  'Check, undo and tidy up',
] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export interface Guide {
  slug: string;
  /** The last two are the starter's own names, in the shared phoneGuides.ts; mapped to ours below. */
  category: GuideCategory | 'Pictures' | 'Housekeeping';
  title: string;
  /** A meaning from the icon registry, or an old guide icon name (the kit maps both). */
  icon: string;
  lead: string;
  diy: DiyLevel;
  /** The day somebody last followed this page in the Studio, "2026-12-19". */
  checked?: string;
  /** A second level inside the section, for a section too long for one list. */
  group?: string;
  /** Slugs this guide used to have, or of guides joined into it: their links open this one. */
  was?: string[];
  /** How long the job takes: "About 5 minutes". */
  takes?: string;
  /** What it costs, when money could come into it: "Free". */
  cost?: string;
  /** Things to have ready before starting. */
  ready?: string[];
  body: GuideBlock[];
}

/** The day these pages were last checked against the Studio. */
const CHECKED = '2026-12-19';

export const guides: Guide[] = [
  // ---------------------------------------------------------------- Start here
  {
    slug: 'start-here',
    category: 'Start here',
    title: 'Start here: how this all works',
    icon: 'info',
    lead: 'Two minutes that make everything else make sense.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'This is the **Studio**, the private place where reiddesignllc.com is edited. The **website** is what clients see. You change things here, press `Publish`, and they show on the website a few minutes later.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'You cannot break the website by looking around.',
        text: 'Nothing changes for clients until you press `Publish`. What you type saves itself as a private draft, so you can stop halfway and finish tomorrow.',
      },
      { kind: 'h', text: 'How a change reaches the website' },
      {
        kind: 'steps',
        items: [
          'Open what you want to change, from the menu on the left or a button on Home.',
          {
            text: 'Change the words or photos.',
            see: 'a small `Changes` label by the title. It is saved, but only you can see it.',
          },
          'Press `Publish`.',
          {
            text: 'Give it a few minutes, then reload the page on the website.',
            see: '`Website up to date` at the top right of the Studio once it is there.',
          },
        ],
      },
      { kind: 'shot', key: 'publish-button' },
      { kind: 'h', text: 'What the labels mean' },
      {
        kind: 'table',
        head: ['The label', 'What it means'],
        rows: [
          ['`Live`', 'On the website, with nothing waiting.'],
          ['`Changes`', 'On the website, but your newest changes are not published yet.'],
          ['`Draft`', 'Never published. Clients cannot see it.'],
        ],
      },
      { kind: 'h', text: 'If something is not right' },
      {
        kind: 'fold',
        fix: true,
        title: 'I published, but the website has not changed',
        body: [
          {
            kind: 'steps',
            items: [
              'Look at the line at the top right. `Updating the website, about 3 minutes` means it is on its way.',
              'When it says `Website up to date`, open the page on the website and reload it.',
              'Still the old words? Open the page here. If its label says `Changes`, press `Publish`.',
            ],
          },
          { kind: 'p', text: 'More in [Is my change on the website yet?](guide:website-status)' },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I cannot press Publish',
        body: [
          {
            kind: 'p',
            text: '`Nothing new to publish` means no changes are waiting. `Not ready to publish yet` means a box still needs something. Look down the page for a red note, fix that box, and the button works again.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I made a mess of a page',
        body: [
          {
            kind: 'p',
            text: 'If you have not published, clients have seen nothing. See [Undo a change](guide:undo) for every way back.',
          },
        ],
      },
      { kind: 'seealso', items: ['find-your-way', 'edit-a-page', 'check-page'] },
    ],
  },
  {
    slug: 'find-your-way',
    category: 'Start here',
    title: 'Find your way around',
    icon: 'menu',
    lead: 'What is in the menu, and what the bar along the top does.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'The quickest way to anything is `Search or jump to…` at the top. Type part of a name and press Enter. On a keyboard, **Ctrl K** opens it (Command K on a Mac). It finds these guides too.',
      },
      { kind: 'h', text: 'The menu' },
      {
        kind: 'p',
        text: 'It is down the left side. On a phone, tap the three lines at the top left to open it.',
      },
      {
        kind: 'table',
        head: ['Open this', 'To do this'],
        rows: [
          ['`Home`', 'See what needs you, and start your most common jobs.'],
          ['`Quick update`', 'Do a small job in a minute, made for your phone.'],
          ['`Portfolio photos`', 'Add photos to your Portfolio and put them in order.'],
          ['`Media`', 'Look through every photo you have uploaded.'],
          ['`Services and prices`', 'Change a price or a service.'],
          ['`E-Design prices`', 'Change the E-Design page and its prices.'],
          [
            '`Reviews`, `Press`, `Questions and answers`',
            'Add to a list, or change what is in it.',
          ],
          ['`Announcements`', 'Put a notice across the top of the website.'],
          ['`Pages`', 'Open a page, start a new one, or find your saved sections.'],
          ['`Live preview`', 'Change a page while you look at it.'],
          ['`Business info`', 'Change your availability, towns, travel fees and hours.'],
          ['`Site settings`', 'Change the menu, footer, contact details and Google rating.'],
          ['`Checkup`', 'See what on the website needs a look.'],
          ['`Site stats`', 'See how many people have been looking at the website.'],
          ['`Your business`', 'See your prices at a glance, the brand kit and ideas for growing.'],
          ['`Trash`', 'Bring back something you took away.'],
        ],
      },
      { kind: 'h', text: 'The bar along the top' },
      {
        kind: 'bullets',
        items: [
          '`New` starts something new: a review, an announcement, a press mention, a question, a service or a page.',
          'The bell holds news, like your change going live.',
          'The round button with your initials holds `Appearance` (light or dark) and `Sign out`.',
          'The line under the bar says whether the website has your latest changes.',
        ],
      },
      {
        kind: 'fold',
        title: 'Make the menu smaller',
        body: [
          {
            kind: 'p',
            text: 'Click `Collapse menu` at the foot of it. The words go and small icons stay, which leaves more room for a page. The same button brings the words back.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Keyboard shortcuts',
        body: [
          {
            kind: 'p',
            text: 'Click `Keyboard shortcuts` at the foot of the menu, or press **?** when you are not typing in a box.',
          },
        ],
      },
      { kind: 'seealso', items: ['studio-home', 'lists', 'help-panel'] },
    ],
  },
  {
    slug: 'studio-home',
    category: 'Start here',
    title: 'What Home shows you',
    icon: 'home',
    lead: 'The screen the Studio opens on, card by card.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Home'], link: { tool: 'home' } },
      {
        kind: 'p',
        text: 'Home changes nothing by itself. Every button and row takes you to the thing it names. The buttons across the top are the jobs you do most.',
      },
      {
        kind: 'table',
        head: ['Card', 'What it tells you'],
        rows: [
          [
            '`On your Portfolio`',
            'Your Portfolio photos, in their order. Click one to change the list.',
          ],
          [
            '`What clients see`',
            'Your prices, Google rating, how many reviews are showing, and your availability. Each has a link to change it.',
          ],
          ['`Recent edits`', 'The last things anyone changed. Click one to open it again.'],
          [
            '`Needs you`',
            'Drafts you have not published, and anything the Checkup found, most urgent first. The button on a row opens the right box.',
          ],
          [
            '`This week`',
            'The jobs that keep inquiries coming. Some tick themselves, you tick the rest, and the list starts fresh every Monday.',
          ],
          [
            '`Your website`',
            'Whether your last change has [reached the website](guide:website-status).',
          ],
          ['`Coming up`', 'Announcements about to go up or come down.'],
          [
            '`Visitors and Google`',
            'Visits this week, the pages people read most, and how Google is doing.',
          ],
        ],
      },
      { kind: 'p', text: 'A card with nothing to say may not show at all. That is normal.' },
      {
        kind: 'fold',
        title: 'Take the tour again',
        body: [
          {
            kind: 'p',
            text: 'At the foot of Home, next to `Need a hand?`, click `Show me around` for the whole Studio or `How this screen works` for Home.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'It says visitor numbers are not switched on yet',
        body: [
          {
            kind: 'p',
            text: `They need connecting once. Ask ${SITE.contactName}. Nothing else is affected.`,
          },
        ],
      },
      { kind: 'seealso', items: ['find-your-way', 'website-status', 'housekeeping'] },
    ],
  },
  {
    slug: 'website-status',
    category: 'Start here',
    title: 'Is my change on the website yet?',
    icon: 'clock',
    lead: 'The small line at the top right answers this, wherever you are in the Studio.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['The line at the top', 'Your website, on Home', 'What it means'],
        rows: [
          ['`Website up to date`', '`Live`', 'Everything you published is on the website.'],
          [
            '`Updating the website, about 3 minutes`',
            '`Updating`',
            'You just published. Carry on working.',
          ],
          [
            '`The website update is taking longer than usual`',
            '`Taking a while`',
            'Your change is safe. It usually catches up by itself.',
          ],
        ],
      },
      {
        kind: 'callout',
        tone: 'why',
        title: 'Why it is not instant',
        text: 'The website is built ahead of time so it opens fast on a phone. Each time you publish it is built again, which takes a few minutes.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The update is taking a long time, or says it failed',
        body: [
          {
            kind: 'steps',
            items: [
              'Give it an hour. Another update may be finishing first.',
              'On Home, under `Your website`, press `Try again` if the button is there.',
              `Still stuck? Tell ${SITE.contactName}. Nothing you published is lost, and the website keeps showing the last good version.`,
            ],
          },
        ],
      },
      {
        kind: 'fold',
        title: 'There is no line at all',
        body: [
          {
            kind: 'p',
            text: 'The Studio could not ask the website when it was last built. Your edits are safe. Reload the Studio in a few minutes.',
          },
        ],
      },
      { kind: 'seealso', items: ['start-here', 'studio-home'] },
    ],
  },
  {
    slug: 'help-panel',
    category: 'Start here',
    title: 'Get help while you edit',
    icon: 'bulb',
    lead: 'The right guide, open beside the page you are working on.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open any page, review, service or question.',
          {
            text: 'In the row of small icons at its top right, click the question mark, `Help for this page`.',
            see: 'a panel beside your boxes.',
          },
          'Read `Worth a look` for anything on this page to check, and `How to` for the guides that fit it.',
          'Close it with the cross. It never changes anything.',
        ],
      },
      { kind: 'shot', key: 'help-panel' },
      {
        kind: 'p',
        text: 'Some boxes also have a small `How to` button after their description. It opens the guide at the part about that box.',
      },
      {
        kind: 'fold',
        title: 'I cannot see the question mark',
        body: [
          {
            kind: 'p',
            text: 'On a narrow screen the icons fold into the menu with three dots in the same place. `Help for this page` is in there.',
          },
        ],
      },
      { kind: 'seealso', items: ['check-page', 'find-your-way'] },
    ],
  },

  // ------------------------------------------------------------- On your phone
  {
    slug: 'quick-update',
    category: 'On your phone',
    title: 'Quick update from your phone',
    icon: 'bolt',
    lead: 'Seven small jobs, each under a minute between clients.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Quick update'], link: { tool: 'quick-update' } },
      {
        kind: 'steps',
        items: [
          'Open **reiddesignllc.com/studio** on your phone and sign in.',
          'Tap the three lines at the top left, then `Quick update`.',
          'Pick a job and fill in its few boxes.',
          {
            text: 'Tap `Put it on the website`.',
            see: 'a note that it is published. It shows on the website a few minutes later.',
          },
        ],
      },
      { kind: 'shot', key: 'quick-update-tiles' },
      { kind: 'h', text: 'What each one does' },
      {
        kind: 'table',
        head: ['Job', 'What it does'],
        rows: [
          ['`Post a photo`', 'Adds one photo to your Portfolio, as a draft. See below.'],
          [
            '`Add a review`',
            'Their words, name, town and stars. [More about reviews](guide:add-review).',
          ],
          [
            '`Post a notice`',
            'A line across the top of every page that takes itself down after the day you pick.',
          ],
          ['`Add a press mention`', 'Where you were featured, when, and a link.'],
          [
            '`Add a question`',
            'A question clients keep asking, at the end of its group on the Questions page.',
          ],
          ['`Update your Google rating`', 'The rating, and the day you checked it.'],
          ['`Change your availability`', 'The line by the green dot on Contact.'],
        ],
      },
      { kind: 'h', text: 'Post a photo' },
      {
        kind: 'steps',
        items: [
          'Tap `Post a photo`, then `Take a photo` or `Choose from your photos`.',
          'Say what it shows, for somebody who cannot see it.',
          'Choose `Portfolio`, then tap `Save as a draft`.',
          'Tap `Open it to check and publish`, and press `Publish` when you are happy.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'A photo waits for you to publish it.',
        text: 'The other six jobs go on the website as soon as you press the button. A photo does not.',
      },
      {
        kind: 'fold',
        title: 'Add a whole batch of photos',
        body: [
          {
            kind: 'p',
            text: 'Use [Add photos to your portfolio](guide:portfolio-photos) instead. It takes as many as you like at once, on a phone too.',
          },
        ],
      },
      { kind: 'seealso', items: ['studio-on-your-phone', 'portfolio-photos', 'announcement'] },
    ],
  },
  // Shared by every site (phoneGuides.ts, PORTABLE). The two left out do not fit here: Reid's
  // Post a photo only goes to the Portfolio (covered above), and "Earlier versions" is off.
  ...phoneGuides(SITE.contactName, ['post-a-photo', 'earlier-versions']).map((guide) => ({
    ...guide,
    category: 'On your phone' as const,
  })),

  // ------------------------------------------------------ Portfolio and photos
  {
    slug: 'portfolio-photos',
    category: 'Portfolio and photos',
    title: 'Add photos to your portfolio',
    icon: 'image',
    lead: 'Pick them, put them in order, press Publish. No writing needed.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Portfolio photos'],
        link: { doc: 'portfolioPage', field: 'gallery' },
      },
      { kind: 'h', text: 'Add them' },
      {
        kind: 'steps',
        items: [
          'Click `Portfolio photos` in the menu, or `Add portfolio photos` on Home.',
          'Click `Choose photos` and pick as many as you like. On a computer you can drag a batch from a folder onto the box.',
          'Drag a photo to change its place. The first ones are what clients see first, so lead with your favorites.',
          'Press `Publish`.',
        ],
      },
      { kind: 'shot', key: 'portfolio-photos' },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Ask first.',
        text: "Only show a client's home if they are happy for you to. It is easiest to ask before you take the photos.",
      },
      { kind: 'h', text: 'Add a caption' },
      {
        kind: 'p',
        text: 'Captions are optional. Click a photo and type in `Caption`. The words show under it on the page, people who cannot see the photo hear them, and Google reads them.',
      },
      { kind: 'h', text: 'Take one off' },
      {
        kind: 'p',
        text: 'Click the three dots on the photo, choose `Remove`, then press `Publish`. The photo stays in [your photo library](guide:photo-library), so you can use it again.',
      },
      {
        kind: 'fold',
        title: 'How the website lays them out',
        body: [
          {
            kind: 'p',
            text: 'Photos show at their full shape, so nothing is cropped. Now and then a wide photo with a caption shows larger. The website picks those for you.',
          },
        ],
      },
      { kind: 'seealso', items: ['portfolio-photo-tips', 'photo-library', 'section-visibility'] },
    ],
  },
  {
    slug: 'portfolio-photo-tips',
    category: 'Portfolio and photos',
    title: 'Photos that look good on your portfolio',
    icon: 'image',
    lead: 'Three kinds of shot, and how to take them.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['Shot', 'How to take it'],
        rows: [
          ['The wide shot', 'The whole room and how it works. These make the best first photos.'],
          [
            'The before',
            'From the exact spot of the after, at the same height and zoom, so the two line up. It is allowed to look messy.',
          ],
          [
            'The details',
            'The throw on the sofa arm, the new hardware, the lamp you hunted for. These are the easiest to make look designed.',
          ],
        ],
      },
      { kind: 'h', text: 'Before you press the button' },
      {
        kind: 'checklist',
        items: [
          'Every lamp is on and the curtains are open.',
          'You are in a corner, holding the phone at chest height.',
          'Nothing personal shows: family photos, mail, a street number.',
        ],
      },
      {
        kind: 'p',
        text: 'Upload them straight from the camera or phone. The website makes the smaller sizes.',
      },
      {
        kind: 'p',
        text: 'There is a longer checklist under `Your business` in the menu, then `Grow your studio`.',
      },
      { kind: 'seealso', items: ['portfolio-photos', 'images-and-alt'] },
    ],
  },
  {
    slug: 'images-and-alt',
    category: 'Portfolio and photos',
    title: 'Add or change a picture on a page',
    icon: 'image',
    lead: 'Put the picture in, then write the one line that says what it shows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page and find the picture box.',
          'If it is empty, drag a photo onto it, or click `Upload`. `Select` uses one you have uploaded before.',
          'To swap a picture, click the three dots on it, then `Upload` or `Select`.',
          'Fill in `Alt text`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'What alt text is' },
      {
        kind: 'p',
        text: 'One plain sentence saying what the picture shows. It is read aloud to people who cannot see it, and Google reads it too. Write "Dining room with a round walnut table under a linen pendant", not "IMG_2041".',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Upload the biggest one you have.',
        text: 'The website makes every size it needs. A photo you shrank first only looks worse.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The website cuts off part of my photo',
        body: [
          {
            kind: 'p',
            text: 'Point at the picture in its box and click the crop button, `Crop image`. Move the circle onto the part that must always show, then publish.',
          },
        ],
      },
      { kind: 'seealso', items: ['photo-library', 'home-hero', 'portfolio-photo-tips'] },
    ],
  },
  {
    slug: 'photo-library',
    category: 'Portfolio and photos',
    title: 'Look through every photo you have uploaded',
    icon: 'image',
    lead: 'One place for all your photos, and where each one is used.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Media'], link: { tool: 'media' } },
      {
        kind: 'p',
        text: 'You do not have to come here to use a photo. Upload one on any page and it lands in the library by itself.',
      },
      { kind: 'h', text: 'See where a photo is used' },
      {
        kind: 'steps',
        items: [
          'Click `Media` in the menu.',
          'Click the photo.',
          {
            text: 'Click the `References` tab.',
            see: 'how many places use it, and which pages they are.',
          },
        ],
      },
      { kind: 'h', text: 'Delete a photo' },
      {
        kind: 'callout',
        tone: 'critical',
        title: 'Deleting a photo here is for good.',
        text: 'It removes the original, and it does not go to the Trash. Look at `References` first. If anything is listed there, leave the photo alone.',
      },
      {
        kind: 'p',
        text: 'To take a photo off one page, remove it on that page instead. It stays here, ready to use again.',
      },
      { kind: 'seealso', items: ['images-and-alt', 'portfolio-photos'] },
    ],
  },
  {
    slug: 'home-hero',
    category: 'Portfolio and photos',
    title: 'Change the photos at the top of the home page',
    icon: 'home',
    lead: 'One photo, or a slow slideshow of a few.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Pages', 'Built-in pages', 'Home'],
        link: { doc: 'homePage', field: 'heroImages' },
      },
      {
        kind: 'steps',
        items: [
          'Open the `Hero` tab and find `Hero images`.',
          'Add, swap or remove photos. One shows as a still. Two or more fade slowly into each other.',
          'Drag your strongest photo to the top. It is the one every visitor sees first.',
          'Press `Publish`.',
        ],
      },
      { kind: 'seealso', items: ['images-and-alt', 'portfolio-photo-tips'] },
    ],
  },
  {
    slug: 'instagram',
    category: 'Portfolio and photos',
    title: 'Your Instagram feed on the website',
    icon: 'image',
    lead: 'Your latest posts, refreshed every week. Nothing to upload.',
    diy: 'mixed',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Site settings', 'Instagram feed'],
        link: { doc: 'siteSettings', field: 'instagramFeedOnHome' },
      },
      {
        kind: 'p',
        text: 'Once it is switched on, the website shows your newest posts. They refresh every Monday, and each time you publish something.',
      },
      {
        kind: 'bullets',
        items: [
          '`Show on the home page` and `Show on the Contact page` turn it on or off in each place.',
          '`Heading` and `Short intro` are the words above it.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'The first time needs a hand.',
        text: `Instagram asks you to approve the connection once. ${SITE.contactName} walks you through it.`,
      },
      { kind: 'seealso', items: ['menus-and-footer', 'section-visibility'] },
    ],
  },

  // --------------------------------------------- Prices, reviews and questions
  {
    slug: 'prices',
    category: 'Prices, reviews and questions',
    title: 'Change a price or a service',
    icon: 'document',
    lead: 'Change it once and every page that shows it follows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Services and prices'],
        link: { pane: 'content;pricing;service' },
      },
      {
        kind: 'steps',
        items: [
          'Click `Services and prices` in the menu, or `Change a price` on Home.',
          'Click the service.',
          'Change `Price display`, exactly as clients should read it. Start it with "Starting at" when the price can go up with the size of the job.',
          'Change `Internal price (number)` to match. It feeds the price Google sees.',
          'Change `Short description` and `Features` if what is included has changed.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Describe styling, not construction.',
        text: 'Furniture, color and paint, decor, rugs, lighting, hardware and trim. Not cabinets, tile, appliances or changing the layout.',
      },
      { kind: 'h', text: 'Change the order' },
      {
        kind: 'p',
        text: 'Drag a service up or down in the list. The website shows them in the same order.',
      },
      { kind: 'h', text: 'E-Design prices' },
      {
        kind: 'p',
        text: 'E-Design has its own. Click `E-Design prices` in the menu, then the `Pricing Tiers` tab. Each tier has a `Price display` and a `Price (number, internal)` to change together.',
      },
      { kind: 'seealso', items: ['availability', 'section-visibility'] },
    ],
  },
  {
    slug: 'add-review',
    category: 'Prices, reviews and questions',
    title: 'Add a client review',
    icon: 'add',
    lead: 'A Google review, a kind text, an email: their words, on your website.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Reviews'], link: { pane: 'content;testimonial' } },
      { kind: 'h', text: 'On your phone' },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and tap `Add a review`.',
          'Paste their words into `Their words`, exactly as they wrote them.',
          'Add their name and town, where it came from, and the stars if it is from Google.',
          'Tap `Put it on the website`.',
        ],
      },
      { kind: 'h', text: 'At your desk' },
      {
        kind: 'steps',
        items: [
          'On Home, click `Add a review`.',
          'Paste their words into `Quote`. Put their name in `Attribution`, and their town in `Location (optional)`.',
          'Set `Date`, `Source` and, for Google, `Star rating`. `Review URL (optional)` takes the link to the review.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'Google reviews with stars go on the home page by themselves, newest first.',
      },
      { kind: 'h', text: 'Feature one, or hide one' },
      {
        kind: 'bullets',
        items: [
          'To put a favorite forward, open it from `Reviews` and turn on `Featured`.',
          'To keep one off the website without deleting it, turn on `Hide on the website`. The `Hidden` tab of the list finds it again.',
        ],
      },
      { kind: 'seealso', items: ['ask-for-review', 'google-rating', 'lists'] },
    ],
  },
  {
    slug: 'ask-for-review',
    category: 'Prices, reviews and questions',
    title: 'Ask a client for a Google review',
    icon: 'testimonial',
    lead: 'One a week adds up fast. Here is the link and a line to send.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Site settings', 'Reviews'],
        link: { doc: 'siteSettings', field: 'googleWriteReviewUrl' },
      },
      {
        kind: 'steps',
        items: [
          'Copy the link in `"Leave a review" link`.',
          'Text or email it to a client who is happy with their room, while it is still new to them.',
          'On Home, under `This week`, tick `Ask a happy client for a Google review`.',
          'When the review comes in, [add it to the website](guide:add-review).',
        ],
      },
      { kind: 'h', text: 'What to send' },
      {
        kind: 'copy',
        text: 'It was such a joy working on your living room. If you have a minute, a short Google review helps other families find me: [your link]',
      },
      { kind: 'p', text: 'Ask once, keep it personal, and thank them either way.' },
      { kind: 'seealso', items: ['add-review', 'google-rating'] },
    ],
  },
  {
    slug: 'google-rating',
    category: 'Prices, reviews and questions',
    title: 'Update your Google rating',
    icon: 'check',
    lead: 'The stars on Home, Services, About and Contact. Once a month is plenty.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Site settings', 'Reviews'],
        link: { doc: 'siteSettings', field: 'googleRating' },
      },
      {
        kind: 'steps',
        items: [
          'Look up **Reid Design** on Google and note the number beside the stars.',
          'On Home, click `Update your Google rating`.',
          'Type the number into `Google star rating`.',
          'Set `Rating last checked` to today.',
          'Press `Publish`.',
        ],
      },
      { kind: 'shot', key: 'google-rating-fields' },
      {
        kind: 'p',
        text: 'On your phone, `Quick update` has `Update your Google rating` too.',
      },
      {
        kind: 'fold',
        title: 'Get a new link for asking for reviews',
        body: [
          {
            kind: 'p',
            text: 'On your Google profile, click `Ask for reviews`, then `Copy link`. Paste it into `"Leave a review" link`.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Why the website does not show how many reviews you have',
        body: [
          {
            kind: 'p',
            text: 'A number typed by hand is out of date the day the next review comes in.',
          },
        ],
      },
      { kind: 'seealso', items: ['ask-for-review', 'add-review'] },
    ],
  },
  {
    slug: 'press',
    category: 'Prices, reviews and questions',
    title: 'Add a press mention',
    icon: 'add',
    lead: 'Featured in a magazine, a blog or a podcast? Put it on the website.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Press'], link: { pane: 'content;pressMention' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Press mention`. On your phone, use `Quick update`, then `Add a press mention`.',
          'Type where it appeared, like "Indianapolis Monthly", and the date it came out.',
          'Paste the link if it is online. Add a short line they wrote about you, exactly as written, if there is one.',
          'Add their logo if you have it. That one is only in the full editor.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Show your press on a page' },
      {
        kind: 'p',
        text: 'It shows wherever a `Press mentions` section sits, newest first. To add one, click `Add a section` on the page and pick `Press mentions`, under `Reviews and press`. The section stays invisible until you have at least one mention.',
      },
      { kind: 'seealso', items: ['extra-sections', 'lists'] },
    ],
  },
  {
    slug: 'add-question',
    category: 'Prices, reviews and questions',
    title: 'Add a question to the Questions page',
    icon: 'question',
    lead: 'Asked the same thing twice this month? Answer it once on the website.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Questions and answers'], link: { pane: 'content;faqItem' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Question`. On your phone, use `Quick update`, then `Add a question`.',
          'Type the question the way a client would ask it.',
          'Write the answer in a few short sentences.',
          'Pick its group: Getting Started, Pricing & Cost, The Process, Logistics or Service Area.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Move it, or show it on Process too' },
      {
        kind: 'bullets',
        items: [
          'Change `Display order` to move it within its group. Lower numbers show first.',
          'Turn on `Also show on Process page` to add it to the questions at the bottom of Process.',
        ],
      },
      { kind: 'seealso', items: ['lists', 'quick-update'] },
    ],
  },
  {
    slug: 'lists',
    category: 'Prices, reviews and questions',
    title: 'Find and tidy things in a list',
    icon: 'search',
    lead: 'Reviews, press, questions, announcements and your own pages all work the same way.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Find one' },
      {
        kind: 'bullets',
        items: [
          'Type in the search box over the list.',
          'Use the tabs to see part of it, like `Live` or `Drafts`.',
          'Click a column heading, like `Title` or `Updated`, to sort by it. Click again to flip the order.',
        ],
      },
      { kind: 'h', text: 'Change several at once' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Tick the boxes at the left of the rows you want.',
            see: 'a bar with what you can do to all of them.',
          },
          'Press `Publish` or `Move to Trash`.',
          'Changed your mind? Press `Undo` in the note that comes up.',
        ],
      },
      { kind: 'h', text: 'Just one row' },
      {
        kind: 'p',
        text: 'Click its name to open it, or the three dots at the right of the row for a short menu.',
      },
      { kind: 'seealso', items: ['take-it-down', 'trash', 'add-review'] },
    ],
  },

  // ------------------------------------------------------------- Change a page
  {
    slug: 'edit-a-page',
    category: 'Change a page',
    title: 'Change the words on a page',
    icon: 'document',
    lead: 'Click the words on the real page, type, and publish.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview'], link: { tool: 'presentation' } },
      {
        kind: 'steps',
        items: [
          'Click `Live preview` in the menu.',
          {
            text: 'Click `All pages` and pick the page.',
            see: 'the real page, with your unpublished changes on it.',
          },
          'Turn on `Edit mode`, above the page.',
          'Click the words you want to change. The box that holds them opens at the right.',
          'Type. The page changes as you go.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Without the preview' },
      {
        kind: 'p',
        text: 'Click `Pages` in the menu, then the `Built-in pages` tab for Home, About, Services and the rest. A long page is split into tabs, one for each part of it, like `Hero`.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I click words in the preview and nothing opens',
        body: [
          {
            kind: 'p',
            text: 'Check that `Edit mode` is on. When it is off the page works like the website, so a click follows the link instead. If the page looks stuck, press the round arrow, `Reload the preview`.',
          },
        ],
      },
      { kind: 'seealso', items: ['live-preview', 'extra-sections', 'check-page'] },
    ],
  },
  {
    slug: 'live-preview',
    category: 'Change a page',
    title: 'Use Live preview',
    icon: 'play',
    lead: 'The page in the middle, its sections on the left, its boxes on the right.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview'], link: { tool: 'presentation' } },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'You are looking at your draft.',
        text: 'Clients do not see what is here until you press `Publish`. `Open on the website` shows you what they see now.',
      },
      {
        kind: 'table',
        head: ['Use this', 'To do this'],
        rows: [
          [
            '`This page`',
            'See the sections on this page. Click one to change it, drag one to move it.',
          ],
          ['`All pages`', 'Go to another page.'],
          ['`Edit mode`', 'Click words on the page to change them.'],
          ['`Desktop` and `Phone`', 'See the page at each size. Many clients will be on a phone.'],
          ['`Open on the website`', 'Open the live page in a new tab.'],
        ],
      },
      { kind: 'h', text: 'On the page itself' },
      {
        kind: 'p',
        text: 'With `Edit mode` on, point at a section for its own small menu, or drag it by its handle. A section you added also has a round button in its top corner for its layout, like which side the photo sits.',
      },
      { kind: 'seealso', items: ['edit-a-page', 'extra-sections', 'share-a-preview'] },
    ],
  },
  {
    slug: 'extra-sections',
    category: 'Change a page',
    title: 'Add, move or hide a section',
    icon: 'blocks',
    lead: 'A page is a stack of sections. Change their order any time.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview', 'This page'], link: { tool: 'presentation' } },
      {
        kind: 'p',
        text: 'The easiest place is [Live preview](guide:live-preview), where you see each move as you make it. Home, About, Services, Process, E-Design and the pages you build all work this way.',
      },
      { kind: 'h', text: 'Add one' },
      {
        kind: 'steps',
        items: [
          'Open the page in `Live preview` and click `This page`.',
          'Click `Add a section` at the end of the list, or point at the gap between two sections.',
          'Pick one from the window of pictures. [Choose a section and its look](guide:section-kinds) says what each is for.',
          'Fill it in, then press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Move one' },
      {
        kind: 'p',
        text: 'Drag it by the dots at its left edge, or click its three dots and choose `Move up` or `Move down`.',
      },
      { kind: 'h', text: 'Hide or remove one' },
      {
        kind: 'p',
        text: 'Click the three dots on the section and choose `Remove`. A part that came with the page keeps its words: click `Add a section`, pick that part again, and it returns as it was. A section you added yourself goes with its words.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'The design looks after itself.',
        text: 'Colors, spacing and fonts come from where a section sits, so the page always looks like the rest of the website.',
      },
      {
        kind: 'fold',
        title: 'Do it without the preview',
        body: [
          {
            kind: 'p',
            text: 'Open the page from `Pages` and click its `Layout & order` tab. `Page layout` is the same list. On a page you built, the list is called `Sections`.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Questions, Contact, Portfolio and Privacy',
        body: [
          {
            kind: 'p',
            text: 'These four keep their shape. They have an `Extra sections` box instead, and what you add there shows at the foot of the page.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I removed the wrong section',
        body: [
          {
            kind: 'p',
            text: 'Click the three dots beside the lower `Publish` and choose `Undo last change`. It steps back one change at a time.',
          },
        ],
      },
      { kind: 'seealso', items: ['section-kinds', 'reuse-sections', 'section-visibility'] },
    ],
  },
  {
    slug: 'section-kinds',
    category: 'Change a page',
    title: 'Choose a section and its look',
    icon: 'blocks',
    lead: 'What each kind is for, and what Standard, Quiet and Feature do.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Click `Add a section` and a window shows a picture of each kind. Search it, or pick a group on the left.',
      },
      { kind: 'h', text: 'The kinds' },
      {
        kind: 'table',
        head: ['Section', 'Good for'],
        rows: [
          ['`Opening banner`', 'A big opener at the top of a page.'],
          ['`Closing invitation`', 'A band at the end that asks for the booking.'],
          ['`Text`', 'A few paragraphs.'],
          ['`Text in columns`', 'Two or three short columns side by side.'],
          ['`One quote`', 'One client, in their own words.'],
          ['`Numbers row`', 'A few figures worth knowing.'],
          ['`Row of buttons`', 'Where to go next, as buttons or cards.'],
          ['`Photo beside words`', 'One photo with its story.'],
          ['`Photo gallery`', 'Several photos together.'],
          ['`Video`', 'A YouTube or Vimeo link.'],
          ['`One wide photo`', 'One photo across the page. It opens bigger on a tap.'],
          ['`Cards with photos`', 'A few rooms or services, each with a line and a link.'],
          ['`Groups of cards`', 'A longer set of cards, in named groups.'],
          ['`A letter`', 'A short note signed by you. Good on About or Contact.'],
          ['`Notice`', 'One slim line. Give it a last day and it takes itself down.'],
          ['`Timeline`', 'Dated steps, like a project from first visit to reveal.'],
          ['`Fold-out answers`', 'Questions that each open on a tap.'],
          ['`Tabs`', 'A few short panels a visitor switches between.'],
          ['`Contact details`', 'Fills itself from your business info.'],
          ['`Steps on a path`', 'From first call to reveal, with a button at the end.'],
          ['`Press mentions`', 'Your [press list](guide:press), newest first.'],
        ],
      },
      { kind: 'h', text: 'Standard, Quiet or Feature' },
      {
        kind: 'p',
        text: 'Most sections with words or photos have a `Look`. Some offer only the first two.',
      },
      {
        kind: 'table',
        head: ['Look', 'What it does'],
        rows: [
          [
            '`Standard`',
            "The page's usual rhythm of linen and paper. Leave it here most of the time.",
          ],
          ['`Quiet`', 'Always on linen, for a section that should sit back.'],
          ['`Feature`', 'The dark band, for the one section you want noticed.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'One Feature per page is plenty.',
        text: 'The dark band works because it is rare. Beside another dark band, or at the very end of a page, it stays Standard by itself.',
      },
      { kind: 'seealso', items: ['extra-sections', 'reuse-sections', 'accent-word'] },
    ],
  },
  {
    slug: 'accent-word',
    category: 'Change a page',
    title: 'Add a handwritten word to a heading',
    icon: 'document',
    lead: 'One word in the script lettering, like on your Instagram graphics.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Find the heading on the page, and the accent box near it. On most pages it is called `Script-font accent word (optional)`.',
          'Type **one** word from the heading, spelled exactly the same.',
          'Press `Publish`.',
        ],
      },
      { kind: 'p', text: 'Leave the box empty for no accent.' },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Keep it special.',
        text: 'One word in a heading, and not in every heading.',
      },
      {
        kind: 'fold',
        title: 'The top of the home page is different',
        body: [
          {
            kind: 'p',
            text: 'There the box is `Accent words (optional)`. It takes a word or a short phrase, and sets it in italic instead of the handwriting.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'My accent word is not showing',
        body: [
          {
            kind: 'p',
            text: 'It has to be in the heading, spelled the same way. If you changed the heading, change the accent word to match.',
          },
        ],
      },
      { kind: 'seealso', items: ['edit-a-page', 'section-kinds'] },
    ],
  },
  {
    slug: 'about-off-the-clock',
    category: 'Change a page',
    title: 'Fill in the "Off the clock" part of About',
    icon: 'document',
    lead: 'A few personal answers clients love to read.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Pages', 'Built-in pages', 'About'],
        link: { doc: 'aboutPage', field: 'personalHeadline' },
      },
      {
        kind: 'steps',
        items: [
          'Open the `Personal` tab.',
          'Fill in what feels right: `Currently`, `Rapid fire`, `Favorite local spots`, `Beyond design`, `Candid photo (optional)`. Leave the rest empty.',
          'Type a heading in `Personal section headline`. The section stays hidden until you do, so nothing shows half finished.',
          'Press `Publish`.',
        ],
      },
      { kind: 'seealso', items: ['edit-a-page', 'images-and-alt'] },
    ],
  },
  {
    slug: 'section-visibility',
    category: 'Change a page',
    title: 'Turn a part of the website on or off',
    icon: 'check',
    lead: 'Hide the Portfolio or E-Design pages until you are ready.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Site settings', 'Section visibility'],
        link: { doc: 'siteSettings', field: 'sectionVisibility' },
      },
      {
        kind: 'steps',
        items: [
          'Turn the switch for `Portfolio` or `E-Design` off, or back on.',
          {
            text: 'Press `Publish`.',
            see: 'in a few minutes, the part gone from the menu, the footer and the home page. Anyone with an old link lands on the home page.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Turning it off deletes nothing.',
        text: 'Your words and photos stay where they are. Turn it back on and everything returns.',
      },
      { kind: 'seealso', items: ['extra-sections', 'take-it-down', 'menus-and-footer'] },
    ],
  },

  // ---------------------------------------------- New pages and saved sections
  {
    slug: 'add-a-page',
    category: 'New pages and saved sections',
    title: 'Add a new page',
    icon: 'add',
    lead: 'Start from a layout that is already filled in, then make it yours.',
    diy: 'self',
    checked: CHECKED,
    ready: ['What the page is for, in one sentence', 'The words', 'A photo or two'],
    body: [
      {
        kind: 'path',
        items: ['New', 'Page, from a layout'],
        link: { pane: 'pages;page-layouts' },
      },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Page, from a layout`.',
          'Click the layout nearest to what you want. [Which page layout to pick](guide:page-templates) describes each one.',
          'Type the `Page title`, then click `Generate` beside `Web address`.',
          'Replace every line in [square brackets] with your own words, and add your photos.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Put it in the menu' },
      {
        kind: 'p',
        text: 'Open its `Menu placement` tab and turn on `Show in the top menu`. Leave it off and the page still works for anyone you send the link to.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Settle the web address before you publish.',
        text: 'Changing it later is safe, but people will have the old one. See [Rename a page without breaking links](guide:rename-a-page).',
      },
      { kind: 'seealso', items: ['page-templates', 'extra-sections', 'seo-fields'] },
    ],
  },
  {
    slug: 'page-templates',
    category: 'New pages and saved sections',
    title: 'Which page layout to pick',
    icon: 'blocks',
    lead: 'What each ready-made layout gives you.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Pages', 'Start a page from a layout'],
        link: { pane: 'pages;page-layouts' },
      },
      {
        kind: 'table',
        head: ['Layout', 'Good for'],
        rows: [
          [
            '`Service page`',
            'One service in full: what they get, how the visit works, what it costs.',
          ],
          [
            '`Town page`',
            'A town you work in, like Carmel or Avon: the homes there, recent rooms, a client from there. Helps people find you on Google.',
          ],
          [
            '`Seasonal styling offer`',
            'Holiday styling or a spring refresh: what is included, the dates, how to book.',
          ],
          ['`What happens at a consultation`', 'Someone about to book and a little nervous.'],
          [
            '`Project spotlight`',
            'One finished room: the big photo, what they asked for, what changed, their words.',
          ],
          ['`Questions page`', 'The questions people ask before they book, as fold-outs.'],
          ['`Simple page`', 'A banner, some words, photos and a way to get in touch.'],
          ['`Blank page`', 'Nothing yet. Add sections yourself.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Replace every [square bracket].',
        text: 'Each one says what to write there. Any you leave would show to clients, so a yellow note under the sections reminds you.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Keep to styling.',
        text: 'Furniture, color and paint, decor, rugs, lighting, hardware and trim. Nothing about cabinets, tile, appliances or moving walls.',
      },
      { kind: 'seealso', items: ['add-a-page', 'section-kinds'] },
    ],
  },
  {
    slug: 'reuse-sections',
    category: 'New pages and saved sections',
    title: 'Use a section on other pages',
    icon: 'copy',
    lead: 'Save a section once, then add a copy of it to any page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Save a section' },
      {
        kind: 'steps',
        items: [
          'Open the page that has the section you like.',
          'Click the three dots beside the lower `Publish`, then `Save a section as preset...`.',
          'Pick the section and give it a name you will know later.',
          'Click `Save section`.',
        ],
      },
      { kind: 'h', text: 'Add it to another page' },
      {
        kind: 'steps',
        items: [
          'Open the other page and click `Add a section`.',
          'On the left of the window, click `Saved sections`.',
          'Find yours and click `Add a copy`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'A copy is yours to change.',
        text: 'Changing it touches only that page. For a section that stays the same everywhere, see [Keep a section the same on every page](guide:synced-sections).',
      },
      {
        kind: 'fold',
        title: 'Find your saved sections',
        body: [{ kind: 'p', text: 'Click `Pages` in the menu, then the `Saved sections` tab.' }],
      },
      { kind: 'seealso', items: ['synced-sections', 'seasonal-patterns', 'extra-sections'] },
    ],
  },
  {
    slug: 'synced-sections',
    category: 'New pages and saved sections',
    title: 'Keep a section the same on every page',
    icon: 'sync',
    lead: 'Change it once and every page that shows it changes.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'A **synced section** shows a saved section, live. Good for the things that should always match, like your booking band or a review you want on several pages.',
      },
      { kind: 'h', text: 'Add one' },
      {
        kind: 'steps',
        items: [
          '[Save the section](guide:reuse-sections#Save a section) first, then open it under `Pages`, `Saved sections` and press `Publish`.',
          'Open the page it should go on and click `Add a section`.',
          'Click `Saved sections`, find yours and click `Add synced`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Change it everywhere' },
      {
        kind: 'path',
        items: ['Pages', 'Saved sections'],
        link: { pane: 'pages;sectionPreset' },
      },
      {
        kind: 'p',
        text: 'Open the saved section, change it and publish. Every page that shows it follows at the next website update.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'It really does change everywhere.',
        text: 'If one page needs different words, remove the synced section there and add a copy instead.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'Add synced is grayed out',
        body: [
          {
            kind: 'p',
            text: 'The saved section has not been published yet. Open it, press `Publish`, and come back.',
          },
        ],
      },
      { kind: 'seealso', items: ['reuse-sections', 'extra-sections'] },
    ],
  },
  {
    slug: 'seasonal-patterns',
    category: 'New pages and saved sections',
    title: 'Add a seasonal band to a page',
    icon: 'clock',
    lead: 'Holiday styling, a spring refresh, booking for next season: ready to fill in.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page. Home works well.',
          'Click `Add a section`, then `Saved sections`.',
          'Pick the one for the season and click `Add a copy`.',
          'Replace the [square brackets] with your dates and words, and move it where you want it.',
          'Press `Publish`. Remove it when the season is over.',
        ],
      },
      { kind: 'h', text: 'The ready-made ones' },
      {
        kind: 'bullets',
        items: [
          'Holiday styling, booking now',
          'Spring refresh',
          'Ready for hosting, for the fall',
          'Booking for next season, for when your calendar fills',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Use a copy here, not a synced one.',
        text: 'Each season needs its own dates and words.',
      },
      { kind: 'seealso', items: ['announcement', 'reuse-sections'] },
    ],
  },
  {
    slug: 'rename-a-page',
    category: 'New pages and saved sections',
    title: 'Rename a page without breaking links',
    icon: 'arrow',
    lead: 'The Studio sends people from the old address to the new one for you.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Pages', 'Pages you build'], link: { pane: 'pages;page' } },
      {
        kind: 'steps',
        items: [
          'Open the page and change `Page title`.',
          'Change `Web address` too, if the old one no longer fits.',
          'Press `Publish`. Anyone with the old link now lands on the new page.',
        ],
      },
      {
        kind: 'p',
        text: 'You can do this with the pages you built. Home, About and the other built-in pages keep their addresses.',
      },
      {
        kind: 'fold',
        title: 'See the old addresses, or add one by hand',
        body: [
          {
            kind: 'p',
            text: 'Click `Pages` in the menu, then the `Redirects` tab. Add one for an address that never existed here, like an old link someone still shares. Leave the others in place: removing one breaks that link again.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-page', 'take-it-down'] },
    ],
  },
  {
    slug: 'share-a-preview',
    category: 'New pages and saved sections',
    title: 'Show someone a page before it goes live',
    icon: 'copy',
    lead: 'A private link to your draft that works for a few days. They need no login.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page you are working on.',
          'Click the three dots beside the lower `Publish`, then `Share a preview`.',
          'Pick how long the link should work.',
          'Click `Make the link`, then `Copy`, and paste it into a text or an email.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'The link is shown once.',
        text: 'Copy it right away. If you lose it, make another.',
      },
      { kind: 'h', text: 'Stop a link early' },
      {
        kind: 'p',
        text: 'Open `Share a preview` on the same page. Under `Links for this page that still work`, click `Stop this link`.',
      },
      {
        kind: 'fold',
        title: 'Just a quick look',
        body: [
          {
            kind: 'p',
            text: '`Copy share link`, in the same menu, makes a link that works for about an hour.',
          },
        ],
      },
      { kind: 'seealso', items: ['check-page', 'live-preview'] },
    ],
  },

  // ---------------------------------------------- Business details and notices
  {
    slug: 'availability',
    category: 'Business details and notices',
    title: 'Availability, service areas and travel fees',
    icon: 'clock',
    lead: 'The line by the green dot on Contact, the towns you serve, what travel costs.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Business info'],
        link: { doc: 'businessInfo', field: 'availabilityStatus' },
      },
      {
        kind: 'steps',
        items: [
          'Click `Business info` in the menu.',
          'Change `Availability status`, like "Booking for spring".',
          'Add or remove a town under `Service areas`, or change a row in `Travel fee tiers`.',
          'Press `Publish`. Contact, Services and the footer all follow.',
        ],
      },
      {
        kind: 'p',
        text: 'Only the availability line? On your phone, `Quick update` has `Change your availability`.',
      },
      {
        kind: 'fold',
        title: 'Change your email or phone number',
        body: [
          {
            kind: 'p',
            text: 'Those are in `Site settings`, on the `Identity & contact` tab.',
          },
        ],
      },
      { kind: 'seealso', items: ['hours-and-address', 'enquiries', 'prices'] },
    ],
  },
  {
    slug: 'hours-and-address',
    category: 'Business details and notices',
    title: 'Opening hours, address and holidays',
    icon: 'clock',
    lead: 'All optional. By appointment only? One line is enough.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Business info'],
        link: { doc: 'businessInfo', field: 'openingHours' },
      },
      { kind: 'h', text: 'By appointment' },
      {
        kind: 'p',
        text: 'Type it in `A line under the hours (optional)`, like "By appointment", and leave the hours empty. That line can be all the hours there are.',
      },
      { kind: 'h', text: 'Set opening hours' },
      {
        kind: 'steps',
        items: [
          'Open `Business info` and find `Opening hours (optional)`.',
          'Add a row: the days, when you open and when you close.',
          'Turn on `These hours are confirmed`. Nothing shows until you do.',
          'Press `Publish`. They show in the footer, and Google can read them.',
        ],
      },
      { kind: 'h', text: 'Closed for a holiday' },
      {
        kind: 'p',
        text: 'Add a row to `Hours changes: holidays and closures`. Pick the day, choose `Closed all day` or `Different hours`, and publish. Your usual hours come back by themselves afterward.',
      },
      { kind: 'h', text: 'Show your address' },
      {
        kind: 'p',
        text: 'Fill in `Street address (optional)` and `ZIP code (optional)`, then turn on `The address is confirmed`. If clients never come to you, leave them blank.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Match your Google profile.',
        text: 'Use the same hours and address there. Two different answers confuse Google, and clients.',
      },
      { kind: 'seealso', items: ['availability', 'announcement'] },
    ],
  },
  {
    slug: 'enquiries',
    category: 'Business details and notices',
    title: 'Where inquiries and bookings go',
    icon: 'contact',
    lead: 'To your email, not the Studio. Here is how to keep on top of them.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'A message from the contact form comes to your email. A call booked through your scheduling link comes from Calendly. The Studio cannot see either one.',
      },
      { kind: 'h', text: 'Each week' },
      {
        kind: 'steps',
        items: [
          'Reply to every message and new booking in your email.',
          "On Home, under `This week`, tick `Answer this week's inquiries`.",
        ],
      },
      { kind: 'h', text: 'Change the booking link or its words' },
      {
        kind: 'path',
        items: ['Pages', 'Built-in pages', 'Contact'],
        link: { doc: 'contactPage', field: 'schedulingLink' },
      },
      {
        kind: 'steps',
        items: [
          'Open the `Scheduling` tab.',
          'Paste the new link into `Scheduling link (Calendly)`, or change its words in `Scheduling link label`.',
          'Leave `Availability note override` empty, unless Contact should say something different from the rest of the website.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I am not getting messages from the contact form',
        body: [
          {
            kind: 'p',
            text: `Check your spam folder first. If they are not there either, ask ${SITE.contactName}: the form is set up outside the Studio.`,
          },
        ],
      },
      { kind: 'seealso', items: ['availability', 'studio-home'] },
    ],
  },
  {
    slug: 'announcement',
    category: 'Business details and notices',
    title: 'Post an announcement',
    icon: 'bolt',
    lead: 'A bar across the top of the website, or a popup, for a few days or weeks.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Announcements'], link: { pane: 'announcement' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Announcement`. On your phone, use `Quick update`, then `Post a notice`.',
          'Fill in `Name (for you only)`, like "Booking for spring".',
          'Write the `Message`: one or two short sentences.',
          'Pick `Bar across the top` or `Popup window`, and a `Look`.',
          'Set `Show until (optional)`, so it takes itself down.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'Good ones: "Booking consultations for March", "Studio closed Thanksgiving week", a holiday styling offer.',
      },
      { kind: 'h', text: 'Show it on some pages only' },
      {
        kind: 'p',
        text: 'Under `Which pages?`, choose `Only the pages I pick` or `Every page except the ones I pick`, then pick them.',
      },
      { kind: 'h', text: 'Take it down early' },
      {
        kind: 'p',
        text: 'Open it, turn off `Turned on`, and publish. You can turn it on again next year.',
      },
      {
        kind: 'fold',
        title: 'How often a popup opens',
        body: [
          {
            kind: 'p',
            text: '`How often does the popup open?` is best left at `Once per visitor`. A popup on every page sends people away.',
          },
        ],
      },
      { kind: 'seealso', items: ['seasonal-patterns', 'hours-and-address', 'quick-update'] },
    ],
  },
  {
    slug: 'menus-and-footer',
    category: 'Business details and notices',
    title: 'Change the menu or the footer',
    icon: 'menu',
    lead: 'The links at the top, the button beside them, and the links at the foot.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Site settings', 'Menus & header button'],
        link: { doc: 'siteSettings', field: 'navItems' },
      },
      {
        kind: 'p',
        text: 'To put a page you built in the menu, you do not need this screen. See [Add a new page](guide:add-a-page#Put it in the menu).',
      },
      {
        kind: 'table',
        head: ['Box', 'What it changes'],
        rows: [
          ['`Top menu links`', 'The links at the top. Empty means the usual menu.'],
          ['`Header button`', 'The button beside them: its words, and where it goes.'],
          ['`Footer link columns`', 'The lists of links at the foot.'],
          ['`Footer small-print links`', 'The small links under them, like the privacy policy.'],
        ],
      },
      { kind: 'p', text: 'Drag rows to reorder them, then press `Publish`.' },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Filling in Top menu links replaces the whole menu.',
        text: 'Add every link you want, not only the new one. To go back to the usual menu, remove them all.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Keep the menu short.',
        text: 'Every extra link makes the one that matters harder to find. Six or so is plenty.',
      },
      { kind: 'seealso', items: ['add-a-page', 'section-visibility'] },
    ],
  },
  {
    slug: 'seo-fields',
    category: 'Business details and notices',
    title: 'What the Google and sharing boxes do',
    icon: 'search',
    lead: 'The title and sentence Google shows, and the picture a shared link shows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'p', text: 'Every page keeps these on a tab called `SEO`.' },
      {
        kind: 'table',
        head: ['Box', 'What to put in it'],
        rows: [
          [
            '`SEO title`',
            'The blue headline in Google. Name the service and the town: "Interior Designer in Plainfield, IN | Reid Design".',
          ],
          [
            '`SEO description`',
            'The sentence under it. Say who you help and what happens next, in about 150 characters.',
          ],
          [
            '`Social share image`',
            'The picture when someone shares the page in a text or on Facebook. A room photo works best.',
          ],
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Google decides in the end.',
        text: 'It usually follows what you write here, but a change can take a week or two to show.',
      },
      { kind: 'seealso', items: ['add-a-page', 'images-and-alt'] },
    ],
  },

  // --------------------------------------------------- Check, undo and tidy up
  {
    slug: 'check-page',
    category: 'Check, undo and tidy up',
    title: 'Check a page before you publish',
    icon: 'activity',
    lead: 'A last look that catches what is easy to miss. None of it stops you publishing.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page.',
          {
            text: 'In the row of small icons at its top right, click `Before you publish`.',
            see: 'a list beside the page of what is worth fixing. It updates as you type.',
          },
          'Fix what you agree with, then press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Read it through yourself' },
      {
        kind: 'checklist',
        items: [
          'The dates, prices and names are right.',
          'Every link goes where it says.',
          'Each picture has a line saying what it shows.',
          'It reads well on a phone. In `Live preview`, switch to `Phone`.',
          'Nothing is left in [square brackets].',
        ],
      },
      {
        kind: 'fold',
        title: 'Check the links and photos on one page',
        body: [
          {
            kind: 'p',
            text: 'Click the three dots beside the lower `Publish`, then `Check this page...`. It lists photos with no description, empty sections, and links to a page that does not exist.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Check the whole website',
        body: [
          {
            kind: 'p',
            text: 'Click `Checkup` in the menu. It looks at every page, and each thing it finds has a button that opens the right box.',
          },
        ],
      },
      { kind: 'seealso', items: ['help-panel', 'share-a-preview', 'housekeeping'] },
    ],
  },
  {
    slug: 'undo',
    category: 'Check, undo and tidy up',
    title: 'Undo a change',
    icon: 'restore',
    lead: 'From a minute ago, since you last published, or further back.',
    diy: 'mixed',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Just now' },
      {
        kind: 'p',
        text: 'Click the three dots beside the lower `Publish` and choose `Undo last change`, as many times as you need. `Redo` puts it back.',
      },
      { kind: 'shot', key: 'publish-menu' },
      { kind: 'h', text: 'Everything since you last published' },
      {
        kind: 'p',
        text: 'In the same menu, `Discard changes` throws away the draft and goes back to what is on the website. It is only there when a draft is waiting.',
      },
      { kind: 'h', text: 'Something you already published' },
      {
        kind: 'steps',
        items: [
          'Open the page and click `History`, at the top of its boxes.',
          'Click a time in the list to see the page as it was then.',
          'Press `Revert to revision`, look it over, and press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'History only goes back a few days.',
        text: `For anything older, tell ${SITE.contactName} the page and the day it was right. There is a copy of the whole website from every night.`,
      },
      { kind: 'seealso', items: ['trash', 'check-page'] },
    ],
  },
  {
    slug: 'take-it-down',
    category: 'Check, undo and tidy up',
    title: 'Take something off the website',
    icon: 'check',
    lead: 'Keep it for later, or put it in the Trash. You can bring either back.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['What you want gone', 'What to do'],
        rows: [
          ['A review', 'Open it and turn on `Hide on the website`.'],
          ['An announcement', 'Open it and turn off `Turned on`.'],
          [
            'One section of a page',
            '[Remove the section](guide:extra-sections#Hide or remove one).',
          ],
          ['Portfolio or E-Design', '[Turn that part off](guide:section-visibility).'],
          ['A service, question or press mention', 'Use `Take off the website`, below.'],
          ['A page you built', '[Move it to the Trash](guide:trash).'],
        ],
      },
      { kind: 'h', text: 'Take off the website' },
      {
        kind: 'steps',
        items: [
          'Open it and click the three dots beside the lower `Publish`.',
          'Choose `Take off the website`, then `Yes, take it off`.',
          'To put it back later, open it and press `Publish`. Your words are still there.',
        ],
      },
      { kind: 'seealso', items: ['trash', 'lists'] },
    ],
  },
  {
    slug: 'trash',
    category: 'Check, undo and tidy up',
    title: 'Move something to the Trash, and bring it back',
    icon: 'restore',
    lead: 'For things you are done with. They wait there until you want them.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Put it in the Trash' },
      {
        kind: 'steps',
        items: [
          'Open it and click the three dots beside the lower `Publish`.',
          'Choose `Move to Trash`, then `Yes, move it to Trash`. It leaves the website a few minutes later.',
        ],
      },
      {
        kind: 'p',
        text: 'In a list you can also [tick several rows](guide:lists#Change several at once) and move them together.',
      },
      { kind: 'h', text: 'Bring it back' },
      { kind: 'path', items: ['Trash'], link: { pane: 'trash' } },
      {
        kind: 'p',
        text: 'Click `Trash` in the menu, open the thing, and choose `Bring it back`. If it was on the website before, it goes back there too.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Two things do not come back.',
        text: 'A photo deleted in `Media`, and anything you `Delete forever` from the Trash.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'It says this cannot go in the Trash yet',
        body: [
          {
            kind: 'p',
            text: 'Something else on the website still uses it, and the message names what. Change that first, publish it, then try again.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I deleted something by mistake',
        body: [
          {
            kind: 'p',
            text: 'Just now? Press `Undo` in the note that came up. Otherwise open `Trash` and choose `Bring it back`.',
          },
        ],
      },
      { kind: 'seealso', items: ['take-it-down', 'undo'] },
    ],
  },
  {
    slug: 'housekeeping',
    category: 'Check, undo and tidy up',
    title: 'The monthly tidy-up',
    icon: 'check',
    lead: 'Ten minutes a month keeps the website feeling current.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 10 minutes',
    body: [
      {
        kind: 'checklist',
        items: [
          'Open `Checkup` in the menu and work down `Needs doing`.',
          'On Home, look at `Needs you`. Publish each old draft, or discard it.',
          '[Update your Google rating](guide:google-rating).',
          'Read your [availability line](guide:availability). Is it still true?',
          'In `Announcements`, look at what is `Showing now`.',
          'Add a few new [portfolio photos](guide:portfolio-photos).',
        ],
      },
      { kind: 'seealso', items: ['check-page', 'studio-home', 'something-wrong'] },
    ],
  },
  {
    slug: 'something-wrong',
    category: 'Check, undo and tidy up',
    title: 'When something is not right',
    icon: 'question',
    lead: `Where to look first, and what to tell ${SITE.contactName} if that does not fix it.`,
    diy: 'mixed',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['What is happening', 'Where to look'],
        rows: [
          [
            'The website still shows the old words',
            '[Is my change on the website yet?](guide:website-status)',
          ],
          ['I changed the wrong thing', '[Undo a change](guide:undo)'],
          ['Something is gone from the website', '[Look in the Trash](guide:trash#Bring it back)'],
          [
            'No messages from the contact form',
            '[Where inquiries and bookings go](guide:enquiries)',
          ],
        ],
      },
      { kind: 'h', text: 'Never click Remove field' },
      {
        kind: 'callout',
        tone: 'critical',
        title: 'Leave "Unknown field" boxes alone.',
        text: `If one ever shows up with a \`Remove field\` button, do not press it. It deletes the words in that box, and they cannot be brought back. Tell ${SITE.contactName}.`,
      },
      { kind: 'h', text: `What to tell ${SITE.contactName}` },
      {
        kind: 'checklist',
        items: [
          'Which page or screen you were on.',
          'What you were trying to do.',
          'What happened instead, with a picture of the screen if you can.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The Studio looks stuck or blank',
        body: [
          {
            kind: 'p',
            text: 'Reload the page. Your typing was saved as you went. If it is still stuck, sign out and in again, or try another browser.',
          },
        ],
      },
      { kind: 'seealso', items: ['undo', 'website-status'] },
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
  service: ['prices', 'take-it-down'],
  testimonial: ['add-review', 'ask-for-review', 'google-rating'],
  faqItem: ['add-question', 'take-it-down'],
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
  businessInfo: ['availability', 'hours-and-address'],
  redirect: ['rename-a-page'],
  trashedItem: ['trash'],
};

/**
 * Which guide explains a field (kit.config.ts guide.forField, PORTS.md card 134). A
 * field named here gets a quiet "How to" chip after its description that opens the
 * guide; add `section` (the text of one of the guide's `{ kind: 'h' }` blocks) to
 * open at that heading. Name fields that mean one thing everywhere: `seoTitle`, not
 * `title`. src/lib/studio-guides.test.ts checks every guide and heading exists, and
 * holds the list to 16.
 */
export const GUIDE_FOR_FIELD: FieldGuideMap = {
  fields: {
    seoTitle: { guide: 'seo-fields' },
    seoDescription: { guide: 'seo-fields' },
    seoImage: { guide: 'seo-fields' },
    alt: { guide: 'images-and-alt', section: 'What alt text is' },
    pageBuilder: { guide: 'extra-sections' },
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
    openingHours: { guide: 'hours-and-address', section: 'Set opening hours' },
  },
  // Schema type name -> section, for a type used in many places (none yet).
  types: {},
};
