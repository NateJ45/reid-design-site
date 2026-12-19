# The Studio's design: the project board

Written 2026-12-18 as the plan for moving this Studio to the family's new interface (grouped side menu, light top bar,
calm Home, full-width tables, focused editor), and **built 2026-12-19** on the starter's shared code (PORTS.md card 241,
`studio-interface.md`). This file is what makes it Reid Design's; "As built" below says where the result differs. Who edits and their jobs: `studio-plan.md`. The kit that
stays underneath: `studio-kit.md`. The public site's look: `DESIGN.md`.

## As built (2026-12-19)

- **Where it lives:** choices in `src/sanity/studioInterface.config.ts`; the menu's head, the Home cards and "Start a
  page" in `src/sanity/interface-reid/` with their styles in `reid.css`; what the cards read in `src/lib/reid-home.ts`.
  `src/sanity/interface/` is PORTABLE: never edit it here. `enabled: false` in the config brings the old Studio back.
- **Home** uses the shared "split" arrangement at every desktop width, so What clients see sits under the photos instead
  of running full width. The availability line is in that card, not the greeting (the greeting line is fixed text).
  Phones show six photos, three across.
- **One extra column per table** is what the shared tables allow, so Reviews puts source, stars and town in one, and the
  old sortable review and price tables stay ("Reviews, sort by any column", under Reviews).
- **Page layouts** have their own screen, "Start a page from a layout" (Pages, or New). The shared New now asks "start
  from" for types with more than one starting point as well; the screen stays because it explains each layout.
- **Not visible on the bench:** the page inside the Live preview (it needs a real sign-in; its outline and editor do
  show, screen `preview`) and Vision. Check both signed in.
- **Comments stay on**, against the shared guide: they are how Staci leaves Nathan a question (OPERATIONS.md, "Field
  comments"). Tasks are off; nothing used them.
- **The status line stays** under the top bar, beside Home's Your website card.
- **Looking at it without signing in:** `node tools/studio-bench/shoot.mjs --port 4693` (screens in
  `tools/studio-bench/screens.json`). Run `node scripts/fetch-fonts.mjs` first or the brand fonts are missing. The CI
  snapshot holds one service and one review, so the paint chips look sparse there.

## The idea

A designer's Studio is built around pictures. Home opens on the photos that are on the Portfolio, in their order, at a
size worth looking at, with the prices and the rating clients see beside them. Everything else is quiet paper, straight
hairlines and one serif.

It follows the public site's own rules (DESIGN.md, "The quiet pass", "Swatches carry content"):

- A paint chip appears only where it carries a fact, here a service and its price. No decorative chips, fans or strips.
- Nothing tilts. No decorative numbering.
- One solid button on a screen. Everything else is an outline or a link.
- Service scope holds in every example, hint and empty state: styling around the existing basics, never cabinets, tile,
  appliances or layout changes.

## Who edits, and their week

Staci, a few times a week: the phone between client visits, the laptop for photos. Nathan when asked. One editor, so no
roles beyond today's staff view.

| Job, in her words                         | How often                  | Where it will be                                                                |
| ----------------------------------------- | -------------------------- | ------------------------------------------------------------------------------- |
| Add photos to my portfolio                | when a room is finished    | Home photo wall, first quick action, Quick update "Post a photo", first in menu |
| Add a review                              | when one comes in          | Quick action, New menu, Quick update                                            |
| Answer inquiries, ask for a Google review | weekly, outside the Studio | Home, This week (ticked by hand)                                                |
| Check my Google rating                    | monthly                    | Home, What clients see; This week; Quick update                                 |
| Post a notice, change my availability     | when it happens            | Quick update; Announcements; Home, What clients see                             |
| Change a price                            | a few times a year         | Home price chips; Services and prices                                           |
| Change words or sections on a page        | now and then               | Pages; Live preview                                                             |
| See whether it is live, clear the Checkup | after each change          | Home, Your website and Needs you                                                |

Room stories were retired on 2026-11-04. `studio-plan.md` still describes them in places; nothing in the new interface
offers, counts or mentions one. The `project` type stays out of the menu, New, tables, Recent edits and Needs you.

## The menu

Drawn like the public site's phone menu, "the contents page": Espresso ground, names in Zodiak with a fine hairline
between groups. The page you are on is in italic with a small dot before it, not a filled block or a bar at the edge.
Group titles are sentence case in General Sans, as the site's eyebrows are, never small capitals. The head is the cream
RD monogram (`/studio-art/monogram-cream.png`) with "Reid Design" in Zodiak and "Plainfield, Indiana" under it. No wordmark
image (the logo is a stacked lockup, see `studioEdges.config.ts`).

Desk ids are unchanged, so guide, tour, Checkup and Home links keep working. "Admin" means hidden in the staff view today,
and it stays hidden.

| Group            | Item                  | Opens (today's tool or desk id)                         | Who   |
| ---------------- | --------------------- | ------------------------------------------------------- | ----- |
| (top, no title)  | Home                  | tool `home`                                             | all   |
|                  | Quick update          | tool `quick-update`                                     | all   |
| Your work        | Portfolio photos      | `portfolioPage`                                         | all   |
|                  | All pictures          | tool `media`                                            | admin |
| What clients see | Services and prices   | `content;pricing;service`                               | all   |
|                  | E-Design prices       | `content;pricing;eDesignPage`                           | all   |
|                  | Reviews               | `content;testimonial`                                   | all   |
|                  | Press                 | `content;pressMention`                                  | all   |
|                  | Questions and answers | `content;faqItem`                                       | all   |
|                  | Announcements         | `announcement`                                          | all   |
| The website      | Pages                 | `pages` (table of her own pages; built-in pages above)  | all   |
|                  | Live preview          | tool `presentation`                                     | all   |
|                  | Business info         | `content;businessInfo`                                  | all   |
|                  | Site settings         | `siteSettings`                                          | all   |
| Keep it running  | Checkup               | tool `checkup`                                          | all   |
|                  | Report                | tool `report`                                           | admin |
|                  | Site stats            | tool `stats`                                            | admin |
|                  | Trash                 | the Trash list                                          | all   |
| Foot             | Site Guide            | tool `site-guide`                                       | all   |
|                  | Your business         | `start-here` (at a glance, Brand kit, Grow your studio) | all   |
|                  | View the website      | the live site                                           | all   |

Vision stays developer-only and falls under "More" in local development.

**Reached from a table's header instead of the menu** (all still one click from their neighbour):

- Reviews: Reviews, Reviews from Google, Star rating.
- Services and prices: Services, Put them in order (the drag list), E-Design prices.
- Pages: Pages you build, Built-in pages (Home, About, Services, E-Design, Process, Portfolio, Questions, Contact, Privacy
  policy, Page not found), Saved sections, Redirects, Process steps, Values. The last two are drag lists.

If the shared menu cannot hold desk lists beside tools, the same names in the same order become sub-links of one Content
item. Counts: a quiet count of drafts beside a list that has them; an alert count only on Checkup, for findings marked
Needs doing. No inbox count, because inquiries go to Staci's email.

## The top bar

Paper, with a hairline below. Left: the screen's name in Zodiak and the way back. Middle: search (Ctrl K). Right: New, the
bell, the avatar.

- **New**: Review (the Google template), Announcement, Press mention, Question, Service, Page (her templates). Portfolio
  photos leads the list as "Add portfolio photos", a link to the gallery field, since photos are not documents.
- **Bell**: the website's last update only. The Messages, Requests and RSVP sources are off.
- **Palette extras** (Do): Change your availability, Update your Google rating, Change the menus, View the website, Show
  me around, Search all content.
- **Phone**: the drawer is the same Espresso contents page.

## Home

Auburn's Home is a greeting, a picture of the website and a list of needs. This one is led by her photographs.

1. **Greeting.** "Good morning, Staci" in Zodiak, the date, and her availability line with its dot, as on the Contact page.
   No banner art, so the photos are the first picture on the screen. The Waterfall "Design" lettering goes with the banner.
2. **Quick actions**, one row: **Add portfolio photos** (the one solid button), Add a review, Change a price, Update your
   Google rating, Quick update.
3. **On your Portfolio** (two thirds wide, this site's own card). The photos in their order, cropped 4:5, the first at
   double size because it leads the page, twelve at most and then "See all 21". A photo not yet published carries a
   "Not published" label. Clicking one opens the gallery. Read from `portfolioPage.gallery`, draft over published,
   with Sanity thumbnails (about 320px, lazy, sized so nothing shifts).
   _Empty:_ the framed-room art, "Your finished rooms go here", "Choose photos from your phone or computer. There is
   nothing to write.", and one button.
4. **Needs you** (one third). Checkup findings marked Needs doing, then changes saved but not published, then Worth a
   look. The portfolio, rating and ended-announcement rules feed it as they feed the Checkup today.
5. **This week** (one third). The four weekly checks, two ticked by hand, kept exactly as they work now
   (`kitConfig.thisWeek`, the `WEEK_TYPE` document).
6. **What clients see** (full width, this site's own card). One paint chip per service, in the website's order, with its
   name and price, each opening that service; then the Google rating with the day it was last checked, and the number of
   reviews showing. Chips use tones 1 to 4 only, so ink text always passes.
7. **Your website** (slim). Live, Updating or Failed, when it last updated, View the website. No live thumbnail of the
   home page: the photo wall is this Home's picture, and a second one would compete and slow the phone.
8. **Coming up.** Announcements with a start or end date ahead. Hidden when there are none. This is this site's own card
   (`interface-reid/HomeCards.tsx`); nothing on the site publishes by itself (card 247), so it only lists dates the website reads.
9. **Recent edits** and **Visitors** (with Google search numbers), as today.
10. **Foot.** Site Guide, Ask Nathan, Show me around, How this screen works, What's new, the staff view switch.

"Your pages" leaves Home: every link it holds is in the menu, the Pages table, the palette or Home's own cards (Menus and
the Instagram feed are palette entries and tabs of Site settings).

**Arrangement:** 1440 and up: photos two thirds, Needs you and This week stacked beside them, then the full-width client
card, then three quiet cards. 760 to 1439: photos over two columns. Phone: greeting, actions two up, Needs you, photos
three across (nine at most), This week, chips stacked, the rest.

**Tour stops:** `home-banner` the greeting, `home-quick-actions` the row, `home-this-week` This week, `home-is-it-live`
Your website, `home-fix-it` Needs you, `home-help` the foot. All six are used by `studio-tours.ts` today.

## Tables

| List           | Picture       | Columns                                | Tabs                              | Opens sorted by |
| -------------- | ------------- | -------------------------------------- | --------------------------------- | --------------- |
| Services       | featuredImage | Service, Price shown, Badge, On Home   | All, Live, Drafts                 | website order   |
| Reviews        | photo         | From, Town, Where, Stars, Date, Hidden | All, Live, Drafts, Hidden, Google | newest          |
| Press          | logo          | Outlet, Headline, Date                 | All, Live, Drafts                 | newest          |
| Questions      | none          | Question, Group, Also on Process       | All, Live, Drafts                 | group           |
| Announcements  | none          | Name, Style, Showing (from, until)     | All, Live, Scheduled, Ended       | newest          |
| Pages          | none          | Title and address, In the menu         | All, Live, Drafts                 | title           |
| Saved sections | none          | Name, What it is                       | All, Live, Drafts                 | title           |
| Redirects      | none          | Old address, New address, Permanent    | All                               | old address     |

- Services, Process steps and Values keep their drag lists: the order is theirs and a table cannot carry it.
- The two old "as a table" panes (`service-table`, `testimonial-table`) are replaced by these. Their columns are all kept.
- Bulk Move to Trash follows `kitConfig.trashTypes`. Redirects keep Delete, as today.
- Empty lists keep today's explanations from `structure.ts`.

## The editor

| Type          | Left                                                        | Right                                                                                                                          |
| ------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Service       | name, price, short and long description, features, best for | Image: featuredImage. On the website: showOnHomepage, badge, ctaLabel. Web address: slug. Sorting: priceNumeric, displayOrder  |
| Review        | quote, attribution, location                                | Status: hideOnWebsite, featured. Where it came from: source, sourceType, rating, date, reviewUrl, googleReviewId. Image: photo |
| Press mention | outlet, title, quote                                        | Details: date, url. Image: logo                                                                                                |
| Question      | question, answer                                            | Organize: category, displayOrder, alsoShowOnProcessPage                                                                        |
| Announcement  | internalTitle, heading, message, link                       | Status: enabled, showFrom, showUntil. Look and place: format, tone, placement, pages, frequency                                |
| Page          | title, sections                                             | Web address: slug. Menu: addToMainNav, navGroup, navLabel, addToFooter. Google: the three SEO fields                           |

Field names that do not exist are ignored, and a field's own `hidden` rule still wins.

- **Portfolio photos** gets the whole canvas in one column, so the photo grid can be large. "Choose photos"
  (`PortfolioPhotosInput`), drag to reorder and the SEO tab are untouched.
- **Built-in pages, Site settings, Business info**: one column, full width, with their tabs. Their tabs are the map of the
  page, so no cards are pulled out of them.
- **Process step, Value, Saved section, Redirect**: one column.
- The section editor and the Live preview page outline come from the shared code. This site's section pictures, the same blocks on each page (`reid-section-lists.test.ts`),
  section warnings, Look input (`SectionLookInput`), page navigator and layout handles must keep working beside them.

**Ready to publish**, only for types with a real finish line, never blocking:

- Service: price, short description, photo with a description.
- Review: the words and a name; stars and a date when it came from Google.
- Announcement: the message, a last day to show it, link complete.
- Page: title, web address, Google description of 160 characters or fewer, pictures described, no `[square bracket]` left
  from a template.
- Portfolio photos: at least one photo. Captions and descriptions are optional there and are not asked for.

## Colour and type

From `brand/brand.config.json` and the site's tokens. WCAG contrast ratios, computed 2026-12-18.

| Use                               | Light                       | Ratio                  | Dark                 | Ratio       |
| --------------------------------- | --------------------------- | ---------------------- | -------------------- | ----------- |
| Ground and words                  | Linen `#f7f3ee`, Ink        | 14.93                  | Ink `#231e1b`, Cream | 14.22       |
| Card and words                    | Paper `#fffdfa`, Ink        | 16.25                  | `#2e2723`, Cream     | 12.66       |
| Quiet words on ground / card      | Ink 2 `#5a4e46`             | 7.28 / 7.92            | Sandbar `#cdb09a`    | 8.07 / 7.18 |
| Links and small accents on card   | Walnut `#80604f`            | 5.58                   | Sandbar              | 7.18        |
| Solid button                      | Cream on Espresso `#5f4639` | 7.48                   | Ink on Oat `#e2cfbd` | 10.91       |
| Menu words                        | Cream on Espresso           | 7.48                   | Cream on `#1a1613`   | 15.50       |
| Menu quiet words and group titles | Oat on Espresso             | 5.74                   | Sandbar on `#1a1613` | 8.79        |
| Alert count                       | `#9f2f1c` on Cream          | 6.25                   | the same             | 6.25        |
| Price chips 1 to 4                | Ink                         | 13.51, 10.91, 8.1, 5.6 | the same             |             |

- **Espresso, not Walnut, for the menu**: cream on Walnut is 4.89, which leaves no room for a quieter second tone. It is also
  far enough from Auburn's near-black brick that the two do not read as one menu.
- **Warm Bronze `#9c7661` never carries small text** (3.99 on paper). It draws the focus ring, the current dot's outline on
  paper, and marks.
- Menu words are never faded with opacity. The two tones above are the only ones.

**Status pills** (words on ground): Live `#3f5140` on `#e6ebe2` 7.04; Changes `#6b4a16` on `#f4e6cb` 6.51; Needs doing `#9f2f1c` on `#f7e3dd` 5.86; Ended, Hidden `#5a4e46` on `#f1e7dc` 6.58; Draft is hollow, 7.92.
Dark: `#c5d3bd` on `#2e3a2e` 7.63; `#ebcb94` on `#43341d` 7.73; `#f2b5a6` on `#4a2219` 7.78.
These are the concept room's sage, clay and lake, so even the statuses are in the house palette.

**Type.** Zodiak for the greeting, screen and card titles, menu names and prices; General Sans for everything read or
typed. Both load from `/fonts/` through `studioFonts.css` and are never committed. Waterfall leaves Home with the banner;
its `studio.look.lettering` setting stays for the kit surfaces that read it.

**Shape and motion.** Corners 6px (`radius` in the brand file), not 12; hairlines instead of shadows; photos square-cornered as on
the site. Buttons are plain rectangles, and the sample tag's notch is kept for the price on a chip. Fades of 150 to 200ms,
none under reduced motion.

**Light is the default and dark stays.** The Appearance menu works today, so the new surfaces must follow it.

**Icons and art.** Keep the seven drawn icons (`brandIconArt.tsx`) by meaning: framed room for pictures, sample tag for prices and notices,
quote chip for reviews, question chip for questions and help, tape for the Checkup, pin for places, swatch fan for pages. They are used at 48px in
empty states and beside table titles. The menu is words only when open, as a contents page is; collapsed, it shows
single-colour line icons, because the drawn ones turn muddy at 20px on Espresso.

## What exists today, and where it goes

| Today                                                                                                                                        | After                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Tools: home, report, quick-update, structure, presentation, site-guide, checkup, stats, media (and vision in dev)                            | All kept, in the menu above                                                    |
| Quick update's six forms and Post a photo                                                                                                    | Unchanged                                                                      |
| Home: banner, four big buttons, This week, Is it live, Fix-it list, Pick up, Coming up, Recent, Visitors                                     | Greeting, quick actions, cards above; Fix-it list and Pick up become Needs you |
| Home: Your pages                                                                                                                             | Menu, Pages table, palette                                                     |
| Help for this page, field "How to" chips, guide pages, printing                                                                              | Unchanged                                                                      |
| Tours (first-run, home, quick-update), welcome, What's new                                                                                   | Same ids and anchors; words updated; one new What's new entry                  |
| Before you publish, the after-Publish note, the status line                                                                                  | Kept; the status line takes the paper ground                                   |
| Document actions: Publish, Check this page, Undo, Redo, Save a section as preset, Copy share link, Share a preview, Move to Trash, Duplicate | Kept in the footer menu; Publish is also in the top bar                        |
| Redirect filed when a web address changes (`withSlugRedirect`)                                                                               | Kept; the top bar presses the same wrapped action                              |
| Ctrl+Z and Ctrl+Shift+Z outside a text box (`undoRedoShortcuts`)                                                                             | Kept, and listed in the shortcuts sheet                                        |
| Badges: Featured, Needs a photo, Add SEO                                                                                                     | Kept                                                                           |
| Live preview: navigator, click to edit, layout handles, share links                                                                          | Kept, with the outline beside them                                             |
| Unsplash tab, token sign-in, phone app, deep links (`/studio/media`)                                                                         | Unchanged                                                                      |
| Staff view: ids in `kitConfig.staff`, `staffTools`, no hidden panes                                                                          | The same rule; the menu, palette and New read it                               |

## Left out, and why

- **This Sunday, Rota, Requests, Calendar, Church accounts**: a church's jobs.
- **Inbox and Contacts**: the contact form emails Staci and bookings are in Calendly. An inbox would need a new database.
- **Auburn's setup checklist**: the site is launched. The Checkup covers what is missing.
- **The live thumbnail of the home page**: see Home, item 7.
- **Room stories**: retired.
- **Earlier versions**: still off until its tokens exist (`kit.config.ts`).

## Questions for Nathan (none of them block the work)

1. "All pictures" (the Media tool). Answered 2026-12-19: Staci has it (`staffTools` in `kit.config.ts`). It can delete
   originals, so the Site Guide's "Add or change a picture" says to check where a photo is used first.
2. The Report is administrator-only until Staci has been shown it. Unchanged here.

## Checks before it ships

In the kit harness at 320, 375, 1280 and 1440, light and dark: no sideways scroll, keyboard reaches everything, reduced
motion respected, the photo wall full, with one photo and empty. Run the table and editor checks against every type
above. The public pages must not change: `npm run parity`, and the built page HTML compared with `main`.
