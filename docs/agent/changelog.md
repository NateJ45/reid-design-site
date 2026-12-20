# Change history

> Running change log, moved out of CLAUDE.md so it does not load on every task.

## 2026-12-20: Large drawings in the Studio (starter PORTS.md card 249)

- One large pencil drawing of Reid Design's own (paint chips, a sample tag, tape; art by the studio, files in `public/studio-art/large/`) at the top of Home, an empty list or table, the welcome window and Quick update's finished screen. `largeArt: largeArtFrom('/studio-art/large')` in `studioInterface.config.ts`; how it works: "Large drawings" in `docs/agent/studio-interface.md`. Never in a menu, row, button or beside an error.
- The `edit` drawing (a framed room) is shipped but unused: the portfolio is a photo gallery field on the Portfolio page, not a list, and the room story type is retired, so no empty list stands for it. Name a type in `lists` if one is ever added.
- PORTABLE files copied from the starter with `tools/studio-interface/copy.mjs`.

## 2026-12-19: Fewer false warnings in the Checkup (starter PORTS.md card 248)

- The Checkup and "Before you publish" treated a type the Checkup skips (`checkup.ignoreTypes`) as not there, so a link to one read as broken, and "redirect not in use" could never show. Both now look links up among everything published.

## 2026-12-19: The Studio keeps your place, one bad entry cannot stop the site, and nothing publishes by itself (starter cards 244 to 247)

- **Card 244:** a menu link goes back to where you last were in that tool, screens fade instead of jumping, there is one title and one Publish, a card after Publish (Saved, Building, Live), and small pictures of pages in the tables and the command palette. The pictures are a same-origin frame; `public/_headers` already sends `frame-ancestors 'self'` and no `X-Frame-Options`. Switch: `pictures: false` in `studioInterface.config.ts`.
- **Card 245:** `addressRule()` on the page, room story and service address fields; the Redirect form and the build share `src/lib/web-address.ts`; the build names and leaves out a redirect it cannot ship; `check-deploy-files.mjs` is the last build step; `npm run test:awkward` builds from odd content and runs in CI. `src/lib/redirect-spaces.ts`, its test and `schemaTypes/_slugRule.ts` are gone: these replace them. The Checkup names what the build left out.
- **Card 246:** `pageTitle()` and `firstText()` (`src/lib/page-title.ts`) in `BaseLayout.astro` and the page templates, so an entry with no title gives the site's name instead of stopping the build. Every guide says "the three dots at the bottom right", never "beside Publish". The two real pictures of the old Studio (`publish-button`, `publish-menu` in `guides/shots.ts`) still show the old layout; they need retaking. `phoneGuides()` now takes this site's section name, so the widened guide type and the `.map()` that renamed the sections are gone.
- **Card 247:** "Publish automatically at" is gone: the field on room stories, `_publishAt.ts`, `scripts/publish-due.mjs`, `publish-due.yml`, the guide wording and the Home and status-pill parts. The `publishing` fieldset stays on `project` (the date lives in it). Studio links to the website use the browser's own address, then `site.url`, never the workers.dev address (`src/sanity/urls.ts`, `studio-site-url.test.ts`).

## 2026-12-19: The Site Guide is a wiki, and every page is rewritten (starter cards 242 and 243)

- The Site Guide has the family's wiki layout: contents beside the page, search through every word, fold-outs, tables and links between pages. Shared and PORTABLE: `src/sanity/kit/guide/`, `src/lib/guide-wiki.ts`, `src/lib/studio-words.ts`. How to write a page: `docs/agent/studio-guides.md`.
- `src/sanity/guides/content.ts` is rewritten for the new Studio in eight sections. All 39 old addresses (slugs) still work. New pages: `find-your-way`, `live-preview`, `photo-library`, `lists`, `hours-and-address`, `take-it-down`, `something-wrong`.
- `src/lib/guide-wording.test.ts` fails when a guide names a button or screen the Studio does not have. Names from other places go in `src/sanity/guides/outside.ts`.
- A glossary: words with dots under them show a meaning on hover, focus or tap. This site's own 16 are in `src/sanity/guides/glossary.ts`.
- The old Studio's pictures are gone. All six in use are retaken in the new one.
- A redirect with a space in its address is skipped and named in the build log (`src/lib/redirect-spaces.ts`): one would make Cloudflare refuse the whole deploy. Services have the pages' rule for web addresses: small letters, numbers and dashes (`src/sanity/schemaTypes/_slugRule.ts`).
- The "Add portfolio photos" tour is gone: nothing in the Studio started it. The guide of that name and the Home job stay.
- The last clip files are gone: `src/sanity/guides/videos.ts`, `tools/tutorial-videos/`.
- Live preview's page menu can put a page Staci built in or out of the top menu (`preview.menu: 'switch'`).

## 2026-12-19: The guide clips are gone

- The seven "Watch how it is done" clips in the Site Guide showed the old Studio. Removed: the files in `public/guide-videos/`, their scripts and `studio-video-scripts.md`, the guides' clip links, and the What's new line about them. `src/sanity/guides/videos.ts` is empty, so the row hides itself; the shared clip code is the starter's to remove.

## 2026-12-19: Staci has the Media library

- `'media'` is in `staffTools` (`src/sanity/kit.config.ts`), so the staff view shows it in the menu and in search. The Report stays with administrators; `src/lib/reid-staff-tools.test.ts` pins the list. No Sanity role or permission changed.
- The Site Guide's "Add or change a picture" says where it is, and that deleting a photo there is for good.

## 2026-12-19: Footer tagline in the Live preview

- The footer split its tagline on spaces while the preview's hidden edit data was still attached. `\s` matches U+FEFF, one of the characters that data is made of, so it was shredded: the console logged "Failed to decode stega" and the italic words were lost in the preview (older than the new Studio: 2026-09-30). `src/lib/tagline.ts` splits the clean words and puts the data back whole. The live site is unchanged.

## 2026-12-19: The Studio's new interface (starter card 241)

- The Studio has the family's new frame: one grouped menu, a light top bar with search and New, a Home led by the Portfolio's photos, searchable tables, and an editor with settings beside the words. The public pages did not change.
- This site's choices: `src/sanity/studioInterface.config.ts` and `src/sanity/interface-reid/` (menu head, photo wall, What clients see, Coming up, Start a page). Shared and PORTABLE: `src/sanity/interface/`, the `studio-*` files in `src/lib/`, `tools/studio-bench/`.
- Sanity's Tasks are off. Comments stay on, because OPERATIONS.md tells Staci to use them.
- Follow-up the same day: the starter's next round of shared fixes (names stay readable beside the Live preview, the phone menu button has a name), and on small laptops the search box gives way instead of sliding under "Drafts" (`reid.css`).
- "Add a section" offers the blocks it always did on every page: `src/lib/reid-section-lists.test.ts` pins that, and that the Site Guide uses the names the window shows.
- Second shared update (starter #354): Copy and Paste of sections are back, a full saved section (12) stops offering more, and field labels and help text use the Studio's own type and inks.
- Site Guide, tours and What's new reworded for the menu. Design, and what differs from it: `docs/agent/studio-design.md`.

## 2026-12-06: Conversion pass (Contact, Home prices, About reviews)

- `ContactForm.tsx`: required fields cut from seven to five; the project type is priced radio rows (`prices` prop from `contact.astro`, matched by name); phone, rooms, style, budget, timeline and source sit in an optional `<details>` drawer. Budget and timeline are no longer required and send "Not given" when blank. The `?type=` preselect, draft autosave, honeypot and GA4 events are unchanged.
- `contact.astro`: the form comes before Staci's card in the markup and on phones; `schedulingLink` reaches the thank-you state.
- `home/PaintChips.astro`: more than four services = three chips plus an "Also available" list.
- `about/KindWords.astro`: first six quotes, the rest behind "Read all N reviews"; the quote is now `about/KindWordsItem.astro`.
- DESIGN.md "The conversion pass (2026-12-06)" has the why and the pages audited and left alone.

## 2026-11-08: Sticky chip above the footer (starter card 224)

- `StickyCTAChip.tsx` now renders into `<body>` through a React portal. `<main>` and the footer both carry a `view-transition-name`, so each is a stacking context, and at the foot of /services/ and project pages the footer painted over the chip even though it reported itself visible (WCAG 2.4.11). It also stays showing while one of its links has keyboard focus.
- `tests/sticky-chip.spec.ts` hit-tests the chip at the foot of /services/ and checks it stays while focused; it fails on the old component.

## 2026-11-06: Visitor actions in GA4 and the Report (starter cards 217 and 218)

- The shared event layer (`SiteEvents.astro`, `track.ts`, `event-kinds.ts`) is in `BaseLayout.astro`, with this site's map in `src/config/events.ts`. New events only; the site sent no custom events before: `generate_lead` (contact form, after Web3Forms confirms), `form_view` (marker on the form's first question), `booking_click` (Calendly button and link), `social_click`, `site_search` / `search_no_results` (search page, through a document event), `page_not_found`, plus the built-in `contact_click`, `directions_click`, `js_error`. `outbound_click` and `download_click` are off (Enhanced Measurement is on).
- The Studio Report (`features.report: true`, `/studio/#/report`, administrators only: in `toolOrder`, not `staffTools`), configured in `src/config/board.ts`. Needs the events in studio-status `src/site-series-config.ts` under `reid`.
- The privacy page's "How traffic is measured" section now names the kinds of action counted, derived from the map.
- "Site stats" is kept: Home's Visitors card is not set up yet. Detail: `docs/agent/analytics.md`.

## 2026-11-05: Portfolio design pass (starter card 216)

- The viewer's photo grows out of the gallery and shrinks back (`Lightbox.astro`, PORTABLE, card 216). Web Animations on purpose: a view transition over the modal crashed WebKit.
- `PhotoWall.astro` splits into runs with larger feature photos, `PhotoTile.astro` is new, and `/portfolio/` ends on a paint-chip closing card with the consultation price, read from the `service` document through `getChromeFacts`.
- Local builds without `SANITY_API_READ_TOKEN` show no price on that card, as the service documents need the token. Production has it.

## 2026-11-05: Portfolio captions show

- Nathan's call after Staci typed captions and could not see them. The words on a photo (`portfolioPage.gallery[].alt`, same field, no data change) now show under it and in the viewer. The Studio label is `Caption (optional)`, and a photo with none shows none.
- `PhotoWall.astro`: the shape moved from the figure to the link so the caption sits below the photo, and phones get one photo per row. Quick update's Post a photo has no separate caption box, so its required description shows as the caption too.

## 2026-11-04: Every link shares a picture, and a straight nav underline

- `scripts/finish-share-cards.mjs` runs in `postbuild`: recompresses the share cards losslessly (they were 400 to 700 KB, some previews drop a picture over about 600 KB), adds share tags to `/studio/` (its page is PORTABLE, so the built copy gets them here), and warns about any page without a share picture.
- `scripts/finish-share-cards.mjs` is now the starter's PORTABLE copy (PORTS.md card 215). The `/studio/` share tags moved into the PORTABLE Studio page itself, so the step that injected them here is gone.
- The nav link underline is a straight line, drawn from the left as before. It was a curved pen stroke.

## 2026-11-04: The Portfolio is a gallery

- Staci's call: photos, no commentary. `/portfolio/` is one heading and `portfolioPage.gallery` through `portfolio/PhotoWall.astro` (true shape, nothing cropped, the site's photo viewer, no layout script). The switch went back on after the code landed.
- Studio: `Portfolio photos` is first in Content, Home's first button is `Add portfolio photos`, and `PortfolioPhotosInput.tsx` adds a `Choose photos` button that takes many at once on a phone or a computer. Sanity's own array input only batches by drag and drop, which a phone cannot do. Descriptions are optional and exempt from the Checkup; the page words its own for a screen reader.
- Retired, not deleted: room stories (out of the menu, the + menu, tables, Quick update, tours and Home's lists), Home's Featured Work (the stored layout row draws nothing), the Portfolio's hero and Before & After fields (hidden, read-only). `docs/PENDING.md` lists the dormant code.
- Quick update's Post a photo now posts to the Portfolio, with no caption box. The footer's Portfolio fact counts photos.
- Site Guide: two new Portfolio guides, three room story guides gone, a new tour, What's new, four new screenshots, two new clips, and the five phone clips re-recorded because their opening shot showed the old tile list. Handbook guide 5 rewritten in the dataset and in `seed-studio-playbook.mjs`.

## 2026-10-30: CI reads Node from `.nvmrc` (starter card 209)

- A repo-root `.nvmrc` pins 22.23.4, every `actions/setup-node` step reads it with `node-version-file: .nvmrc` instead of `node-version: 22` (which took whatever 22.x the runner image had cached; Astro 7.4.4 refuses anything below 22.23.4), and `engines.node` rises to match.
- `docs/agent/studio-kit.md` resynced with the starter (card 210's Inbox section), so `sync-check` reads SAME.

## 2026-10-28: The photo hero's script accent, and the business facts confirmed

- Starter card 203: `PhotoHero.astro`, `photo-hero.css`, `photo-hero.test.ts` and `tests/photo-hero.spec.ts` synced; `heading-accent.ts` (and its test) installed, which PhotoHero now imports. `Hero.astro` passes `scriptAccent` as `accent`; `reid.css` sets the `--ph-accent-*` tokens to Waterfall at 1.24em, white. The Services and E-Design Opening style help no longer says the accent is dropped. The photo hero wall's home variant sets `scriptAccent: 'promise'`.
- Data (write protocol, `scripts/patch-business-facts-confirmed.mjs`): `siteSettings.phoneConfirmed` and `businessInfo.addressConfirmed` true, `businessInfo.hoursNote` "By appointment". No street, ZIP or weekly hours: the studio is by appointment.
- `ContactCardBlock.astro`: the hours note shows on its own when there are no weekly hours.

## 2026-10-28: Refoundation phase E, cleanup

- Deleted what nothing imported: `HeroBackground.astro` (and the hero slideshow CSS only it used), `sections/HomeServices`, `HomeTestimonials`, `MeetStaci`, `ProcessPreview`, `ui/accordion.tsx`, the `.step-connector` CSS and its BaseLayout observer, plus three unused locals (`hasImage` in `section-fields.ts`, `contactButton` and the `brandIcon` import in `templates.ts`). No inline cadence was left in `SectionRenderer.astro`.
- PORTABLE markers on the four starter files Reid already carried byte for byte apart from the header line: `phone.ts`, `portable-text-headings.ts`, `slugify.ts`, `utils.ts`. `sync-check` against starter `main`: 244 same, 0 drift.
- Parity: a build of `main` against the new baselines differs only in the BaseLayout module script (the observer that went); `scripts/.parity` recaptured from this build (20 routes, the styleguide walls included, was 13 and stale).
- `audit:data`: the `eDesignPage.finalCta.internalPage` orphan stays a PENDING item; `trashedItem` documents are the Studio's own trash.
- Docs: CLAUDE.md rules 15 (no colour field, `look` the one exception) and 16 (layout variants), the refoundation in five lines; page-architecture "Phases D and E"; DESIGN.md "Blocks" names the cadence file, looks, the builder kit and the opt-in photo hero.

## 2026-10-28: Refoundation phase D, PR 3: photo hero on Services and E-Design, facts held until ticked

- Starter card 189, opt-in: `heroStyle` (Opening style: Standard or Photo behind the words) on `servicesPage` and `eDesignPage`, fetched by their queries and passed to `Hero.astro` from `ServicesMarkers.astro`, `e-design.astro` and the preview route. Unset on both live pages, so nothing moved (full-page screenshots of every route at 375 and 1280: 0 pixels; parity: Services differs only by a CSS chunk name, same CSS). Wall `/styleguide/photo-hero/services/` renders the real Services hero marker in the photo style. The accent word is not drawn in the photo style (PhotoHero has none); the field help says so.
- Card 196 riders: the footer's Visit and Hours rows, the contact details block's address and the LocalBusiness street, ZIP and hours now resolve strictly (an explicit tick), and `addressConfirmed` and each hours row's `confirmed` start unticked. Phone and email keep the old rule (they are live). Business info is empty today, so nothing changed live.

## 2026-10-28: Refoundation phase D, PR 2: the one scale and the shape contract

- Starter card 188, partial: "The one scale" in `globals.css` names Reid's existing values (text, leading, figures, square corners, card and frame spacing, shadows, the tag button, the focus ring); `.r-btn`, `.r-h3`, `.r-lede`, `.r-frame__cap`, the heading base rule, `.card-lift:hover` and the gallery's gaps read them. Full-page screenshots of all 19 built routes at 375 and 1280, before and after: 0 pixels differ outside `/styleguide/sections/` (the wide photo's new frame). Parity 18/19, the same one page.
- `shapes.css` (PORTABLE) imported by `builder-blocks.css`: `.shape-step` on card photos (cards with photos, hub, timeline), `.shape-gable` on the wide photo drawn as Reid's framed print. Not taken: `hero: board`, the font-fallback scripts (Reid's hand-set fallbacks already name Liberation Serif / Tinos and Liberation Sans / Arimo).

## 2026-10-28: Refoundation phase D, PR 1: photo viewer on the gallery, empty buttons, whole-word accent

- Starter card 124: the gallery block (`GalleryGrid.astro`) wraps every photo in `LightboxLink` with `data-lightbox-group` on the grid and `<Lightbox />` once, so a photo opens the starter viewer and steps through that gallery only. `lightbox.css` is linked once per page by GalleryGrid or PhotoBlock (`firstOnPage` key `lightbox`), no longer by BuilderBlock for every block. Room stories keep YARL (`ProjectGallery.tsx`). The PORTABLE `tests/lightbox.spec.ts` runs on `/styleguide/looks/`, which gained a Standard and a Feature gallery and a hidden h1. On the ink band a caption tag keeps its ink text (`.r-inkband .r-tag` in `reid.css`; axe caught cream on paper).
- Starter card 178: `ctaBlock` requires its words and link type only once any part of the button is filled in, and `openInNewTab` has no initial value, so a new block with an optional button (the steps rail's closing button) no longer blocks Publish. `CtaLink` draws nothing for an empty button object (`isEmptyCta` in `src/lib/cta.ts`); an empty hero or CTA band button no longer holds the page's filled button. Live data had no empty button objects.
- Starter card 200: `splitScriptAccent` matches whole words only (letters and digits on either side end a match), still case-sensitive for the in-canvas picker. Help text on every accent field says so. No live heading changed (10 accent pairs scanned).
- Parity: every live page PASS; `styleguide/looks` and `styleguide/sections` differ by the gallery viewer only.

## 2026-10-28: Refoundation phase C, one loop for the marker pages

- `MarkerPage.astro` replaces the five per-page renderers (Home, About, Services, Process, E-Design). Each page keeps its marker components in a marker map, `src/components/<Page>Markers.astro`, and its default order, retired values (`featuredJournal`, `press`) and auto-placed markers (`roomStory`, `instagram`, `kindWords`) in `MARKER_PAGES` (`src/lib/marker-pages.ts`); `marker-pages.test.ts` holds those to the schemas and the maps.
- The layout handle has one home, `src/components/preview/LayoutHandle.astro`, used by SectionRenderer and MarkerPage, so a library block between markers now gets the handle in Presentation (the old known gap). `section-fields.test.ts` and `section-coach.test.ts` now pin MarkerPage and LayoutHandle instead of the old files, keeping the same promises (preview only, one handle per section, no `editDoc` passed down, coach only in preview).
- Render-neutral: parity 19/19 against a build of `main`, and every marker page's effective CSS identical. Astro orders stylesheets by the import graph (importers in path order), so the marker maps sit in `src/components/` with the old renderers' import order and import SectionRenderer themselves; a `markers/` subfolder reordered the `<link>` tags on all five pages.
- Site Guide: a new guide, "Choose a section and its look" (every block by its insert-menu group, and Standard, Quiet and Feature); the main-page and template guides name the phase B blocks, templates and saved sections; Help for this page offers it on the page types. What's new has a 2026-10-28 entry. Quick update unchanged (no phase B block is a phone job); thumbnails unchanged (no block changed).

## 2026-10-28: Refoundation phase B, looks and the builder kit in Reid's look

- Looks (starter card 124, a Reid fit): Standard, Quiet (linen, the rhythm restarts on paper) and Feature (the ink band, `.r-inkband` re-pointing the page tokens) on rich text, image and text, gallery and video; the quote offers Standard and Quiet. Resolved in `sectionCadence.ts` with the neighbours in view; pairs measured in `surfaces.ts`; `look` and `urgency` in `NON_STEGA_FIELDS`; rule 9 and the look gate added to `section-fields.test.ts`.
- Twelve builder-kit blocks (cards 173 and 193): text in columns, button row, wide photo (photo viewer, card 124 files), fold-outs, tabs, dated notice, timeline, letter, cards with photos, contact details (confirmed facts only; Call hidden until the phone is ticked as confirmed), steps on a path, hub. Reid tokens only; the stylesheet is linked by `BuilderBlock.astro` once per page that renders a block. Insert groups Rooms and photos, Notes and notices, Fold-outs and tabs, Contact and booking. Coach notes, fixtures and thumbnails for each.
- Templates Project spotlight and Questions page; patterns as code (`src/sanity/sectionPatterns.ts`: seasonal booking notice, What a consultation includes, A note from Staci) seeded as DRAFT `pattern-*` saved sections. `authoring.test.ts` now checks patterns and the house rules and service scope on every template and pattern.
- Live pages unchanged (no published library blocks): parity identical on every live page; the sections wall changes on purpose.

## 2026-10-27: Presentation fixes, the layout card, Move and drag

Three canvas bugs from the signed-in check after phase A2. None came from phases A or A2 (the overlay and the section wrappers were not touched there).

- **The layout card never opened on a NEW section.** The overlay asks the Studio once which block type each keyed item is, and caches the question. A section just added shows in the frame before the Studio can read it (the frame renders the posted draft, card 184), so the answer is empty, its handle resolves to no field, and the card (and instant typing) never mount until the frame reloads. `overlay/useUnionTypeRetry.ts` (pure half in `src/lib/preview-union-retry.ts`, node test) adds a hidden throwaway keyed target 1.5s and 4.5s after a new one appears, which makes the library ask again.
- **The Move submenu drew 8px wide.** Upstream (@sanity/visual-editing 6.1.3 with @sanity/ui 4.4.9): the submenu popover sits inside the scrolling parent menu and its size step writes `max-width: 0px`. Auburn shows the same. `overlay/submenuWidthFix.ts` lifts the cap with one preview-only rule.
- **A canvas drag did nothing on Home and About.** A marker row that renders nothing (the retired `featuredJournal` and `press`, an empty stats row) is a zero-height box starting where the next section starts, so the overlay decided the sections run side by side and only tracked left and right. Every section wrapper now carries `data-sanity-drag-flow="vertical"` (`SECTION_DRAG_FLOW` in `preview-edit-attr.ts`). Preview only; the live pages are unchanged.

## 2026-10-27: Refoundation phase A2, named anchors and the accent budget on

- `SectionRenderer` defaults to `anchors="named"` and `budget` on (library rows only; a repeat of the header button draws the quiet link; marker rows never demoted). The five marker renderers pass `context` so a library block between markers is classified with the whole layout (`sectionCadence.ts` knows marker rows).
- New wall `/styleguide/page-builder/` and `tests/page-builder-wall.spec.ts`; the sections wall keeps numbered ids.
- Live pages unchanged (no published library blocks): every built route normalized-identical except the styleguide walls, which change on purpose.

## 2026-10-27: Refoundation phase A, the starter's renderer layer (no visible change)

- `SectionRenderer.astro` draws from `classifySections()` in `src/lib/sectionCadence.ts` (a Reid fit: linen and paper, the ink quote, spacer grounds, no dividers), pinned by `sectionCadence.test.ts`.
- Named anchors (`section-anchors.ts`) and the accent budget (`cta-budget.ts`) arrive byte-identical from the starter behind `anchors` (default `'numbered'`) and `budget` (default off); `Hero` and `FinalCta` take `primaryVariant` (default `'primary'`).
- Layout variants: `site-layout.ts` (+ test), `brand/brand.config.json` `layout` at defaults, `brand/brand.config.schema.json` (the layout block only), `src/data/layout.ts`, `layoutAttrs` on `<html>` (emits nothing).
- `src/lib/pageBuilder.types.ts` is Reid's real block union. Closed the PENDING "Seed the seasonal saved sections" item (seeded 2026-10-19).
- Proof: every built page normalized-identical to an origin/main build (parity 17/17 including the styleguide walls).

## 2026-10-27: The Auburn port run, fitted to Reid (starter cards 186 to 198)

What came over, in Reid's own grammar, all empty or opt-in so the live pages are unchanged until an editor fills a field:

- **186:** the new `scripts/sync-check.mjs` (finds the starter from an ancestor folder; refuses a silent self-check).
- **187 (part):** `CopyEmailButton.astro` replaces the React island (with Reid's `note` variant for the contact aside), so React and the Sonner Toaster no longer load on every page; `Header.astro` reads `publicPath()` so the active link works in the preview; `page-path.ts` and `published-links.ts` came with it.
- **189:** "Photo behind the words" is an extra hero style on the `heroSection` block (`heroStyle`, a glance card, an optional silent clip). The framed 4:5 crop stays the default (the 2026-09-30 art direction). Wall: `/styleguide/photo-hero/home/` and `/page/`.
- **191 (part):** Site settings > Menus gains Where next rows (above the footer) and a Phone action bar (its line falls back to Business info > availability, e.g. "Accepting new clients"); the bar hides `StickyCTAChip` while it shows. Wall: `/styleguide/wayfinding/`.
- **196 (lean) and 198 (bar line):** Business info gains street, ZIP, opening hours, an hours note ("By appointment") and dated hours changes, with confirmed flags; the footer and the LocalBusiness JSON-LD use them only when set and confirmed. `site.timeZone` is `America/Indiana/Indianapolis`.
- **197 (part):** `tests/page-weight.spec.ts` with Reid's budgets in `tests/page-weight.config.json`, and `scripts/lib/svg-path-compact.mjs`.
- **194 (PORTABLE copies only):** `studio-messages.ts`, `MessagesTool.tsx`, `studio-icons.ts`.

Not taken, and why: 188's scale, shapes and board (Reid's DESIGN.md tokens already do this job, and its Zodiak fallbacks are already metric-matched; no layout slot), 190 (Contact is bespoke with the room and style picker; no journal), 192 (Reid has its own motion grammar), 193 (no builder-blocks kit; Process steps and the services list already cover the "how it works" and services hub), 194's form builder (no D1 or email backbone; Web3Forms), 195 (live site, client notes stay off), 197's video and documents blocks (no channel; no price sheet to publish).

## 2026-10-26: Preview: instant structure, the Studio's own draft, typing on the page (starter cards 183 to 185)

Card 183: section moves, removals, copies and picture swaps show at once (`preview-structure.ts`, `overlay/instantStructure.ts`). Card 184: a structural edit renders from the Studio's own copy of the draft, POSTed by the soft refresh, instead of waiting for the autosave and the query index; same one request per render. This site's route reads each page through its own loader in `src/lib/queries.ts`, so `withPostedDraft` (`src/lib/cms-preview.ts`) wraps the loader's client and answers only the page document's `<filter>[0]{...}` read from the posted draft, falling back to the stored draft when it is not this page's. Card 185: text fields can be typed straight onto the page (`overlay/InlineText.tsx`). It needed the starter's PORTABLE `inline-rich.ts` and `inline-rich-write.ts` (+ test), copied byte-identical although this site has no rich twins. New node:test files run under `test:kit`; the vitest copies of `preview-live-draft.test.ts` and `preview-morph.test.ts` took the starter's new cases.

## 2026-10-26: Playwright installs time out instead of hanging (starter card 70)

Three docs-only PRs across the family sat 40 to 60 minutes in "Install Playwright system libraries" on 2026-10-26: the runner's Azure Ubuntu mirror fed a normal 30-second `install-deps` at 29 kB/s, and the workflows had no timeout, so a stuck apt could hold a required check for GitHub's 6-hour default. Each install attempt now runs under `timeout` (180s for `install-deps`, 360s for a full browser download), so a crawling first try is killed and the retry resumes the partial download; the step has `timeout-minutes` (8 and 15) and the Playwright job 30.

## 2026-10-26: American spelling everywhere (starter cards 163 and 164)

Nathan's call: every family site is American English. Starter cards 163 and 164 copied byte-identical (164 moves the shared Studio and site text to American spelling, including "check" for a checkbox and "Website inquiry" as the contact email subject, and makes `build-csp.mjs` fail when the CSP line passes 2,000 characters). This site's own strings had the same pass: text only, no field name, option value, key, slug or CSS class renamed. The live Sanity content was checked the same day and fixed where needed.

## 2026-10-20: Quick update tiles keep their colour edge flush (starter card 150)

A css fix in the kit; no config.

## 2026-10-20: Notice callouts in the harness (starter card 149)

Card 149 touches the writing helper and the private-page password, which this site does not have; the harness page needs the helper's suggestion card, so `src/sanity/ai/` and `src/lib/studio-ai.ts` came across too (not switched on; their test reads a style guide this repo does not have, so it stays out).

## 2026-10-20: Quick update uses a wide pane (starter card 148)

A tile grid, and a How this goes rail beside an open form from 860px; phones unchanged. No config.

## 2026-10-20: The Checkup uses the whole pane (starter card 147)

A count strip and the levels as columns. No config.

## 2026-10-20: Post a photo onto a room story (starter cards 143 and 144)

Quick update's Post a photo tile now adds one photo, with alt text, to a room story that already exists. It lands on the story's draft and never publishes. Config is `postPhoto` in `src/sanity/kit.config.ts`; the Site Guide and What's new mention it.

## 2026-10-20: Reid's Studio keeps its own character (studio.look)

The paint-chip pin marker, square stones, tape-measure strip and ruled-note texture were already Reid's. This adds the missing devices: a dashed connector (tape-measure ticks) joining numbered steps, the script lettering (Waterfall) for banner titles, and `lay` motion (steps set down one by one, like chips laid on a board). `npm run check:look` prints the quiet line. Checked at 1280, 375 and 320 wide with no sideways scroll on Home, Site Guide and Quick update.

## 2026-10-20: Home as a full-width dashboard (starter card 145)

Home uses the wide pane: a main column and a sticky status rail (Is it live, Checkup, This week, Ask). No config.

## 2026-10-20: An empty Trash has a page of its own (starter card 146)

`structure.ts` uses the kit's `trashListItem` (same id 'trash'), so an empty Trash shows greyed art and warmer words.

## 2026-10-19: Starter cards 139 to 143 synced

`npm run check:look` (card 139), toasts in the site voice (card 140) and `postPhoto.stories` (card 143, photos onto a room story's own list; not switched on here yet) come from the starter, with the drawn Yes/No switch (card 141) and the How-to chip on date fields (card 142). Sync-check is all SAME.

## 2026-10-19: Visitors card reads GA4 (starter card 136)

Visitors card now reads GA4 and Search Console through studio-status (card 136).

## 2026-10-18: The authoring kit and press (starter card 109)

Page templates for the pages a one-person studio keeps adding (Service, Town, Seasonal styling offer, What happens at a consultation, Simple, Blank), saved sections and synced sections, seven seasonal saved sections to seed, gentle page-builder warnings, a picture grid in "+ Add item" shot from a new /styleguide/sections/ wall, and a Press list with a Press mentions block. Detail: docs/agent/sanity.md, "The authoring kit".

## 2026-10-18: The Studio kit, dressed as Reid Design (starter cards 106 to 120)

The Studio became the family's shared kit: Home first (quick actions for a room story, a price, a review and the Google rating; a weekly list; Fix-it list; Coming up; Visitors), the Site Guide (the old seeded how-tos rewritten in today's words, 30 guides), Checkup with three Reid rules (no room story yet, a stale Google rating, ended announcements), Quick update for a review or a notice from the phone, Trash instead of the Archive action (same records), the status line, Help for this page, Share a preview (signed links, 1 to 14 days), table views, the walnut look with Zodiak and General Sans, paint-chip icons and a paint-chip Home banner, and its own /studio/ page. Room stories can publish themselves (publishAt + publish-due.yml). Site stats stays until Visitors is switched on. Detail: docs/agent/studio-kit.md, OPERATIONS.md.

## 2026-10-17: Sanity phase 2, the `@sanity/ui` 4 / `@sanity/icons` 5 set (starter card 103)

Branch `deps/sanity-phase2`. `sanity` and `@sanity/vision` 6.19.0, `@sanity/ui` 4.4.9, `@sanity/icons` 5.2.3, `styled-components` 6.6.0, `@sanity/client` 8.9.0, `@sanity/visual-editing` 6.1.3 (dependency and override), `@sanity/astro` 3.5.1, `sanity-plugin-utils` override 2.0.22, `@sanity/orderable-document-list` 2.0.28, `sanity-plugin-media` 6.3.5, `sanity-plugin-asset-source-unsplash` 7.0.29. The seven PORTABLE Studio files this site has were re-copied from the starter; `astro.config.mjs` gained `optimizeDeps.include: ['react/compiler-runtime']`. Studio files were migrated by codemod (icon subpath imports, `@sanity/ui/menu` and `/toast` subpaths) plus `space` to `gap`, `Grid columns` to `gridTemplateColumns`, and the dropped `Badge mode`. No site-visible change.

## 2026-10-19: /privacy lists the outside services (Studio rollout, visitor fixes)

`/privacy` now prints a second derived section after "How traffic is measured": "Other services on this site" (Web3Forms delivers the contact form, Calendly loads only after the button is pressed, the Instagram photos are copies kept on the site). Like the measurement section it is page code, not Studio copy, so it cannot drift from the Sanity body; the id `other-services-on-this-site` is reserved against a Sanity heading with the same words. Change it in the same commit as any change to `ContactForm.tsx`, `CalendlyInline.tsx` or `InstagramFeed.astro`. The same audit found nothing else to fix: contact details identical on all nine pages and in the JSON-LD, an on-brand share card per route, no em-dashes or leftover words in page code, headings and alt text in order.

## 2026-10-15: GA4 skips automated browsers (starter card 96)

`GoogleAnalytics.astro` is re-synced from the starter (rule 4): the tag does nothing when `navigator.webdriver` is true or the user agent matches `HeadlessChrome|Lighthouse|PTST|GTmetrix|Speed Insights`. Our own Playwright and Lighthouse runs against production were being counted as visitors (194 in one day on another site). Real browsers are unaffected. Starter PORTS card 96.

## 2026-10-13: /privacy names Cloudflare's edge beacon; the 24 removed-type documents are exported, delete prepared

"How traffic is measured" on `/privacy` now renders the cookieless Cloudflare paragraph when the zone's Web Analytics automatic setup is on, not only when `PUBLIC_CF_ANALYTICS_TOKEN` is set, because Cloudflare's edge injects the beacon into every HTML page either way. That setting lives in the dashboard, so `src/pages/privacy.astro` carries it as `cfEdgeBeacon` (set it to `false` if automatic setup is switched off). The Google Analytics paragraph reads "also" after it. `seed-conversion-content.mjs` no longer seeds the old "There is no Google Analytics" sentence.

New `scripts/retire-removed-type-docs.mjs` lists, exports (`--export <file>`) and, under `--apply` plus `NCS_PRODUCTION_WRITE=yes`, deletes the 24 documents whose types left the schema on 2026-09-30, by a fixed id list. They were exported to `_backups/reid-design-site-2026-10-13/` at the Projects root with a full raw dataset backup, and the delete was dry-run only; it waits for Nathan (`docs/PENDING.md`).

## 2026-10-13: Every Sanity write script is dry by default, with a production second factor; data audit ported

Starter cards 86 and 95. About 30 scripts in `scripts/` built their own Sanity client and most wrote the moment they ran (`patch-site-phone.mjs` called `.commit()` on a bare run). New `scripts/lib/write-gate.mjs` wraps a client so that without `--apply` every write (patch and transaction commits, `create*`, `delete`, `mutate`, `assets.upload`) only prints, and with `--apply` on `production` it exits 2 unless `NCS_PRODUCTION_WRITE=yes` is in the real process environment. 30 scripts now wrap their client with `gateClient`, `scripts/lib/sanity-script.mjs`'s `client()` does too (four more scripts), and the two `sanity dataset import` scripts only import under `--apply` plus the variable. `write-gate.test.mjs` tests the guard against `https://example.invalid`; `npm run test:scripts` runs it with the synced `sanity-lib.test.mjs` and card 95's tests, and `test:unit` now chains it so CI covers them.

`npm run audit:data` (card 95's six PORTABLE files) found 8 array items without `_type` in `contactPage.postInquiryRoadmap` and `eDesignPage.howItWorks`; they were backfilled (backup, dry run, write, re-audit to 0), and `seed-conversion-content.mjs` now writes the `_type`. The orphan field and 24 documents of removed types it also found are in `docs/PENDING.md` for Nathan.

## 2026-10-13: One text/picture column split (starter card 91)

Every band that puts words beside a picture now sits on `.split` (`src/styles/globals.css`): words 7fr, picture 5fr, gutter `clamp(2rem, 5vw, 5rem)`, the ratio the page hero already used. Moved onto it: `Hero.astro`, `ProjectDetail` hero, `HomeStaci`, `AboutStory`, `ImageText` (flex 44% from md, now the split from lg; its `md:order-*` pair is now `lg:order-*`, test updated), `ServiceArea`, `ServiceAreaCue`, `ContactArea`, `CallBand`; `HomeHero` lays the same tracks out full-bleed (five tracks); the contact form band takes the tokens. `scripts/measure-columns.mjs` and `scripts/lib/column-alignment.mjs` copied from the starter (PORTABLE). At 1280 on `/`, `/about/`, `/contact/`: 7 misaligned before, 2 after (AboutPersonal, left alone on purpose, and the call band's heading capped at 14ch inside its track). Screenshots: `_vault/attachments/column-split-2026-10-13/reid/`.

## 2026-10-13: Studio CSP allows Cloudflare's edge-injected analytics beacon

`/studio/` logged a CSP violation for `static.cloudflareinsights.com/beacon.min.js` on every load. The beacon is not ours: Web Analytics automatic setup makes Cloudflare's edge inject it into every HTML response. The `/studio/*` policy in `public/_headers` now grants `https://static.cloudflareinsights.com` (script-src) and `https://cloudflareinsights.com` (connect-src), the same two the public policy already had.

## 2026-10-13: Weekly R2 backup copy takes a multipart path over 300 MiB

The Monday full export is about 557 MiB and `wrangler r2 object put` caps at 300 MiB, so the weekly off-site copy failed every time. `sanity-backup.yml` now checks the size: up to 300 MiB still goes through wrangler, anything bigger through `aws s3 cp` against R2's S3 endpoint with new secrets `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY`. Same bucket and `sanity/<repo>/` key prefix. Without the secrets it warns once and the backup still succeeds. Setup in `docs/agent/deployment.md`; open item in `docs/PENDING.md`.

## 2026-10-13: SanityImage srcset ladder starts at 160w

The srcset ladder in `SanityImage.astro` now comes from `src/lib/imageLadder.ts` (new, with `imageLadder.test.ts`) and runs `[160, 240, 320, 400, 600, 700, 800, 900, 1200, 1600, 2400]`. It started at 400w, so small slots downloaded 1.4 to 2x the bytes they painted. A slot that needs 400px or more picks the same candidate as before (asserted in the test). When `sizes` is passed and readable, steps below 75% of its smallest slot are dropped. `SanityImage.astro` is not `PORTABLE` (this site's copy has its own props), so this is a hand-applied three-line change from starter PORTS.md card 93. Live image bytes before and after are in the PR.

## 2026-10-13: Live-site audit, image weight on the home page and /portfolio/

The audit (mobile Lighthouse: home 85, /portfolio/ 90, LCP 3.4 to 3.8 s, "image delivery 171 KiB") traced the avoidable bytes to the header logos, not the photos: Lighthouse's phone settings fetched the 244w header logo (40 KB) AND the 244w cream hero logo (50 KB) for a 54px-wide slot. Changes: the header logo is now a width srcset (96/112/164/240w) with the real slot widths in `sizes` (`Header.astro`); the "Meet Staci" photo and the page-hero photo got accurate `sizes` (`HomeStaci.astro`, `Hero.astro`); the footer's link-mode booking line hit area went from 43 to 45 px measured (`Footer.astro`). Not changed: the home hero photo (its box is wider than the viewport on a phone, so `100vw` is right), the footer lockup mask (28 KB, a CSS mask has no srcset), the three render-blocking stylesheets (about 43 KB, no dead import to remove; inlining critical CSS was out of scope). The small-link item was already done: every `a.r-link` and the footer line have carried an invisible ::after hit area since 2026-10-03 (about 46 and 43 px effective before, measured by hit-testing); the audit measured the visible boxes. Revert: restore the `1x, 2x` density srcset.

## 2026-10-09: Contact form room tags keep their border around the notch

The `.cf-roomtag` border was an inset box-shadow, a rectangle, so the clip-path notch on the left edge cut it off and the diagonal edges had no border. The button now carries the border colour as its ground, clipped to the notched shape, and a `::after` paper fill sits 1px inside the same shape. Focus goes rectangular (clip-path would cut the outline). Only `src/components/contact/contact-form.css` changed.

## 2026-10-09: Trailing-slash links

Canonical tags and the sitemap use `/page/`, but every internal link was written `/page`, so Cloudflare answered each click and each Googlebot crawl with a 307 and Search Console reported "Page with redirect" and "Google chose different canonical". `astro.config.mjs` now sets `trailingSlash: 'always'`, every internal href ends in a slash, and `src/lib/href.ts` (`withTrailingSlash`) covers links built from Sanity data (nav, CTA buttons, Portable Text links, JSON-LD urls). SSR routes (`/preview`, `/api/*`) still work: Astro 301s a slashless request to the slashed form. Tests, `tests/routes.ts` and the Lighthouse URL lists were already slash-safe or were updated.

## 2026-10-04: Home hero re-balanced after the headline got shorter

With the shorter headline, `HomeHero.astro` still pinned the eyebrow to the top and the headline to the foot, leaving a large empty band between them. The copy column is now `justify-content: center` with one even gap, the eyebrow's `margin-bottom: auto` is gone, and the h1 `max-width` went from 13ch to 16ch so it can wrap as "Homes that / feel completely yours" on wider screens. Verified at 1527x921 in the browser.

## 2026-10-04: Home hero headline shortened, phone portrait given room back

Nathan: the phone hero's line breaks were off (a stray comma opening a line) and Staci's head sat too high against the top of the screen. Fixes: the Sanity `homePage.heroHeadline` lost its second clause (now "Homes that feel completely yours"; the accent phrase is unchanged), and the phone portrait in `HomeHero.astro` went from `min(40svh, 26rem)` to `min(50svh, 32rem)` with `object-position: 50% 8%` so more room sits above her head. The shorter headline pays for the taller photo, so the primary button should still land near the fold. Revert: restore the old height in the `max-width: 1023px` block and re-enter the longer headline in Studio.

## 2026-10-03: Impeccable audit fixes (hero fold, script accent, touch targets, portfolio empty state)

An Impeccable design audit of the live site (verdict "minor polish") found four code-fixable issues; fixed in one PR. Measured with a scripted Playwright pass (own headless Chromium, 390x844 and 1440x900, plus 1024 and 1280) before and after, and axe-core 4.x (wcag2a/aa, 2.1 AA, 2.2 AA, best-practice) on `/`, `/services`, `/portfolio`, `/contact`: 0 violations before and after.

Decisions and judgement calls (each is small and easy to revert):

- **Phone hero fold (P2).** The portrait was `min(62svh, 38rem)` tall, so at 390x844 the headline started at y=653 and was cut off, both buttons below the fold. Now `min(40svh, 26rem)`, and on phones the order is eyebrow, headline, buttons, subhead, then the rating card (via `display: contents` on `.home-hero__top`). Result: headline 387 to 642, primary button 666 to 712, both inside 844. Desktop (>=1024px) layout untouched. Revert: restore the old `height`/`min-height` in the `max-width: 1023px` block of `HomeHero.astro` and delete the order rules.
- **Duplicate 5.0 Google badge (P2).** From 1200px the header shows the compact rating and the hero showed the paper card as well. KEPT the header's (it travels to every page), HID the hero card at >=1200px. Below 1200px the header hides its own, so the hero card stays. Revert: delete the `min-width: 1200px` block at the end of `HomeHero.astro`'s style.
- **Script accent collision (P2).** Waterfall accent was 1.38em with a bottom margin that cancelled all its padding, so the descenders of "completely" and "yours" ran into "planned" and "before". Now 1.24em with a -0.06em bottom margin (reid.css `.r-hand`). Costs about 55px of headline height at 1440. Applies to every `.r-hand` page-opening headline (Hero.astro pages too); checked on /portfolio, /services, /contact.
- **Home page preloads Zodiak-300 and Waterfall (needed by the hero fix).** Measured on a Linux runner (the Lighthouse CI box has Liberation fonts, no Georgia): the headline's Times-metric fallback wraps a line differently from the real Zodiak (`text-wrap: balance` is sensitive to tiny width differences), so when Zodiak landed the subhead and buttons jumped 59px: CI CLS 0.147 (median) against the 0.1 gate, baseline 0.049. Tuning `Zodiak Fallback TNR` size-adjust from 118% to 128% did not change the wrap, so the fix is to have the two headline faces ready at first paint: two `<link rel="preload">` in `HomeHero.astro` (home page only). On the same runner, throttled like Lighthouse, the shifts went from 3 (total 1.08, incl. an initial-paint artefact) to none (0). The old "no font preload" rule (BaseLayout.astro comment) came from a Cormorant-era measurement where it delayed the hero photo; CI LCP headroom on `/` was 3.55s against 4.5s, and LCP is re-checked in this PR's Lighthouse job. Revert by deleting the two links.
- **Waterfall fallback face (needed by the hero fix).** With the subhead and buttons now above the phone fold, the late arrival of Waterfall (far narrower than any serif italic) re-wrapped the headline and shifted them: Lighthouse CLS 0.161 on `/` (gate 0.1; baseline 0.044). `globals.css` gains `Waterfall Fallback` (Georgia Italic) and `Waterfall Fallback TNR` (Times-metric twins, for Linux), `size-adjust` 45.9% and 49.6% (measured width ratio 0.42), first in `--font-hand` after Waterfall. The fallback layout now matches the loaded layout (subhead top 599 both ways) and local CLS is 0.005. Re-measure if the hand face or its size changes. No font preload (CLAUDE.md/BaseLayout: measured to hurt LCP).
- **Touch targets (P2).** `.r-link` gets an invisible `::after` hit area (0.75rem above and below, no layout shift, underline and focus ring unchanged); footer index rows 0.55rem to 0.7rem padding; footer base links `min-height` 1.75rem to 2.75rem; footer contact links and the link-mode booking line get the same invisible hit area; the header's compact rating line likewise. `GoogleCite`'s dot moved from `::after` to `::before` to free `::after`. Links inside running text keep WCAG 2.5.8's inline exemption but still gain the hit area. The "13x13 contact checkbox" in the audit is the HONEYPOT (off-screen, `aria-hidden`, `tabindex=-1`): not a real target, left alone.
- **Contrast triage (P3).** Scripted every visible text node on nine routes at both widths (fg vs effective solid ground). Oat `#e2cfbd` on Walnut `#80604f` (3.75:1) appears only as LARGE display text (the hero's script "completely" at 60 to 118px, the "your room" accent at 45 to 90px), which needs 3:1: passes. Sandbar `#cdb09a` and Saddle `#b39079` never appear as text on white (the audit's 2.0:1 and 2.9:1 pairings are chip fills and rules, i.e. decoration). No small text below AA found, so no colour was changed. Tag and button faces are drawn with pseudo-elements and are covered by the axe suite, not by this script.
- **Portfolio empty state (P1, content gap).** The four blank swatch chips are gone; in their place the Google rating card (real proof, renders nothing if no rating is set), the existing copy, a "Book a consultation" button and a "See services and prices" link. No project was invented. The real fix is content: see `docs/PENDING.md` ("Portfolio needs real case studies").

## 2026-10-03: Scroll cue stays 3x longer

Nathan: the cue vanished too soon. The cut-off in `RoomStage.astro` moved from 4% to 12% of the track (`progress > 0.12`), so it stays through the brief and the first piece or two. Progress runs over the track less the pinned stage, so that is roughly 24svh of scroll on a laptop (300svh track) and 96svh on a phone (900svh). The cue test now asserts visible at 10%, hidden at 16%. The entry below describes the first cut at 0.04.

## 2026-10-03: Concept room: scroll cue

The pinned concept room stops the page moving, so a visitor can take it for the end of the page. `RoomStage.astro` gains `.room__cue`: a small paper pill with a slowly bobbing chevron at the bottom centre of the photo ("Scroll" on a laptop, "Keep scrolling" under 768px). It shows while the room is still empty, fades once the build has begun (progress over 0.04, `data-cue-off` on the section), returns if they scroll back to the top, and is hidden at the close. Scripted layout only (no track, no cue without scripting), `aria-hidden`, no bob under reduced motion. Test: `tests/room-story.spec.ts` "the scroll cue". Verified in the browser pane at 1440x900 and 375x812.

## 2026-10-03: Re-sync of sync-check (port card 80)

Pulled the starter's `scripts/sync-check.mjs` forward byte for byte (12321 bytes): the walker now skips `_worktrees/` folders as well as `.claude/worktrees`, so a local run in a checkout with live worktrees no longer lists every marked file twice as `MISSING-IN-STARTER`. CI is unaffected (a fresh checkout has no worktrees); the re-sync is needed because `ci.yml` checks out live starter `main` and enforces the diff, so the starter change turns `build` red here until this copy matches. `sync-check` is 38 same, 0 drifted.

## 2026-10-03: the concept room on weak phones

Staci's iPhone (Low Power Mode, battery under 20%) showed the room stuck on the empty photo while she scrolled; Android Chrome and a WebKit iPhone 14 profile were fine. Measured under 6x CPU and a slow network (chromium, iPhone 14 profile): 0 of 11 frames were decoded when the room pinned, because frames loaded one at a time and only a screen early. Fix in `RoomStage.astro`: preload three frames at a time, starting three screens early; `sizes` gained `(max-width: 767px) 66vw` (RoomScene, RoomStory and RoomStage's script) so a phone takes the 960 size, not 1440. Low Power Mode itself could not be reproduced from a desktop, so this is a hardening measured under throttling, not a confirmed fix of her phone.

## 2026-10-03: Re-sync of preview-morph, preview-stega and redirects (port cards 77, 78, 79)

Pulled the starter's copies forward byte for byte (fbcm's fixes, promoted in starter PR #70): `src/lib/preview-morph.ts` keeps the post-load client-state classes (`is-visible`, `is-drawn`, `is-revealed`, `is-staggered`) when it syncs `class`, so the live preview no longer re-hides revealed sections after a draft edit (card 77); `src/lib/preview-stega.ts` exports `RUN_SOURCE` (card 78, no behaviour change); `src/lib/redirects.ts` keeps `?query` and `#fragment` on redirect destinations and its loop guard compares paths (card 79). No site-side change: the site only calls `buildRedirectMap` (`astro.config.mjs`) and `splitStega`/`sourceKey`, all unchanged. `preview-morph.test.ts` and `redirects.test.ts` are unmarked vitest adaptations and were left as they are (they pass against the new code); the starter's new test cases are not ported here. `sync-check` is 38 same, 0 drifted.

## 2026-10-03: CI is parallel, sharded and builds once (PORTS.md card 70)

`ci.yml` was two serial jobs (`build` 4 to 5 min of gates, `test` re-running `npm run build` inside Playwright's webServer after a 40s browser download) and `lighthouse.yml` built a third time, 7 to 8 minutes in total on every PR. Now `static` (drift check, audit, typegen, types guard, check, lint, format, unit) and `site` (build, link check, upload `dist/client`) run in parallel; `build` is an aggregator over both. `e2e` runs Playwright in 3 shards (`--shard=N/3`, about 150s of tests split three ways) on the uploaded artifact with `PLAYWRIGHT_SKIP_BUILD=1`, browsers cached by Playwright version; `test` is an aggregator over the shards. `playwright.config.ts` webServer honours `PLAYWRIGHT_SKIP_BUILD`; local runs still build fresh. The config is not `PORTABLE`-marked here, so sync-check does not cover it (36/36 SAME). `build`, `test` and `lighthouse` stay the three required checks, so neither workflow has a `paths:` filter. Lighthouse cost was cut by sampling instead: PRs audit `/`, `/services/`, `/contact/` and `/404.html` through `--collect.url` (assertions and median-of-3 untouched); push to `main`, a new Monday 05:17 UTC cron and manual dispatch audit all nine URLs.

## 2026-10-03: Shared Claude setup from the starter (port card 71)

Adopted the starter's card 71. `.claude/settings.json` (tracked deny rules for `git reset --hard` and force pushes; `settings.local.json` stays git-ignored) and `docs/claude/family-conventions.md` are PORTABLE byte-for-byte copies, so `sync-check` now covers them. In `CLAUDE.md` the repo's own "Code conventions" and "Working with Claude" bullets were replaced by the import line `@docs/claude/family-conventions.md` plus three repo-specific bullets (the `SanityImage` pointer, the visual-verification doc and the light-only note, the Studio-as-Staci check). The foundation-files paragraph and the voice paragraph were kept. Numbered rules untouched.

> > > > > > > origin/main

## 2026-10-03: The staging branch is gone

Nathan's call: staging is no longer used (the nixoncreativestudio project dropped it too). Deleted the `staging` branch and every merged or abandoned branch and agent worktree, local and on GitHub; only `main` and the open Dependabot PR branches remain. CI changes: removed `.github/workflows/deploy-staging.yml`, the `staging` push trigger from `ci.yml` and `lighthouse.yml`, the starter-staging sync-check ref (every build now checks the starter's `main`), and the "fast-forward staging to main" step in `dependabot-auto-merge.yml`. The deployed `reid-design-site-staging` Cloudflare Worker is NOT deleted by this and no longer updates. Older entries below that mention staging are history and were left as written.

## 2026-10-03: Phone menu: rating beside the logo, kicker removed (#100)

The phone menu's "Reid Design, Plainfield" kicker line was dropped to save space, and the Google rating (one star and the number, never five stars for a 4.6) moved from the foot to the top row, just right of her cream logo. `MobileNav.tsx` and `mobile-nav.css`; DESIGN.md "Chrome" and docs/agent/components.md follow. (The header comment inside `MobileNav.tsx` still describes the old layout.)

## 2026-10-03: The 404 is "This room is still empty" (#97)

`src/pages/404.astro` rebuilt in the house primitives: the headline in the word-rise with the hand-lettered accent on "empty.", the concept room's EMPTY frame (`frame-0.jpg`, AI only) in `.r-frame` with a "Concept room, before" tag, a line-drawn armchair with a floor-plan dimension, a four-row deck index (Services, How it works, Meet Staci, Write a note), one "Back home" tag button and a plain GET search to `/search`. `notFoundPage` copy fields (eyebrow, headline, body, primary button, SEO) still win when set; its `heroImage` and secondary/tertiary CTA fields are no longer read. Spec: DESIGN.md "The 404".

## 2026-10-03: Contact: room and style picks (#96)

`ContactForm.tsx` gains two optional picks in "Your space": "Which rooms?" (sample tags; any number, "Whole home" stands alone) and "Which of these feels like home?" (eight paint-chip style cards, up to two, "Not sure yet" stands alone). Pure data and rules in `src/lib/style-picker.ts` (`src/lib/style-picker.test.ts`); they reach Staci as the Web3Forms fields `rooms` and `style_feel`, omitted when empty, never folded into the message. Styles mirror the concept-room tabs. CSS in `contact-form.css`. Spec: DESIGN.md "Contact and Privacy".

## 2026-10-03: E-Design pricing chip no longer stranded

Nathan: the lone price card sat by itself under its heading. With a single tier, `EDesignTiers.astro` now uses the page's heading-left / content-right split (same as What's included and the FAQ: heading cols 1-4, chip cols 6-12, stacked under 1024px) and drops the chip's feature list, which repeated "What's included" directly above. Two or more tiers are unchanged (full-width row, feature lists kept).

## 2026-10-03: Wall-colour selectors drawn as paint chips

Nathan: the selectors looked like circle pills, not swatches. `RoomClose.astro` now draws each as a small square-cornered paint chip (colour block over a Paper label strip, a soft shadow), the chosen one lifted with an ink outline. Same buttons, `aria-pressed`, labels and behaviour; reduced motion drops the lift. Markup change only inside the swatch buttons (a `room__swatch-name` span); no logic touched.

## 2026-10-03: Header Google rating goes back to the profile link

Nathan: the header rating should NOT open the review form; it should use the profile link (https://www.google.com/maps?cid=4965899650606392676, the `googleBusinessUrl` value). `RatingTag`'s `compact` variant now uses `profileUrl` like every other variant, and the smoke test asserts a `cid=` link with no "review" in it. The write-a-review link stays on Contact's "Leave a review" only. The entry below is superseded on the link target; its clickability fix stands. If the dataset's `googleBusinessUrl` is the older `maps.google.com/?cid=...` form, it points at the same place.

## 2026-10-03: Header Google rating links to the write-a-review page (superseded, see above)

Nathan: the header rating should go where Contact's "Leave a review" button goes. It linked to the business profile (maps.google.com/?cid=...). `RatingTag`'s `compact` variant (the header's) now uses `googleWriteReviewUrl` (g.page/.../review) and falls back to the profile when that is unset; the other variants are unchanged. A smoke test compares the header link with Contact's button. **Follow-up, same day:** the rating was still not clickable. The header is `pointer-events: none` (only its own pieces take the pointer), and `.hdr__bar > *` is a SCOPED rule that never matched RatingTag's root (it carries RatingTag's scope id), so clicks fell through to the hero photo. Fixed with `.hdr__bar > :global(.hdr__rating)`; a second smoke test asks the browser what is at the rating's centre (`elementFromPoint`), because a link in the markup says nothing about whether it can be clicked.

## 2026-10-03: A longer scrub track on phones (branch `claude/room-swatches`)

Nathan: on a phone the scrub raced through the steps and a flick skipped several. Measured at 375x812 against a local build: the 300svh track gave about 149px of scroll per piece, and a 900px flick crossed up to 6.2 pieces. Phones (max-width 767px) now get a 900svh track (`SCRUB_TRACK_SVH_PHONE`, `SCRUB_PHONE_QUERY` in room-story.ts, the CSS rule in RoomStage.astro, held together by the unit test): about 578px per piece, and the worst 600 / 900 / 1200px flick crosses 1.2 / 1.8 / 2.3 pieces. Laptops unchanged (300svh, 151px per piece). Native scroll only; the close and the plan still land at the end.

## 2026-10-03: Wall mask touch-ups on the living room (branch `claude/wall-mask-fixes`)

Nathan: the swatches were better but still had mask errors (crown edge, rod, curtain edges and hem). Measured at 3x on the Lake and Espresso previews, then fixed in `rooms/living-transitional.json` `wall.fixes` and a new last pass in `wall.mjs`:

- A pale-blue notch where paint crept up into the crown's lower edge at x 372 to 450 (`sat` strip along the crown line).
- Unpainted tan wall right of the chair post / left of the middle curtain, and behind the side table between its legs (`sat`; `key` had no local wall to compare with there and read 1.0).
- A blue speck on the left baseboard by the curtain hem (a `clear`, placed LAST because the left curtain's `sat` strip re-added it).
- The thin curtain rod between the two curtains was painted over (`clear` band along its line).
- Salt-and-pepper specks along pleats and window casings: a despeckle pass in `wall.mjs` (4-connected components under 18 px flip to their surroundings). A 3 x 3 median was tried first and ate the rod, so it was dropped.
- `WALL_DEBUG=1` prints dh / lr percentiles inside `key` polygons.

Only `wall-10.png` changed in `src/assets/room/living-transitional/`; the manifest is byte-identical.

## 2026-10-03: Paint swatches on the finished concept room (branch `claude/room-swatches`)

Delegated agent. Sage, Clay, Lake and Espresso came back as a quiet row under the close's booking tag, shown only once the build has finished, tied to the plan's "Color and finish guidance" chip.

- **Mask:** ONE wall mask, for the finished frame only, at full resolution (`src/assets/room/living-transitional/wall-10.png`). `tools/room-lab/wall.mjs` (`npm run room:wall`) rebuilds it: SegFormer plus the old empty-room judgement, then `lib/wallrefine.mjs` (recovered from a48eb5d: unmix every edge pixel between local wall and local non-wall colour, take back wide shadow strips, fill speckle), then HAND CORRECTIONS from the spec's `wall.fixes` (polygons with ops clear, fill, key, sat, leaves: the curtain shadows by saturation, the sunlit wall behind the olive branches by a luminance unmix, the art traced at 8x, the sofa line traced by hand). It writes paint previews and 2x crops of every edge area in `wall.checks`.
- **Contract:** manifest v5: `wall` + `wallMedianLinear` on the last frame only (refused elsewhere); `ROOM_SWATCHES`, `hexToLinear`, `swatchesShown`. `publish.mjs` copies `work/<slug>/final/wall-final.png` and computes the median.
- **Painter:** the paint path is back for the finished frame only (wall texture, `setChip`, the median uniform, the roll): 2.7 KB to 3.3 KB gzipped.
- **Section:** RoomClose's swatch row ships `hidden`; RoomStage shows it once the painter has drawn and the mask is in, at the finished frame; scrolling back hides it and puts the walls back. Real buttons, aria-pressed, live region "Walls in Sage.".
- **Tests:** unit tests for v5 and the swatches; room-story.spec checks one mask per room, the row hidden mid-build and shown at the end, Sage changes the wall and not the art, keyboard, reset on scroll back, and no row without WebGL or a script.

## 2026-10-03: The annotated concept room (branch `claude/room-annotated`)

Nathan's call: the paint-colour feature kept leaving bad masks, so it went, and the concept room became the page that shows what Staci does and how she thinks (brief: `docs/design/2026-10-03-annotated-room.md`). Delegated agent (Opus), for review by the main session.

- **Contract:** manifest v4 (`parseRoomManifest`): every piece has a `note` (one of `ROOM_CHECKS`: lighting, scale, texture, balance, whats-missing, plus a sentence), an optional `pin` (default the box centre) and `side`; stages have a short `label`; the room has `brief`, `plan` and `closing`. No digits or em-dashes in any of it. `wall` and `wallMedianLinear` are gone, with `ROOM_CHIPS` and the colour helpers. New pure helpers: `noteAt`, `noteDraw`, `planLit`, `closeShown`, `stringPath`, `checkInfo`, `isCopy`.
- **Authoring:** `publish.mjs` is CPU only (no SegFormer), validates and copies the new fields from `rooms/<slug>.json`, and deleted every `wall-*.png`; frames and change masks re-published byte-identical. `lib/wallrefine.mjs` deleted. `room:preview` now draws each pin on its frame (a grid plus 1:1 crops) instead of painting chips. Pins chosen at 1:1: the crown's edge, the sofa's back cushion, the lamp's shade, the curtain's fold, the art, the olive leaves, the books.
- **Painter:** all paint code removed (wall textures, chip roll, `setChip`, the wall median, the linear-light maths): 3.2 KB to 2.7 KB gzipped.
- **Section:** `RoomCaptions.astro` replaced by `RoomNotes.astro` (pins, brief, beat cards, tags, plan dock, close, plus the no-script list) with `RoomTag`, `RoomBrief`, `RoomPlan`, `RoomClose`. `RoomStage` draws the string (two SVG slots, a slack seeded curve threaded over the tag to its real hole), places the tag (right margin centred on its pin on a wide window; the least-covering corner, mirrored on the left, on a tall one; a hang tag under the pin on a phone), lights the plan by beat and shows the close with the header button's label and link and the derived consultation price. Deviations from the brief, both judged in screenshots: on a tall window the beat card is a strip above the photo, not over its lower-left (it covered the chair and the rug); on a wide window the close sits in the right margin bottom-aligned with the photo rather than inside the dock (the dock keeps every lit chip, and the back-to-top button owns the corner), and the room gives up a little width so each margin is at least 19.5rem. Section script 3.25 KB to 4.6 KB gzipped.
- **Tests:** `room-story.spec.ts` and `room-story.test.ts` rewritten (see docs/TESTING.md).

## 2026-10-03: About "Off the Clock" placeholders published

Nathan: the About page was missing most of its Off the Clock board, because the 2026-10-02 mid-market patch removed the seeded lists (their wording, oat latte and Mass Ave and 70s soul, was invented and never confirmed as true of Staci). Nathan chose to publish CLEARLY MARKED placeholders so every piece shows: `aboutPage.currentlyList` (4 rows, "Placeholder: Staci adds her own answer."), `rapidFire` (4 prompts, answer "Placeholder answer.") and `localSpots` (3 rows, "Placeholder note."), `_key`s prefixed `ph-`. They contain no claims about her. Written through the Sanity MCP (draft, then published), not a script. **Staci replaces them in Studio > About > Off the clock; until she does the live page reads "Placeholder" in those spots.** Do NOT restore the old seed wording.

## 2026-10-03: Concept room wall masks redrawn at full resolution (branch `claude/room-wall-masks`)

Nathan sent crops of the paint chips showing where the wall masks were wrong: a pale halo round the olive leaves and above the sofa, brown patches on the curtain edge, an unpainted strip beside the curtain, a speckled edge along the crown. Cause: SegFormer labels at 640 px and the mask was published 1024 wide, so every wall/piece edge was soft and out by up to ~10 px, and each frame was segmented on its own. Fix: `tools/room-lab/lib/wallrefine.mjs` keeps the coarse mask as a prior and re-decides the uncertain band along every edge at the frame's own resolution by unmixing each pixel between the local wall colour and the local non-wall colour (alpha 0.5 for a half-leaf pixel), then takes back wide shadow strips the empty room had as wall (an opening keeps an 18 px shadow strip and drops a 5 px curtain rod), then fills the speckle. `publish.mjs` runs it on every frame and now writes `wall-N.png` at the frame width. Only `wall-*.png` changed in `src/assets/room/living-transitional/`; frames, change masks and the manifest are byte-identical. Checked through the real painter (Espresso, Sage, Clay, Linen) at 2x.

## 2026-10-03: Concept room caption card moved off the coffee table

Nathan: the laptop caption card covered part of the coffee table. On a wide window (min-width 1100px and min-aspect-ratio 8/5) the card now sits in the margin left of the room (13.25rem wide, `right: calc(100% + 1rem)`), so it never covers the furniture; a taller window, where the room leaves no margins, keeps a narrow (14.5rem) overlay at the lower-left. CSS only, in `RoomCaptions.astro`. Checked at 1280x800 (margin) and 1280x1024 (overlay).

## 2026-10-02: The Before & After page is removed (#89)

Nathan's call. `src/pages/portfolio/before-after.astro` is gone, with its nav entry (the Resources dropdown) and the shortcut link on the portfolio grid (`ProjectBoard.astro`); `public/_redirects` 301s `/portfolio/before-after` and its trailing-slash form to `/portfolio/`, and `tests/routes.ts` `hiddenRoutes` lost the entry. The before/after sliders stay on each project page. Same PR: full-hour clock faces keep their hand at 12 instead of fading, the "Google reviews first, newest first" note on Home was dropped, a missing space before the link on the empty portfolio state was fixed, and the concept room's phone padding tightened (section padding floor 5rem to 2.5rem; caption steps below 1024px). Leftovers not removed (code): the `beforeAfter` field group on `portfolioPage`, `getProjectsWithBeforeAfter()` and the `beforeAfter*` projection in `queries.ts`, and the `project.ts` field description that still says the pairs feed the Before & After page.

## 2026-10-02: Concept room: the scroll scrub (branch `claude/concept-room-scrub`)

Delegated agent (Opus), for review by the main session. Nathan's decisions (2026-10-02): the build follows scroll position both directions; on a laptop a full-width pinned room with a small paper caption card over a lower corner and the chips in a slim dock under it; about three screens of scroll for the three beats; chips always there; on a phone the card below the room; reduced motion snaps; no numerals; tabs kept.

- **Maths:** `src/lib/room-story.ts` gains `trackProgress` (track geometry to 0..1), `scrubPosition` (0..1 to a build position in [0, n], resting 6% at each end and 0.6 of a piece after each beat but the last; monotonic), `beatAt`, `beatTicks`, `snapPosition` and `SCRUB_TRACK_SVH` (300, held to the CSS by a unit test).
- **Painter:** `setProgress(pos)` replaces `go(frame)`: frame floor(pos) plus the next piece revealed by the fraction (same motion-shaped front and settle, now eased by smoothstep of the fraction); renders on demand with a ~90ms ease toward the asked position, no idle loop; holds on the nearest decoded frame; four texture sets kept by recent use (scrolling to and fro across a boundary uploads nothing); the second in-flight slot, the timed queue, the overlap and the 200ms crossfade back are gone. Chip roll still 900ms. 3.2 KB gzipped (was 3.5).
- **Section:** `RoomStage.astro` is a 300svh track (reserved in CSS under `@media (scripting: enabled)`) with the stage sticky under the header; the room as wide as the height allows on a laptop; a hairline progress rule with a tick per beat; the "Concept room" tag moved to the top-left; the paint dock is one row and keeps its space while the painter loads. A passive scroll listener, rAF-coalesced, attached only while the track is near the screen, drives the painter, the beat, the rule and (without WebGL) the `<img>` stack crossfade. Tabs keep the share of the build instead of scrolling back to the top. `RoomCaptions.astro` is the caption card (paper `.r-tag` look, all captions in one grid cell, cross-fade) or, without a script, a plain list. `RoomScene.astro`: the finished frame comes to the top of the stack only when shown (fixes the no-WebGL stack showing the second-to-last frame at the end); `sizes` 75vw on laptops.
- **Tests:** `tests/room-story.spec.ts` rewritten (scrub at 0/50/100 inside vs outside the change boxes, beat to beat, mid-piece stop, reverse to identical pixels, idle rAF count, caption card and live region, chips always on screen and repainting the empty room, no-WebGL crossfade, reduced motion, phones fit one screen, sticky holds, no-script plain list); unit tests for the scrub maths.
- **Docs:** DESIGN.md "The concept room", CLAUDE.md foundation line, performance.md, TESTING.md, PENDING.md.

## 2026-10-02: Mid-market content applied; content scripts now see drafts

- **Home accessibility fix.** `.chips__foot` in `PaintChips.astro` is lifted above the
  chips so their pre-scroll entry offset can never cover the closing link
  (Lighthouse target-size, 96 to 100).
- **FAQ and service consistency** via `scripts/patch-2026-10-02-faq-consistency.mjs`
  (guarded, dry run by default; 7 patches applied). `llms-full.txt` regenerated.
- The three content scripts were run against production. The page content, E-Design
  package and em-dash sweep are live; the draft room story exists for Staci.
- **`scripts/lib/sanity-script.mjs` now reads with `perspective: 'raw'`.** At API
  version 2025-02-19 and later the default is `published`, so the sweep and the
  patch scripts could not see any `drafts.` document even though they said they
  covered drafts. Any new content script must keep the raw client.
- `patch-2026-10-01-midmarket.mjs`: title guards accept the original em-dash
  titles (the repo sweep had rewritten the script's own expected strings, so five
  groups skipped), and `same()` ignores key order.
- `strip-em-dashes.mjs`: never rewrites `testimonial.quote`; `PHRASE_FIXES` for
  sentences the rule mangles.
- `scripts/.parity/` baselines refreshed for the new copy and Astro 7.3.5.

## 2026-09-30: Concept room: whole frames with a reveal (manifest v3, branch `claude/concept-room-frames`)

Delegated agent (Opus), for review by the main session. Nathan's decision: the per-piece cut-out layers (v2) proved unreliable (curtain rods vanishing, shadows clipped, table legs smeared), so every step of the build is now ONE COMPLETE AI photo and the new piece appears in place. Built against synthetic sharp-drawn fixtures (three rooms, one room, zero rooms); the real v3 publish comes from tools/room-lab.

- **Contract:** `parseRoomManifest` accepts v3 only: one room-wide `wallMedianLinear`, `base.alt` / `final.alt`, stages, and `frames` (frame 0 the empty room with no change; every later frame the complete room after one piece, with `id`, `stage`, `wall`, `change`, `box`, `motion`; stages never go backwards; frames JPG/WebP, masks PNG). `stageFrames()` gives the frame each caption shows. `layerTimings` and v2 are gone.
- **Site:** `RoomScene.astro` is a stack of whole frames (the finished frame is the no-script picture; the others carry their srcsets in data attributes and download nothing until armed, in build order, a screen ahead). `RoomStage.astro`'s script drives the build from an IntersectionObserver on the captions (no scroll listener), keeps the `<img>` stack in step (a 400ms whole-frame crossfade without WebGL, none under reduced motion) and hands the painter its target frame. The scroll-driven CSS keyframes, the per-piece `<img>`s, shades, lights and `data-build` fallback are removed; `timeline-scope` and the captions' view timelines with them. Masks are imported `?url&no-inline` so a small one never becomes a `data:` URL in the HTML.
- **Painter:** one canvas draws frame A and up to two arriving frames; each is painted with its own wall mask (the same linear-light maths and chip roll); an arriving frame shows only inside its change mask behind a motion-shaped noisy front, displaced by a settle offset that eases to zero (slide 2.5%, drop/rise 2%, pop 97% to 100%), 750ms `cubic-bezier(0.23,1,0.32,1)`; same-stage pieces start 45% into the one before; back is a 200ms crossfade; reduced motion swaps instantly. Three texture sets for life, `setRoom()` in the same context. 3.5 KB gzipped.
- **Tests:** unit tests rewritten for v3 (76 in the file); `tests/room-story.spec.ts` rewritten: honesty, the no-script finished frame with no other frame requested, chip pixels, stage advance changing pixels inside the change boxes and not outside, back to identical pixels, the no-WebGL stack, reduced motion, and the tab tests.
- **Docs:** DESIGN.md (whole frames and why), CLAUDE.md foundation line, performance.md, TESTING.md, sanity.md, page-architecture.md, editor-vs-hardcoded.md. Not touched: `tools/room-lab/README.md` still describes the v2 publish (the main session owns the v3 publish).

## 2026-09-30: Concept room: optional per-layer `light` (screen)

- Manifest v2 layers take an optional `light` RGB PNG (same box, black = no change) drawn with `mix-blend-mode: screen` between the piece's shade and image, so a lamp's glow brightens whatever paint is on the wall; same timing, reduced-motion, no-JS and `data-build` behaviour as the shade. Validator, `roomFiles`, RoomStory/RoomScene/room-view, unit tests and a spec check updated.

## 2026-09-30: Concept room tabs: six rooms, one deck (branch `claude/concept-room-tabs`)

Delegated agent (Opus), for review by the main session. Built against synthetic sharp-drawn fixtures (three rooms plus a broken listing); the real rooms come from tools/room-lab.

- **Contract:** `src/assets/room/rooms.json` v1 (`parseRoomIndex`: strict, `[a-z0-9-]+` unique slugs, `<folder>/manifest.json` paths) lists the rooms in tab order; each room keeps the manifest v2 in its own folder. `RoomStory.astro` loads every listed room with one set of globs over `src/assets/room/**`, drops an invalid or incomplete room with a build warning naming it, renders nothing with no valid room and no tabs with one.
- **Site:** `RoomStage.astro` now draws the section, an ARIA tablist (manual activation, roving tabindex, arrows/Home/End, pulled-sample-tag styling, sideways scroll-snap on phones, hidden without a script), the first room in place and every other room in a `<template>`. The per-room parts moved into `RoomScene.astro` and `RoomCaptions.astro` (+ `room-view.ts` types). A switch swaps the frames and captions, moves the canvas, re-arms the build and its IntersectionObserver fallback, updates the live region ("Showing the kitchen, modern style.") and scrolls the room's top back under the header when the story had scrolled past it (Lenis or native smooth; instant under reduced motion).
- **Painter:** `setBase()` swaps a room's base, mask and wall median into the same context and textures, keeping the chip; resolves null when superseded, so fast switching never shows a stale room. `resize()` skips a hidden canvas.
- **Tests:** `parseRoomIndex` unit tests; `tests/room-story.spec.ts` gained tab keyboard navigation, the swap, the mid-build switch, the chip surviving a switch (canvas pixels), one GL context across ten switches, reduced motion, no tabs without JS, and the one-room no-tablist case.
- **Docs:** DESIGN.md (tabs), CLAUDE.md foundation line, editor-vs-hardcoded.md, performance.md (per-room lazy cost), TESTING.md, sanity.md, page-architecture.md.

## 2026-09-30: The concept room, site half (branch `claude/concept-room-site`)

Delegated agent (Opus), for review by the main session. Built against the manifest contract with synthetic fixtures; the real room comes from the tools/room-lab session. Mid-task direction change from Nathan: whole-frame stages (manifest v1, WebGL brush-stroke reveal) replaced by furniture layers that fade and move into place (manifest v2, scroll-driven CSS); WebGL now paints only the base wall.

- **Schema:** Home `roomStory` marker (after "How it works") and the Concept room tab (`roomStoryShow`, `roomStoryHeadline`, `roomStoryScriptAccent`, `roomStoryIntro`); typegen. Auto-placed by `placeMarker()` (rule 13).
- **Site:** `home/RoomStory.astro` (loads, checks, renders nothing without a valid manifest) + `home/RoomStage.astro` (base photo, wall canvas, layer and shade stack; finished room by default; per-caption view timelines drive the motion of each piece, scripted fallback, `aria-current="step"` and a live region), `src/lib/room-story.ts` (v2 parser, `layerTimings`, + tests), `src/scripts/room-painter.ts` (WebGL1 base-wall painter, chip roll, reduced motion instant, no-WebGL fallback).
- **Tests:** `tests/room-story.spec.ts` (skips until the manifest exists), a Home case in `auto-marker.test.ts`.
- **Docs:** DESIGN.md "The concept room" and the WebGL reversal (addendum in the design debate), sanity.md, page-architecture.md, performance.md, editor-vs-hardcoded.md, TESTING.md.

## 2026-10-01: Mid-market pass, real E-Design price, room story, no em-dashes anywhere

- **Positioning.** Staci chose mid-market. PRODUCT.md has a new "Positioning"
  section and CLAUDE.md's audience line says so: polished and trustworthy,
  never discount, never showroom; one price per service everywhere.
- **E-Design** is one package, "Starting at $695", with her own include list
  (migration-docs/05). `EDesignTiers.astro` handles a single tier (heading
  "What it costs", readable width); the seeder no longer writes the $425 /
  $250 placeholders. The live page changes through
  `scripts/patch-2026-10-01-midmarket.mjs`.
- **Room story.** `project` gained `houseDescription`, `scopeLine` and a
  `consent` object (photos blocks publishing; price and quote only warn), all
  shown on the spec sheet (House, Scope rows). Fields that still start with a
  [bracketed] prompt cannot be published. The "+ New" project template is now
  the room story (what was not working, the first decision, how it came
  together). `scripts/seed-room-story-placeholder.mjs` deletes the three
  seeded samples and creates one draft. Types regenerated.
- **Copy.** Generic or placeholder lines rewritten with only facts already on
  the site; the schema default "People Hire People." and a few code fallbacks
  follow. The seeded "Off the Clock" lists are removed only while they still
  match the seed word for word. "completely yours" stays as the one brand line.
- **No em-dashes anywhere.** `scripts/sweep-em-dashes.mjs` rewrote 158 repo
  files (comments, docs, scripts, copy) with one rule
  (`scripts/lib/em-dash.mjs`, tested in `src/lib/em-dash.test.ts`);
  `--check` lists what is left. Code that works on the character (card-title
  cleaners, test assertions, the legacy title suffix in BaseLayout) uses the
  escape `\u2014`. The site title suffix is now " | Reid Design LLC"; old
  em-dash suffixes saved in Sanity are still recognised. `scripts/.parity/`
  baselines are skipped, and so are the 10 files marked PORTABLE (they must stay
  byte-equal to the starter or the CI sync-check fails; their em-dashes go when the
  starter is cleaned and the copies pulled back) (generated; refresh with the next parity update).
  `scripts/strip-em-dashes.mjs` does the same for the dataset.
- `public/llms.txt` and `llms-full.txt` had stale prices ($150, $450, $650,
  $850, $75) and listed the sample projects; corrected by hand.

## 2026-10-01: No section doodles, no hero seam, calmer page changes

- The Google rating no longer shows a review count (it was typed by hand and
  nothing updated it): it reads "5.0 on Google" and links to the live
  profile. `googleRatingFrom` needs only the rating; `googleReviewCount` is
  hidden + read-only in the schema, never deleted.
- Tag refinements: the Google rating is a flat printed card (a badge in
  the button shape read as "book now"); one content button per screen (the
  footer's booking becomes a link under a closing band; the 404 search is a
  link); only the booking tags tilt on hover.
- One button identity: every button is the notched tag (`.r-btn` now draws
  the `.r-pricetag` shape). The 404 and search pages' old uppercase
  rounded buttons, the announcement popup CTA and the floating chip were
  moved onto it; secondary actions are underline links.

- Travel-fee clocks animate: the hands sweep from 12 and fill each hour face
  in turn, stopping at the minute mark, once the clocks are seen (the
  unused `wedgePath`/`handPoint` helpers went with the old wedges).
- Home hero (phones): the eyebrow is no longer clipped by the photo's fade.

- The ambient section botanicals are removed (`src/scripts/ambient-doodles.ts`
  deleted; the drawings stay for the phone menu and share cards).
- Home hero: the photo's Walnut edge fade sits above the header shade, so
  the photo no longer meets the Walnut in a hard vertical seam near the
  header.
- Header strip: scrolled, the full logo (unreadable at strip height)
  shrinks away and "REID DESIGN" is drawn in left to right; reversed at
  the top.
- Home hero: the Google rating tag moved up to the top line, opposite the
  eyebrow. Home reviews also link to her Facebook reviews tab.
- Reviewer names typed all in lowercase on Google ("amy paul") are shown
  capitalised (displayName in src/lib/reviews.ts); any name with a capital
  is left as written.
- Travel-fee clocks are real 60-minute faces, one per hour of driving,
  shaded up to the top of each window (the two-hour dial misread: "within
  30" looked like 15). "45 to 75" is a full face and one to :15.
- View transitions: the header and footer no longer double print during a
  page change (the old snapshot is hidden); the page content fades out with
  a slight lift and the new page rises in.

## 2026-10-01: Header: on the hero, her pen stroke, the logo inks in

- From the header research and `docs/design/prototypes/header-e-on-hero.html`
  (Nathan: "do all 4"). Home only: the header sits on the Walnut hero in
  cream until the page scrolls (`headerOverHero` from `index.astro` through
  BaseLayout; HomeHero shades the photo top and clears the overlap on
  desktop). Everywhere: a pen-stroke underline replaces the rising paint
  chip, and the logo inks in on the first page of a visit (sessionStorage).

## 2026-10-01: Phone menu: the Walnut contents page

- Two prototype rounds (`docs/design/prototypes/menu-d-magazine.html`):
  Nathan kept the live header, dropped the room photos and picked the Walnut
  version. `MobileNav.tsx` + `mobile-nav.css` rebuilt: large Zodiak names
  with italic notes from `src/data/menu-notes.ts` (tested), arrows,
  hairlines, Contact added as the last row, the cream booking button, the
  Google rating (passed from Header.astro via `googleRatingFrom`), phone and
  email. All text cream on Walnut for contrast; Oat only for marks.

## 2026-10-01: Hand-lettered hero accent

- Hero accents (home "completely yours", FAQ "Know", any page hero with a
  scriptAccent) are set in Waterfall to echo Staci's Instagram handwriting.
  `@font-face` + `--font-hand` in globals.css, `.r-hand` in reid.css, the
  class on HomeHero and Hero h1s. Font + OFL in `src/assets/fonts/`.

## 2026-10-01: Contact: free first step, toned Google map

- Contact now says plainly that the first email or call is free and the
  $225 consultation comes after: ContactAside's price tag ("Most projects
  start here") became "How it starts" (Free, then the consultation price),
  the call band and the aside's call link say the call is free.
- The Google map is toned to a warm print (CSS filter, full colour while in
  use), set behind a bronze keyline and inner shade, and wears a "The
  studio, Plainfield, Indiana" sample tag. Google's attribution is untouched.

## 2026-10-01: Google map on Contact

- Nathan chose Google's plain keyless embed for the Contact map (over a
  styled static image or a styled live map, both of which need a Google
  Cloud key and billing). `ServiceAreaMap.astro` is the iframe again, in the
  house frame, lazy-set on approach; CSP `frame-src` swaps
  `www.openstreetmap.org` for `www.google.com`. The sketch map stays on the
  home page.

## 2026-10-01: Clocks, guarantee heading, home Google map, header price off, footer button

- Services travel fees: the tape measure became stopwatch clocks with each
  tier's drive-time window shaded (`src/lib/drive-time.ts`, tested).
- Guarantee band: "The guarantee" is the big heading; the promise is a lede.
- Home "Based in Plainfield": the hand-drawn sketch map is replaced by the
  Contact Google map (`ServiceAreaMap.astro`, new `caption` prop);
  `AreaSketchMap.astro`, `src/lib/area-map.ts` and its test deleted.
- Header and phone menu booking buttons no longer show the price; the header
  no longer reads the chrome facts.
- Footer: a cream "Book a consultation" tag under the tagline.

## 2026-09-30: The design pass (branch `claude/great-mendel-v4xvi0`)

- Nathan's notes: cards needed depth, the tape measure should be more refined
  and outlined in her colours, the "Based in" band wanted a sketch map, the
  OpenStreetMap embed was ugly, the footer and the boxed header logo were not
  classy, the guarantee stamp's middle icon was unreadable, a botanical
  looked broken, photos sat loose on their bands, and some phone crops kept
  almost nothing. All of it is in DESIGN.md "The 2026-09-30 design pass".
- New: `RoomBackdrop.astro` + `src/data/room-backdrops.ts`, `.r-backdrop` and
  `.r-frame` in `reid.css`, `AreaSketchMap.astro` + `src/lib/area-map.ts`
  (+ test), `src/assets/logo-mark.png` and `logo-lockup-mask.png` (clean
  masks cut from the share-card masks in `scripts/og-assets/`).
- Changed: Header (no plate), Footer (framed stationery), TapeProcess,
  ProcessSteps and ServiceArea tapes, PaintChips, ServiceCard, ProcessStep,
  EDesignTiers, ServiceAreaCue, ServiceAreaMap (no iframe, no script),
  SatisfactionGuarantee (her monogram), Hero / HomeStaci / AboutStory /
  ContactAside / ImageText / ProjectDetail (framed), SanityImage (hotspot
  object-position when not CDN-cropped).
- Removed: the willow and twin-twig botanicals (`npm run doodles` no longer
  writes them; `doodle-map.ts` rotation is four drawings).

## 2026-09-30: Lenis removed

- Nathan asked whether smooth scroll helps visitors; the answer was no (it
  replaced their own wheel/trackpad feel, and the scroll animations are CSS
  scroll-driven), so the Lenis init in BaseLayout, the `lenis` dependency
  and the `window.lenis` path in `CaseStudyTOC.tsx` are gone. CLAUDE.md rule
  5 now covers native scrolling; `tests/scroll-reset.spec.ts` checks the
  ClientRouter on a mouse and a phone and that `window.lenis` stays absent.

## 2026-09-30: Window light removed

- Nathan did not like the WebGL leaf shadows and window sun on the home hero
  and the closing band. `src/scripts/window-light.ts`, its BaseLayout init,
  the `data-window-light` attributes and the `.wl-canvas` styles are gone.

## 2026-09-30: The quiet pass (branch `claude/great-mendel-v4xvi0`)

- Staci said the site felt less "fancy, clean" than the old Squarespace one.
  Research on how established designers present their work pointed the same
  way (restraint reads as polished), so the craft vocabulary was edited down,
  not replaced. DESIGN.md "The quiet pass" has the rules.
- Resting tilts removed from every sample tag, the rating tag, the footer
  contact tags, the Instagram prints, the About board and the E-Design tags
  (the guarantee stamp keeps its turn).
- Phone menu: the fanned deck is now a square stack with hairlines instead of
  cast shadows, and deals in straight. The `.r-pricetag` hover tilt is gated
  on `(hover: hover)` so a tap cannot leave Close/Menu stuck crooked.
- Ambient botanicals capped at two per page (`MAX_DOODLES` / `doodleSlots()`
  in `src/lib/doodle-map.ts`, tested). Also fixed: a second init on the same
  page used to skip decorated sections and so decorate new ones.
- The Sandbar marker swoosh only on the closing heading (`.final__h`).
- Closing band: coffee ring, binder holes and margin rule removed.
- Services guarantee band: Oat to paper.

## 2026-09-30: Share cards: a room print in the margin

- Nathan asked for more of Staci's rooms on the cards; a mood board of several
  photos was ruled out (the debate showed multi-photo cards turn to mush at
  text-bubble size), so each card with an empty margin (Home, About, Services,
  Contact, custom pages) carries ONE taped print of a different finished room.
  Rooms are hand-picked in `src/data/card-rooms.mjs` (safe to edit); the
  renderer sizes the print to the space beside the words.

## 2026-09-30: Share cards design F, "the cover" (branch `ccr-1d8c83a7-uw3ifl`, second PR)

- Nathan: the design E cards "feel boring and you don't immediately know whose
  website it is and what the page will be about". Audited at true size (feed,
  iMessage bubble, the 96px square crop), then a design debate: three designer
  agents, two critics, two rounds (record in `docs/agent/seo.md`). Winner: the
  magazine cover, with the worktable's checklist and floor plan folded in.
- Every card: Staci's branding-shoot portrait with her name tag
  (`src/data/card-portraits.mjs`, safe to edit), her real logo in the masthead
  inside the square-crop zone, the page's own nav name as the big line, one
  fact from `getChromeFacts()`, at most one object (Contact price tag, Process
  tape, E-Design floor plan, FAQ/fallback checklist), one ground per page.
- `cardContent()` in `src/lib/og-card.ts` (spec v2) replaces the title +
  kicker spec; pages pass `card={{ kind }}`. The floor plan geometry moved to
  `src/data/floor-plan.json`, shared with the closing band (markup unchanged,
  checked byte for byte). The Chromium A/B backend was removed: satori is the
  only renderer. `public/og-default.png` redrawn (Staci + her checklist).
- `site.owner` ("Staci Perkins") added to `src/data/site.ts` for the name tag.

## 2026-09-30: The hand layer, window light, share cards design E (branch `ccr-1d8c83a7-uw3ifl`)

- **Botanical ambience:** six fine-line botanicals in the style of Staci's own
  Instagram drawings (`scripts/doodles.config.mjs` geometry,
  `scripts/lib/doodle-kit.mjs` hand, `npm run doodles`, committed
  `src/assets/doodles/`), one growing faintly in from a corner of every content
  section (`src/scripts/ambient-doodles.ts`), plus the phone menu. A first pass
  of object doodles (mug, armchair, lamps) as foreground accents and header
  hover cards was replaced the same day at Nathan's call.
- **Designer markup:** a Sandbar marker swoosh under the italic accent phrase of
  h2/h3 headings, pulled across on scroll.
- **Window light:** WebGL leaf shadows and window sun (`src/scripts/window-light.ts`)
  on the home hero (sun on the photo side only) and the closing band (shade only).
- **Swatches carry content:** the decorative paint-chip repeats are gone (the
  home hero fan deck, the footer's seven-tone strip, the share-card fan) at
  Nathan's call; chips stay on the services and in the phone menu.
- **The planning page:** the closing band on every page (`FinalCta.astro`)
  became a notebook page with a self-drawing floor plan
  (`closing/FloorPlan.astro`) and Staci's Instagram checklist
  (`src/data/closing-notes.ts`), chosen from a mockup board of five ideas and
  eight mixes.
- **Share cards design E, "the hero card":** Walnut, logo plate, Zodiak title,
  photo. `fetch-fonts.mjs` now also fetches .woff copies for satori
  into gitignored `scripts/.og-fonts/` (lock `ogFiles`). `public/og-default.png`
  redrawn.
- A photo-traced sketch layer and an AI "room fills up" prototype were built and
  then dropped at Nathan's call; the room moves to a local GPU session
  (`docs/design/2026-09-30-concept-room-handoff.md`).

## 2026-09-30: Kind words on About, Instagram feed (branch `claude/kind-words-instagram`)

Delegated agent, reviewed by the main session.

- **Kind words** (`about/KindWords.astro`, `src/lib/kind-words.ts`): the About
  page lists every testimonial not ticked "Hide on the website", newest first,
  in full, with stars for rated Google reviews and "Recommends Reid Design on
  Facebook" for Facebook ones. The 8 Facebook recommendations were on no page
  before (the home band fills with Google reviews). "Hide on the website" now
  shows on every testimonial. New `kindWords` About marker, auto-placed before
  the close on existing layouts (`src/lib/auto-marker.ts`), switched off in the
  new Kind words tab.
- **Instagram feed** (`InstagramFeed.astro`, `scripts/fetch-instagram.mjs`,
  `scripts/lib/instagram-feed.mjs`, `src/lib/instagram.ts`): WCP's build-time
  feed, but fetched and rehosted in `prebuild` so the HTML only names
  same-origin `/ig/` files and a failed picture drops its tile. Home marker
  `instagram` (auto-placed), Contact, and a new `instagramSection` library
  block. Words in Site settings > Instagram feed. Renders nothing without
  `INSTAGRAM_TOKEN`, so the live site is unchanged until the token is set.
- **Workflows:** `refresh-instagram-token.yml` (50-day refresh written to the
  Workers Builds build variable through the Builds API, then a build) and
  `weekly-rebuild.yml` (deploy hook, Mondays). Secrets in docs/agent/deployment.md.
- Parity against a fresh main build: 12/13 PASS, the one DIFF is the About
  page's added Kind words section (the committed baselines under
  `scripts/.parity/` are stale against current main and were not moved).

## 2026-09-30, release: hidden sections removed, swatch-book chrome, Google reviews

Branch `claude/release-chrome-reviews`, one release as Nathan asked. Three
parallel Opus agents, reviewed and merged by the main session:

- **Removed** journal, shop, style quiz, budget calculator, guides, press, gift
  certificates, resources and the newsletter (site + Studio). Documents stay in
  the dataset; retired fields on kept types are hidden, never deleted; the home
  and About `featuredJournal`/`press` markers stay as "(retired, renders
  nothing)" because Sanity would otherwise block publishing those pages. Old
  URLs 301 (`retired-redirects.test.ts`).
- **Chrome** (approved prototype `docs/design/prototypes/chrome-a-swatch-book.html`):
  Staci's logo large on a hanging paper plate, nav items raise paint chips, a
  price-tag CTA reading the $225 from the services data, a fan-deck phone menu
  (focus trap, Escape, scroll lock), and a footer with the pinking edge cut into
  the paint strip, data-derived facts and her logo large. The availability pill
  and header search icon are gone (search moved to the footer).
- **No decorative numbering** anywhere (Nathan's rule, now in DESIGN.md): Process
  steps are marked by their time instead.
- **Google reviews:** rating fields on Site settings (Reviews tab), Google fields
  on testimonials, `RatingTag` in the header (1200px+), home hero, the testimonial
  band, Contact (plus "Leave a review") and Services. No review schema, by design
  (docs/agent/seo.md). Real data entered 2026-09-30 from her Business Profile:
  5.0 from 6 reviews, six `testimonial.google.*` documents.
- **Design debate** (10-agent workflow) recorded in
  `docs/design/2026-09-30-design-debate.md`; its next steps are in PENDING.

Gates on the merged branch with current main: astro check 0 errors, vitest
534/534, Playwright 142/142, typegen stable, axe 0 on /, /services, /contact,
/about at 1440 and 390.

## 2026-09-30, reduced-motion transitions zeroed (starter PORTS.md card 61)

The reduced-motion reset in `globals.css` now sets `transition-duration: 0s`
and `transition-delay: 0s` instead of `0.01ms`. `transition-property`
defaults to `all`, so 0.01ms gave every element a transition, and WebKit never
finishes one that short (they stack at progress 0 holding the old value).
Animations keep 0.01ms so `animationend` still fires. Nothing in `src` listens
for `transitionend` (grepped). New PORTABLE `tests/reduced-motion.spec.ts`,
added to the `webkit-iphone` project's `testMatch` in `playwright.config.ts`.

## 2026-09-30, art-direction rebuild, phase 2: every interior page

**Live:** PR #58 merged as 3c17ab8 after Nathan reviewed it on staging and
said go. Production served it about 150s later; the 8 live routes and
`/studio/` return 200, the FAQPage JSON-LD is present, and axe on the live
/about, /services and /contact at 390 finds 0 violations. Before the PR, a
first Playwright run on the merged code failed 155/156 on connection
timeouts; six leftover static servers from the agent runs were loading the
machine. With them stopped: 156/156.

**Contact LCP follow-up (same day).** The docs-only PR after launch failed
the Lighthouse LCP gate on /contact: median 4595ms against 4500. The same
code measured 2670ms in the PR #58 run, with equal main-thread work (~1.1s)
and ~0 blocking time, so the swing was runner variance. But one real cost
was in both runs: the OpenStreetMap iframe, although `loading="lazy"`, loaded
~294KB of map JavaScript at ~240ms (Chrome's lazy-iframe threshold is
generous). `ServiceAreaMap.astro` now ships the iframe without a `src` and
sets it when the map comes within 400px of the viewport. Measured locally:
0 map requests at load, the map loads on scroll; axe 0 at 1440 and 390.

Branch `claude/redesign-phase2`. Nathan: "start phase 2, rebuild the other
pages". The main session rebuilt the two shared pieces first, then five Opus
agents rebuilt the pages in parallel worktrees, each against `DESIGN.md` with
its own files and gates. The main session reviewed their screenshots, merged,
fixed what review found, and ran the gates on the merged code.

- **Shared (main session):** `Hero.astro` (linen, word rise, framed 4:5 photo,
  no scrim; honours the builder hero Height again) and `SectionHeading.astro`
  (split head via container query; eyebrow and centring no longer printed).
  My first Hero commit broke the `section-fields` drift gate (layout card and
  accent picker still described the old Hero); the agents reported it and it
  was fixed in 47f927a: the accent picker now offers the accent on every hero.
- **About** (agent): Oat-mat portrait with sample tag, Zodiak lede + pull
  line, beliefs as statements on ink, a pinned "about me" board, stats as
  type (the StatsCounter island, which showed 0 before JS, is deleted).
- **Services + E-Design** (agent): deck index with prices, services as one
  continuous paint strip (skips Warm Bronze), guarantee stamp, builders on
  ink, travel fees on a tape; E-Design steps, included tags, tier chips.
- **Process + FAQ** (agent): sticky tape-measure rail with scroll progress,
  big numbered steps; FAQ without Radix, all 19 answers in the static HTML,
  topic index. FAQ JSON-LD intact.
- **Contact + Privacy** (agent): "a note to Staci" form in three groups (same
  fields and submission), portrait aside with the $225 tag read from the
  services data, Calendly on ink, roadmap; privacy as a long-form document
  with a contents list. Focus goes to the first invalid field.
- **Blocks + Portfolio** (agent): new SectionRenderer cadence, editorial rich
  text, image+text, gap-free gallery mosaic, quote on ink; portfolio index
  with paint-deck filters, case-study detail, and the before/after slider
  bug fixed (it showed "after" under the "Before" label).
- **Review fixes (main session):** three left-border side stripes replaced
  (contact error box, contact note, process tier note); CLAUDE.md no longer
  lists StatsCounter.

Gates on the merged branch: astro check 0 errors, lint 0 errors, unit
477/477, Playwright 156/156 (chromium + webkit), axe 0 violations on all 8
live pages at 1440 and 390, no overflow at 390, no `data-sanity` in
`dist/client`.

## 2026-09-30, art-direction rebuild phase 1 live

PR #53 (`claude/redesign`) merged to `main` as 7bffc16 at Nathan's request ("get it all on main"), after all three required checks (build, test, lighthouse) passed. The first build run failed only on Prettier over the three frozen prototype pages, which are now in `.prettierignore`. The Cloudflare Workers Build served it on reiddesignllc.com about 105s after the merge: all four paint chips, the process steps and the testimonials render, `/fonts/*.woff2` answers 200, and the 8 live routes plus `/studio/` return 200. The stega preview fix was verified on staging in a signed-in Presentation by the Dependabot-audit session: 0 decode errors, 9 clean word spans, and a headline click opens `heroHeadline`.

## 2026-09-30, rebuild: stega-safe word splitting in preview

Reported by the Dependabot-audit session from a signed-in Presentation check: `RiseWords` split the stega-ENCODED hero headline into words, so the invisible click-to-edit run was carved into 349 word spans, the overlay logged ~744 "Failed to decode stega" errors, and clicking the headline no longer opened its field (preview only; the live build has no stega). The accent phrase is encoded too, so it never matched in preview. Same trap in `PaintChips` (price regex) and `HomeWords` (quote shortening). Fix: `src/lib/split-copy.ts` (`splitHeadlineWords`, `splitPrice`) works on the clean text and returns the run, which the component renders once, whole, outside the animated spans; `HomeWords` does the same inline. 4 new unit tests (459/459). Live output unchanged: no invisible characters and no `data-sanity` in `dist/client`, Playwright 156/156.

## 2026-09-29, art-direction rebuild, phase 1: home, chrome, type, palette

Branch `claude/redesign`. Nathan judged the site generic next to FBCM and
Stone Steps and asked for portfolio-award quality. Audit, photo inventory and
the two prototypes are in `docs/design/2026-09-29-art-direction.md`; the brief
is `PRODUCT.md`; the system is `DESIGN.md`. Nathan's calls: keep the logo and
Warm Bronze, design around the existing photos, light only, scope = 8 live
pages + portfolio templates, and the MERGE of prototype B (hero, type, bronze)
with prototype A (paint chips, tape measure, sample tags).

**Type.** Zodiak + General Sans (Fontshare) replace Cormorant, Pinyon and
Source Sans. The licence forbids redistribution via a public repository, so
the files are fetched at build time (`scripts/fetch-fonts.mjs`, hash-locked)
and never committed; Nathan chose that over making the repo private. Fallback
faces re-measured in Chrome (home CLS 0.002). The `scriptAccent` fields now
render in Zodiak italic.

**Palette.** Warm Bronze becomes a seven-tone paint strip (`--color-chip-1..7`)
plus ink, cream, paper. The axe gate caught a wrong contrast note of mine:
nothing passes AA at body size on Warm Bronze (ink 4.07, cream 3.50), so the
hero ground is Walnut and paint-chip faces skip chip 5.

**Built.** `HomeHero` (Walnut, word-rise headline, portrait, CSS fan deck),
`HomeStaci`, `PaintChips`, `TapeProcess`, `HomeWords`, rebuilt `ServiceAreaCue`
and `FinalCta` (every page), one-row header, ink footer (the dormant `.dark`
palette scoped to the footer subtree), `CtaLink` buttons as pills site-wide,
primitives in `src/styles/reid.css`, `RiseWords.astro`, `src/lib/cta.ts`.
Schema: `homePage.heroPortrait` (new, optional), `heroRotatingWords` hidden.
Light only: bootstrap never adds `.dark`, ThemeToggle removed from the header
and drawer (it re-applied a stored dark preference on mount);
`a11y-dark.spec.ts` rewritten as a light-only guard.

**Fixed on the way.** Headings without their own colour class rendered in
`--color-accent`, which `@theme inline` remaps to the pale hover surface; the
base rule now uses `--foreground`. The newsletter consent line printed "agree
to our . Unsubscribe anytime. privacy policy." and now links the phrase in
place.

**Gates.** astro check 0 errors; lint 0 errors (no new warnings); unit 455/455;
Playwright chromium 117/117 and webkit-iphone 39/39 (axe included); no
`data-sanity` in the static build; changed files prettier-clean.

**Font fetch hardened (same day).** The first staging build asked the Fontshare CSS API from a GitHub runner and got 4 of 7 faces back (all 7 from Nathan's machine, every time). Normal runs now download straight from the content-addressed CDN URLs in `fonts.lock.json` and verify the hashes; only `npm run fonts:update` touches the CSS API.

**Found, not fixed here.** `npm run dev` crashes in Vite's dependency optimizer
on clean main (own session). Parity baselines will need recapturing after merge.

## 2026-09-29: Windows dev alias fix moved to the canonical starter module (PORTS.md card 60)

The inline `fixSanityDedupeAliasOnWindows()` in `astro.config.mjs` is replaced by the starter's PORTABLE `src/lib/sanity-dedupe-alias.ts` (`fixSanityDedupeAlias()`, byte-identical, drift-gated by `sync-check`). Behaviour is the same; the module is now shared by every studio repo and adds a testable `repairSanityDedupeAlias()`. The starter's node:test spec does not run under vitest, so `src/lib/sanity-dedupe-alias.test.ts` is a Reid-local vitest translation with no PORTABLE marker. Detail in `docs/agent/stack-and-config.md`.

## 2026-09-29, `main` protected by a ruleset; auto-merge allowed

GitHub ruleset "main: PR + green CI" (id 24221660), matching the starter's: pull request required, `build` + `test` + `lighthouse` required, no bypass actors, no deletion or force-push (the starter requires only `build` + `test`). "Allow auto-merge" is now on, so `gh pr merge --auto` works (it could not before: with no required checks GitHub had nothing to wait on and refused with "Pull request is in unstable status"). Nothing pushes to `main` from a workflow, and the Dependabot auto-merge already waits for every check, so neither breaks. OPERATIONS.md and deployment.md now describe the PR flow instead of `git push origin main`.

## 2026-09-29, `npm run dev` crash on Windows fixed

`astro dev` exited within a minute with `Error during dependency optimization: Build failed with 364 errors: [MISSING_EXPORT] "DocumentStatus" is not exported by "node_modules/sanity/package.json"`. The leading guess (the workerd environment's optimizer crawling `/studio`) was wrong. The real cause is @sanity/astro's dev-only `sanity:module-dedupe` Vite plugin (3.4.2, still in 3.5.1): it aliases `sanity` and `styled-components` to their package folders using `.replace(/\/package\.json$/, '')`, which does nothing to a Windows backslash path, so the alias pointed at the package.json file. `npm run build` never loads the plugin. Fix: `fixSanityDedupeAliasOnWindows()` in `astro.config.mjs`, a `post` config hook that strips the stray `\package.json` from those alias entries. The upstream off switch (`SANITY_ASTRO_DISABLE_MODULE_DEDUPE`) was tried first and rejected: the Studio then failed to hydrate on `react-compiler-runtime`. Evidence: with the fix, dev served `/`, `/about/` and `/studio/` for 5+ minutes on a clean `npm ci` (one styled-components, one sanity, one React module in the browser); `dist/client` is byte-identical to origin/main's build (550 files) and still has one styled-components chunk. Detail in `docs/agent/stack-and-config.md`. The same regex ships in every studio project on @sanity/astro; tracked in the vault gotcha `sanity-astro-dev-alias-breaks-on-windows`.

## 2026-09-29: Wayfair Professional link replaced

The old `wayfair.com/professional/` link in "Grow your studio" (trade sourcing) was dead. Nathan found the current page; it is now `https://www.wayfair.com/v/business_account/application/pico` (ad-tracking parameters stripped, checked in a browser: "Wayfair Professional - Join Today!"). Patched in Sanity (`studioPlaybook`, one field, revision-pinned) and in `scripts/seed-studio-playbook.mjs` so a reseed keeps it.

## 2026-09-29: Dependabot #32 audited and kept; the locked set is now ignored

Branch `claude/dependabot-lock-set`, off staging. No package versions changed.

**What happened.** Dependabot's 2026-09-06 minor-and-patch group (#32, `2facf2b`
on `main`, merged into staging as `8d9bbd4`) moved packages that belong to
version-locked sets: `react`/`react-dom`/`react-is` 19.2.7 to 19.2.8 and
`styled-components` 6.4.3 to 6.5.3 (members of the Sanity set), and
`@astrojs/cloudflare` 14.2.4 to 14.3.0 (half of the adapter/wrangler pair), plus
`astro` 7.2.9 to 7.3.1 and unrelated patches. `dependabot.yml` ignored only
`sanity`, `@sanity/*` and `sanity-plugin-*`, so the react trio and
styled-components were never covered, and the group went green because a broken
styled-components context builds and tests clean.

**Decision: keep the bump.** Evidence, on a fresh `npm ci` of staging:

- Peer ranges all satisfied: `sanity` 6.9.1 peers `react ^19.2.2` and
  `styled-components ^6.1.15`; `@sanity/ui` 3.5.4 peers `styled-components ^5.2 || ^6`;
  `@sanity/visual-editing` 5.7.3 peers `react ^19.2`, `styled-components ^6.1`;
  `@sanity/astro` 3.4.2 peers `styled-components ^6.1.19`; adapter 14.3.0 peers
  `astro ^7.2.0` and `wrangler ^4.125.0` (installed 7.3.1 and 4.129.0).
- One copy on disk of `styled-components` 6.5.3, `@sanity/ui` 3.5.4, `react` and
  `react-dom` 19.2.8. `react-is` has the usual two nested 16.13.1 copies under
  `prop-types` and `hoist-non-react-statics`, which never touch the theme context.
- `npm run build` exit 0; exactly one bundle file carries the styled-components
  `errors.md` path and `data-styled-version` (`6.5.3`), and it is the same file
  holding the `@sanity/ui` theme context. `npm run check` 0 errors, `npm run
test:unit` 455/455.
- `dist/server/wrangler.json`: no `legacy_env`; `compatibility_date` 2026-05-26
  and the flags come straight from our `wrangler.jsonc`. 14.3.0's changes
  (concurrent incremental builds, a `finalize()` helper, a dev-server include fix)
  touch nothing this config uses.
- Under `npm run preview` the built Worker serves `/studio/`, which mounts with a
  single styled-components sheet at 6.5.3 and no runtime errors. The only console
  errors are CORS on `users/me`, because `localhost:8787` is not an allowed
  origin, so the signed-in desk could not be reached locally. That click-through
  is a PENDING item on staging.

Reverting would have meant a hand-made lockfile downgrade for no measured
problem, and 19.2.8 / 6.5.3 were already what `main` had carried since
#32 merged.

**The guard.** `dependabot.yml` now also ignores `react`, `react-dom`,
`react-is`, `styled-components`, `@astrojs/cloudflare` and `wrangler`, each
commented with why. The cost is no automatic patch PRs for them, so run
`npm audit` whenever the set moves. `astro` stays automatic: a minor that outruns
the adapter's peer range fails loudly in CI. CLAUDE.md and docs/agent/sanity.md
say so; their version numbers had already been corrected earlier the same day.

## 2026-09-29, follow-ups: share links on detail pages, Studio deep links, parity baselines

Branch `claude/reid-followups`, three items from `docs/PENDING.md`.

**"Copy share link" 404 on a project, journal post or guide.** The action
built `/preview/portfolio/<slug>` (and the journal / guide twins), and the
preview route drew only page singletons and custom pages, so the link opened
"No document found" (production answered exactly that for all three on
2026-09-29). Chose to TEACH THE ROUTE rather than hide the action, because the
detail pages' markup could be reused cleanly: each page body moved, unchanged,
into `src/components/detail/{ProjectDetail,JournalEntryDetail,GuideDetail}.astro`,
and the live `[slug].astro` pages keep only static paths, SEO, JSON-LD and the
share card. Proven render-neutral with the parity harness on a build with every
section switched on (a temporary, uncommitted `getSectionVisibility` override),
so the six detail pages were actually built and compared: 27/27 PASS. The
queries gained an optional client (`getProjectBySlug`, `getJournalEntryBySlug`,
`getLeadMagnet`, the last with `includeUnpublished` for the preview only).

The second half is the list. `src/sanity/preview-routes.ts` is now the one map
of what `/preview/[...slug]` can draw, read by the route, `resolve.ts`, the share
action (`shareWhenPreviewable` in `editorActions.ts`, which wraps the PORTABLE
action without editing it), the page navigator and PreviewLayout's click
interceptor. It replaced three hand-kept copies. The quiz, the calculator and an
address-less guide no longer offer a share link that would 404. Presentation now
opens a project, post or guide on its own preview.

Two preview-only bugs surfaced by rendering the detail pages in the preview, both
fixed: the `.img-curtain` photo wipe stayed shut (PreviewLayout has no reveal
observer; it now forces the end state like `[data-reveal]`), and the reading
time read "68 min" for a 4-minute post because stega's U+FEFF counts as `\s`
(`reading-time.ts` now strips the run first; unit test added).

Evidence under `npm run preview` with the fingerprint cookie computed locally
from `.dev.vars`: all six detail previews 200 with their real h1,
`data-draft="0"` without the cookie and `"1"` with it; a made-up slug and
`/preview/quiz` answer the plain-text 404. Chromium screenshots at 1280 and 375
show no console errors or horizontal overflow (the preview shell has no dark
mode by design; the live pages' dark mode is unchanged markup, parity-proven).

**Studio deep links 404.** On a static site `@sanity/astro` serves the Studio in
hash mode: `/studio/` is one prerendered page and screens live after the `#`. A
path-style link (`/studio/structure/pages`, `/studio/media`) answered the site's 404. `public/_redirects` now proxies `/studio/* /studio/ 200` (the adapter appends
editor redirects after it), and `src/sanity/lib/studio-deep-link.ts`, called at
the top of `sanity.config.ts`, rewrites the address to `/studio/#/<path>` before
the Studio builds its history. SSR for the Studio (`studioRouterHistory:
'browser'`) was rejected because SSR responses get no `_headers`, so the Studio
would lose its CSP. Under `npm run preview`: `/studio/media`,
`/studio/structure/pages`, `/studio/presentation` and an intent URL answer 200
with the `/studio/*` CSP; a random path still 404s with the public CSP; chromium
lands on `/studio/#/media` etc. with the Studio mounted and only localhost CORS
errors in the console.

**Parity baselines recaptured.** Stale since 2026-08-28; the old set scored
10/20 against a production-like build of this branch. Measured diffs: the
favicon, manifest and Sanity-preconnect links on 9 pages, the empty `{}` FAQ and
services JSON-LD from the old swallowed read (FAQ now has 19 questions), the 404
share image, and the `/studio` island uid. (The commit message of the baseline
commit also names the availability pill and the MobileNav island from the older
PENDING notes; neither appeared in the measured diff.) Recaptured once, in its own commit, from a clean build with
`PUBLIC_GA_ID=G-YSVYFME1FT` set (the production Workers Build sets it; CI and
the local `.env` do not, which is why the rule is written down): 21 routes,
`/search` new. Two further clean builds with the same variable: 21/21 PASS both
times. A build WITHOUT the variable scores 11/21, and every diff line is a
removed line of the GA snippet on the 10 real content pages, nothing added,
which is the documented reason to compare with the variable set.

## 2026-09-29, tier-1 correctness: build reads fail loud, preview cookie checked, MobileNav in the HTML

Four starter cards ported, plus two hygiene fixes and a docs sweep.

**Cards 55 + 56, build reads.** `src/lib/sanity.ts` had `useCdn: !readToken`
with a comment claiming the CDN rejects a token; it does not, so every local
build with the token in `.env` read the uncached API. It is now `useCdn: true`
on the build client (the draft client keeps `false`). Every helper in
`queries.ts` now reads through a new `sanityFetch()`, which retries twice and
throws in a production build, and all 62 page-level `.catch(() => null / [])`
on static routes (24 route files plus BaseLayout's `getNavPages`) are gone,
because they swallowed exactly that throw. Measured: `origin/main` built green
with a bogus `PUBLIC_SANITY_PROJECT_ID` and shipped 19 empty pages; this branch
exits 1 with `[sanity] fetch failed during a production build: Error:
Unauthorized - Session does not match project host`. Absent documents are not
errors: a normal build is parity-identical outside the MobileNav change below,
coming-soon pages included. The four dynamic routes now throw in PROD when a
listed slug reads back empty, instead of publishing it as a redirect. Kept on
purpose: the catches in `src/pages/preview/**` (live requests), and
`Footer.astro`'s, which now rethrows when `Astro.isPrerendered` so it only
degrades inside a live preview.

**Card 57, preview cookie.** `/preview/[...slug]` and `/preview/live` asked
`cookies.has(perspectiveCookieName)`, so any value unlocked drafts. Both now
call `isStudioPreview()`, which existed and was never called. On `wrangler dev`:
no cookie, `true`, `drafts` and a forged 64-hex value all get 403 on
`/preview/live` and `data-draft="0"` on `/preview/about`; the real fingerprint
gets 200 `text/event-stream` and `data-draft="1"`. The enable route already
wrote `previewCookieValue()`, so editors are not locked out.

**Card 52, MobileNav.** `client:only="react"` became `client:idle`; the closed
Sheet server-renders its trigger, so the hamburger is in every page's HTML. The
false "Radix can't SSR" rule is corrected in `components.md` and
`performance.md`. Parity: 9 pages changed, every changed line the island gaining
its server-rendered button (props attribute byte-identical). Drawer checked at
375px light and dark: focus moves in, 12 Tabs stay in, Escape returns focus to
the trigger, console clean.

**Hygiene.** `.gitattributes` (`* text=auto eol=lf`, from the starter; the
index already held no CRLF, so renormalizing is a no-op). Tailwind
`@source not` for `scripts/.parity` and `docs/` at the top of `globals.css`:
the site stylesheet went from 121,684 to 117,984 bytes (gzip 21,329 to
20,701): roughly 40 utility selectors (`bg-gray-50`, `text-indigo-600`,
`bg-bg` and the like) that only docs or old baselines named. Each dropped one
was checked against `src/`; where `src/` uses it, it is only under a variant
prefix (`focus-visible:ring-offset-2`), which still generates.

**Docs.** Version pins corrected to the lockfile (astro 7.3.1, adapter 14.3.0,
wrangler ~4.129.0, react 19.2.8, styled-components 6.5.3). PENDING's
`SANITY_AUTH_TOKEN`, `SITE_URL` and DNS-cutover items moved to closed (all
three were already true), and "still Squarespace / before cutover" wording
fixed in `deployment.md`, `OPERATIONS.md` and `CLAUDE.md`.

## 2026-09-29, the Studio editor-experience layer (branch `claude/studio-editor`)

Eight additions aimed at Staci, none of which changes a live page (parity 20/20
against a pristine-build snapshot). Detail and file map: docs/agent/sanity.md,
"Editor experience layer".

- **Search weights** (starter card 34) on the thirteen content types.
- **Copy share link** (card 19): a one-hour, no-login link to a draft, from the
  publish menu and from the Presentation page list. It goes through the
  unchanged `/api/draft-mode/enable`, so its cookie is the same server
  fingerprint the card 57 check accepts.
- **Check this page...** (card 25): alt text, empty sections, odd internal
  links; never blocks Publish. Reid's config derives a "Main content" unit from
  the schema so the photo-heavy tabs (project gallery, journal body) are checked.
- **Undo / Redo** (card 27) in the publish menu and on Ctrl+Z outside text boxes.
- **Grouped "+ Add section" menu** (card 17's missing piece) on all fourteen
  builder arrays, in the form and in the canvas. List view only: the picture
  grid waits for real published library blocks to screenshot (PENDING.md).
- **"+ New" starting layouts**: Service page, Neighborhood page, Project story.
- **Empty-section coaching** in the preview only: a dashed "Nothing here yet"
  note replaces an untouched library block.
- **Releases tool off.**

Six canonical files came over byte-identical (sync-check 31 SAME):
shareDraftLink.tsx, page-checks.ts, checkPage.tsx, pageOps.ts, undoRedo.ts,
UndoRedo.tsx. The two canonical node:test suites are vitest ports. The publish
menu helpers are appended by one function, `withEditorActions`
(`src/sanity/editorActions.ts`), so the resolver keeps only Reid's own rules.

## 2026-09-29, announcements, site search, Studio traffic panel, weekly link report

Four features on branch `claude/site-features`, one workstream of five run in
parallel.

**Announcements.** New `announcement` document (Studio > Announcements): a bar or a
popup, calm / warm / urgent, show-from and show-until, every page or only/except
the pages Staci picks (page references, not typed slugs), optional `navLink`.
Rendered by `Announcements.astro` from BaseLayout, above the sticky header, and
nothing at all when none applies: `npm run parity` was 20/20 against a pristine
`origin/main` build. Dates are decided at build time and the Studio field help
says so; only a bar's expiry also runs in the browser, because that can only hide.
Dismiss is per visitor, keyed to the wording.

**Search.** Pagefind 1.5.2 (the one new dependency), run as `postbuild` against
`dist/client`; BaseLayout marks `<main data-pagefind-body>` on indexable pages
only. `/search` is a hand-built UI over Pagefind's JS API with a header icon
(desktop strip and mobile row) and a working search box on the 404, which used to
say there was no search. Real query, real result: `consultation` returns the
Process, Contact, FAQ, Home and Services pages with the match highlighted.

**Site stats.** A Studio tool + `/api/stats`. Unlike WCP and presacademy, this
site is a Cloudflare zone, so it reads real page views and daily visitors
(`httpRequests1dGroups`) instead of Worker requests, with a comparison to the 28
days before. The endpoint checks the preview cookie by VALUE. Shows "not set up
yet" until Nathan creates the `CF_ANALYTICS_TOKEN` secret.

**Link health (card 42).** `scripts/check-live-links.mjs` + `link-health.yml`, a
deliberate fork: the canonical sweep probed 222 image-CDN links and never saw
`affiliateUrl`. This copy walks every published document. First real run: 10
links, 1 reported gone (Wayfair trade page, unconfirmed), 3 refusing scripts.

Also: the parity normalizer gained rule 5 (island uid, Astro 7.3), and `search` and
`pagefind` became reserved page slugs.

## 2026-09-29, tier-2 hardening: full CSP, font fallbacks, deferred hero slides, icon set, redirects on rename

**Content-Security-Policy.** `public/_headers` now ships a full policy instead of
`frame-ancestors` alone, as three path-scoped rules: a tight one for the public site,
the Studio's own grants on `/studio/*` (detaching the public one, since Cloudflare
merges matching rules and the browser enforces every CSP it gets), and `/_astro/*`
detaching the CSP while owning the immutable Cache-Control. Verified with a sweep
script under `wrangler dev`: 9 public routes on localhost and again on the production
hostname (requests routed to the local build, so the host-gated GA4 tag really
fires; collection hits aborted after CSP allowed them), the Calendly iframe opened,
and `/studio/` loaded to the sign-in screen with Sanity's real CORS. The sweep's first
run caught 27 violations: this GA4 property also posts every hit to
`www.google.com/g/collect`. After the fix, zero. Three findings along the way:
a second `/_astro/*` rule wiped the adapter's immutable cache; `upgrade-insecure-requests`
broke click navigation under `npm run preview` (a 307 to `http://127.0.0.1` got
rewritten to https) and was dropped; and the SSR `/preview/**` routes get no
`_headers` at all (PENDING). `'wasm-unsafe-eval'` is in for the site-features
branch's Pagefind search, verified against that branch's build: `/search` returns
results with it and throws "Failed to load the Pagefind WASM" without it.

**Fonts.** Metric-matched fallback faces for Cormorant Garamond (Georgia, and a
Times New Roman / Liberation Serif family), Pinyon Script (Georgia Italic / TNR
Italic) and Source Sans 3 (Arial, presacademy's numbers). Measured, fonts held 3s on
a 412px phone: font-swap CLS on `/services` 0.027 to 0.0006, `/` 0.0025 to 0.0007,
`/process` 0.0002 to 0. Lighthouse mobile `/services` CLS 0.027 to 0.0006. The home
page stays at 0.033 on Lighthouse: that is the hero's rotating word, not the fonts
(PENDING). A `?url` font preload was built, measured (LCP about +250ms, it competed
with the hero photo) and removed; the note in BaseLayout says why. Added a
`cdn.sanity.io` preconnect.

**Hero slideshow and Lenis.** Slides after the first render through SanityImage's
new `defer` prop and get their URLs 800ms after `load`: on Lighthouse mobile the six
extra slides (about 225KB) used to start at 1.7s beside the LCP photo and now start
at 4.6s. Lenis runs on wheel devices only (fine pointer, 1024px+); home TBT on
Lighthouse mobile went from a 618ms median to 480ms. The navigation scroll reset is
unchanged, and the new `tests/scroll-reset.spec.ts` pins top-on-click and
restore-on-Back on both a mouse desktop and a touch phone.

**Icon set (PORTS.md card 47).** The canonical `scripts/generate-favicons.mjs`
(`npm run favicon`) renders favicon.ico, apple-touch-icon, icon-192/512 and
site.webmanifest from `favicon.svg`, with a minimal `brand/brand.config.json`.
The mark's plate became a rounded tile (was a disc) so touch icons are opaque.

**Redirects on rename (PORTS.md card 22).** `redirect` type, the canonical Publish
wrapper, the build-time `redirects` map; plus a Reid-only guard that drops a redirect
from an address a published page lives at now (the rename-and-back loop). Verified
the pipeline with a temporary entry: `_redirects` got both slash forms, wrangler
answered 301 and carried the query string, and the sitemap did not list it.

## 2026-09-29, share cards redesigned, and drawn by every build

The old cards were a plain linen rectangle reading "Reid Design LLC" in a fallback
system serif (Pango asks fontconfig for Cormorant Garamond by name, and fontconfig
never sees node_modules: starter PORTS.md card 46), with a tagline that carried an
em-dash straight out of an seoTitle. They were rendered by hand and committed, so a
project Staci published got a card only when Nathan re-ran `og:pages`, and
BaseLayout's "falls back to og-default.png" comment was never true: a missing file
was simply a broken share image. The 404's og:image pointed at `/og/404.png`, which
never existed.

Four concepts were rendered with Staci's own photos and the real faces; Nathan chose
**D, "arch window"**: linen ground, one photo in an arch (her arched mirrors recur
through her rooms; her logo is a ring), an optional second photo in a small circle,
the full logo, a bronze rule, the title in Cormorant Garamond 500 and a small caps
line in Source Sans 3. The logo masks are rebuilt from the source JPG without the
grey watercolour wash (`scripts/generate-og-logo.mjs`).

Now every BaseLayout page gets a card on every build. BaseLayout points og:image at
`/og/<route>.png` and writes a card spec into the page; `src/integrations/og-cards.ts`
draws the PNGs at `astro:build:done`, strips the specs, and fails the build if any
`/og/` og:image has no file (a card that fails to draw gets `siteSettings.seoImage`
or `og-default.png` copied into its place first). Project and journal detail pages
stopped passing their raw photo and get a card. `siteSettings.seoImage` no longer
overrides the cards; it only replaces the fallback. Titles prefer the hero headline,
drop a "Reid Design" suffix, and turn an em-dash into a comma with a warning rather
than failing Staci's deploy. `public/og/*.png`, `scripts/generate-og-pages.mjs`,
`scripts/lib/render-og.mjs` and `npm run og:pages` are gone; `npm run og:cards`
previews or redraws. Parity: 19/20 routes byte-identical; the 404's og:image moved
from the non-existent `/og/404.png` to `/og-default.png`.

The build draws with **satori 0.33.5 + @resvg/resvg-js 2.6.2**, which Nathan approved
and installed exact-pinned together with `@fontsource/source-sans-3` 5.3.0 (satori reads
no WOFF2 and no variable fonts, so Source Sans 3 600 needs the static .woff). No browser,
so Cloudflare Workers Builds can draw the cards; resvg's prebuilt
`@resvg/resvg-js-linux-x64-gnu` is in the lockfile. Chromium stays as a local review
renderer (`OG_RENDERER=chromium`). To make the two identical, the title's line breaks are
computed once from Cormorant's measured advance widths (a balance-style search) instead of
each renderer wrapping its own way, and satori's kicker uses no-break spaces so its word
gaps get the same tracking as Chromium's.

## 2026-09-28, analytics ported to the starter's Analytics.astro; privacy page tells the truth

The full starter card-54 port. `src/components/Analytics.astro`,
`analytics/{GoogleAnalytics,CloudflareBeacon}.astro` and `src/lib/analytics-config.ts`
come in as PORTABLE files and replace BaseLayout's inline GA + beacon blocks. The
variable is renamed `PUBLIC_GA_MEASUREMENT_ID` to `PUBLIC_GA_ID` (the new one was
added to the production Workers Build trigger BEFORE the merge, so GA never went
dark; the old one was removed only after a verified live hit). gtag.js now loads at
idle after the load event, outside LCP.

The canonical component had no localhost guard, so porting it as-is would have
reopened the 470-fake-session leak. The guard went UP into the starter first (card
58, starter PR #34): it keys off `Astro.site`, so Reid needs no config, and fails
open when `site` is unset.

**The privacy page was false.** The Sanity `privacyPage` body said "There is no
Google Analytics… Cloudflare Web Analytics provides basic traffic numbers without
cookies" while GA4 was live and setting `_ga` cookies, and no Cloudflare beacon
shipped at all. `/privacy` now renders a "How traffic is measured" section derived
from `analytics-config.ts` after either body (styled to match whichever rendered),
and the Sanity paragraph was rewritten (Nathan approved the wording) with
`lastUpdated` moved to 2026-09-28. The static fallback's stale Cloudflare bullet went
too. Never put analytics wording into Sanity again: it cannot follow the config.

## 2026-09-28, canonical drift pulled forward (CI green again)

CI's `sync-check` gate went red on `scripts/sync-check.mjs` and
`src/lib/preview-navigation.ts` with no change on this side: both copies were
byte-identical to older starter commits (`751d023`, `0376fa6`), and the starter
had since moved to `0170440` and `01215db`. Pulled both forward (identical on
the starter's `main` and `staging`, so staging CI agrees). The navigation one is
a real fix, not just plumbing: on a deployed Studio `params.preview` is an
ABSOLUTE url while every row href is root-relative, so the bounce machine never
saw its target and page switches took two clicks again. The helper
(`toPreviewPath`) lives in the canonical file, but the fix only lands through
the three `PreviewNavigator.tsx` edits (not canonical), ported by hand along
with the starter's two new tests. The row highlight loses its `endsWith`
workaround, which was the same mismatch patched in one place.

Because the drift gate runs first and short-circuits the rest of the build
job, every later CI step (audit, typegen staleness, astro check, lint, format,
vitest, build, links) had been SKIPPED, not passed, since the starter moved.
All were run locally for this change: sync-check 21/21 against both starter
branches, vitest 264/264, Playwright 144/144, parity 20/20, links clean.

## 2026-09-28: GA4 localhost guard, hidden sections out of the sitemap

A report that GA4 was "missing" on /portfolio/, /journal/ and seven more pages
turned out to be the section-visibility redirect stubs: nine flags in
`siteSettings.sectionVisibility` have been `false` since 2026-06-11, so those
routes build as 275-byte meta-refresh stubs that never render BaseLayout. GA
was fine. Two real problems came out of the check instead.

**Localhost hits.** GA4 property 542115376 holds 236 (2026-07-28) and 234
(2026-08-27) one-pageview `localhost` sessions, the days the Playwright suites
landed and the full-stack port ran. CI never sets the id; a developer `.env`
did. The snippet now checks `location.hostname` against the production hosts
before doing anything, and builds the gtag.js `<script>` in JS instead of
printing it, so off-production nothing downloads (this also keeps Zaraz from
rewriting the tag). Timing is unchanged (still loads from the head), and the
variable keeps its name so the Workers Builds setting is untouched. A new smoke
test fails against the old layout with the id built in and passes against the
new one. Deliberately NOT the full port to the starter's `Analytics.astro`: that
renames the variable, which has to be coordinated with the Workers Builds
dashboard, and it is its own piece of work.

**Sitemap.** The ten stubs were in sitemap-0.xml. `astro.config.mjs` now reads
the visibility flags from Sanity at config time and filters with
`isHiddenSectionPath()` (new, unit-tested, in `src/lib/sectionVisibility.ts`).
Parity baselines re-captured: they had drifted since the Astro 7.3.1 bump, so a
same-sitting baseline from HEAD was taken first to prove the only diff was the
GA block on the nine BaseLayout pages.

## 2026-08-28, the modern stack: Astro 7, Sanity 6.4, one package, live preview

The upgrade the starter's PORTS.md card 17 rollout plan called for, done in one
gated session against `ncs-astro-sanity-starter@82579e1` as the reference shape.
Five phases, each with its own gate.

**Astro 6.3.8 to 7.2.9**, `@astrojs/cloudflare` 13.5.5 to an exact 14.2.4, and
`wrangler` pinned `~4.110.0`. `scripts/with-workerd.mjs` stopped being an unwired
safety net and is now what `npm run build` runs. Config landmines cleared in the
same pass: `session: false` (adapter 14 was declaring a `SESSION` KV binding with
no namespace id, which fails a deploy), `nodejs_compat` added, and
`not_found_handling: "404-page"` REMOVED, because with it set Cloudflare answers
navigation requests that miss the asset store from the static 404 page without
ever invoking the Worker, which 404s every SSR route for real browsers while
`curl` sees them working. The `"overrides": { "vite": "^7" }` entry had to go:
Astro 7 peers vite ^8, and held at 7.3.3 the build died on "Could not find the
prerender entry point in the build output. This is likely a bug in Astro", which
was a downgraded vite wearing a confusing error message.

Parity across the upgrade came out to exactly the four known Astro 7 churn
classes and nothing else, proven by masking each class and re-diffing to zero
residual across all nine rendered pages: the generator meta string, the random
`<astro-island uid>`, inline script and style BODIES (vite 8's minifier renames
locals and prefers backticks and comma sequences over esbuild's output), and
text-node leading/trailing whitespace, which Astro 7 trims. Baselines re-captured
and verified stable across a second build.

**The nested `studio/` package is gone.** Folded into this one on the Sanity 6.4
pin set (`sanity` 6.4.0, `@sanity/ui` 3.3.5, `styled-components` 6.4.3,
`@sanity/client` 7.23.0, the react trio exact at 19.2.7, plus `overrides` for
`sanity-plugin-utils` and `@sanity/visual-editing`, which a plain dependency pin
is proven insufficient for). Lockfile and `node_modules` were deleted and
re-resolved clean, because a stale lockfile hides an override fix. The Studio is
now embedded at `/studio` through `@sanity/astro` and rebuilds with every deploy,
which removes the entire class of bug the old "run `studio:deploy` after ANY
schema change" rule existed to prevent, along with the rule. `sanity.cli.ts` lost
its `studioHost` so a stray `sanity deploy` cannot recreate the split.
`sanity-plugin-iframe-pane` was dropped with it: it wants `@sanity/ui` by caret,
which floats off the pinned 3.3.5, and its read-only iframe of the last deploy is
strictly worse than a live draft preview. All the custom Studio work from July
survives intact: the soft-delete Archive/Restore/DeleteForever actions, the
document badges, the character-count input, the guide and playbook panels.

The clean re-resolve floated two carets that moved rendered markup, both
confirmed upstream rather than ours: `sonner` 2.0.7 to 2.0.8 adds
`data-react-aria-top-layer` to the Toaster, and `@radix-ui/react-accordion`
1.2.12 to 1.2.20 stopped emitting `aria-controls` on disclosure triggers. The
second was checked in a real browser, after hydration, open and closed, before
being accepted; see `docs/PENDING.md` for the reasoning and the axe result.

**The live-preview stack**, ported from the starter and adapted to this site's
three page shapes. The eight builder singletons and custom `page` docs preview at
full fidelity through their REAL renderers, so the preview cannot drift from the
page; the five bespoke singletons preview their editable surface with a note
saying the middle is drawn in code. `src/lib/queries.ts` grew an optional client
argument per page query rather than a second copy of the GROQ, so preview and
live read the same strings. Verified end to end against a real `wrangler dev`:
401 on a bad preview secret, 302 and a perspective cookie on a real one minted
through `@sanity/preview-url-secret/create-secret`, `/preview/live` 403 without
the cookie and 200 `text/event-stream` with it, and draft-aware rendering with
stega markers present.

**In-canvas section controls.** Every rendered section carries a `data-sanity`
attribute so the visual-editing overlay outlines it as an array item with insert,
duplicate, remove and drag-to-reorder. Two array field names here, `pageBuilder`
and `additionalSections`, so the renderers take the field explicitly. The wrapper
is a `<Fragment>` when no preview document is passed, which is why the static
build is byte-identical with the feature installed, and parity is the standing
gate on that. Verified live: the rendered attribute count matches a GROQ count of
the array on three pages.

Gate results: build green, `npm run parity compare` 20/20 twice after
re-capture, 81 unit tests, 140 Playwright tests, `sync-check` 6/6 SAME (the
marked `loadEnv.mjs` was pulled forward from the starter in the same session),
one `@sanity/ui` and one `styled-components` on disk and in the bundle, typegen
byte-stable across runs, and `wrangler dev` serving every static route, a real
404 on a miss, `/studio/` mounting its React shell in a browser, and every
preview route. What is NOT verified and is queued for Nathan: the signed-in
Studio desk, which needs `sanity cors add` first.

_Last updated: June 12, 2026: **Starter-template hardening backfill.** The reusable starter forked from this site went through a 64-finding audit; the fixes that apply here were ported back in one commit (`49a779a`). Perf: `getSiteSettings()` is now memoized in a module-level promise (one Sanity request per build instead of ~20; also collapses the double-calls in `journal/[slug].astro` and `guides/[slug].astro`), and the privacy + contact fallback rich text render through a new build-time `PortableTextStatic.astro` instead of shipping the React Portable Text island. SEO: journal RSS feed at `/journal/rss.xml` (`@astrojs/rss`, respects the showJournal gate; empty until entries are published, matching the index) + `rel=alternate` autodiscovery in BaseLayout; journal posts emit `og:type article` with `article:published_time`/`article:author` via new `ogType`/`ogArticle` BaseLayout props. A11y: the FeaturedWork/FeaturedJournal companion-row anchors got their focus rings back (`focus-visible:ring-2 ring-ring ring-offset-2`; they had `outline-none` with no replacement, a WCAG 2.4.7 miss), headingless GalleryGrid/VideoEmbed sections get fallback `aria-label`s, and the video iframe `allow` policy now includes `fullscreen`. Editor: `ctaBlock.internalLink` can target custom `page` docs (CtaLink resolves them to `/<slug>`); studio redeployed after the schema change. DX: `.github/workflows/ci.yml` runs npm ci + typegen + astro build + studio build on push/PR (public Sanity ids inlined, no secrets), `npm run check` chains the same gate locally, and the duplicated hand-rolled `loadEnv()` in generate-og-pages/generate-llms-full moved to a shared `scripts/lib/loadEnv.mjs` that fixes the inline-comment parse bug. `<html lang>` now reads from `site.ts`. NOT ported on purpose: the starter's generic `businessType` schema field (InteriorDesigner is correct here), robots.txt endpoint (the static file already carries the right domain), and placeholder-geo omission (real Plainfield values are guaranteed). **Vendored UI component stack** (`88095ab`), mirroring the starter wiring: `components.json` style `radix-nova` → `radix-vega` (marketing spacing; affects future `npx shadcn add` only) + the `@fulldev` registry; Starwind UI Astro-native primitives vendored under `src/components/starwind/` (accordion, tabs, dialog, dropdown) with a trimmed `src/styles/starwind.css` imported after globals.css and 11 new semantic tokens (`--primary-accent`, `--secondary-accent`, info/success/warning/error pairs, `--outline`) added to `:root`/`.dark` harmonized to the Warm Bronze palette; the Magic UI components in `ui/` (animated-beam, bento-grid, spotlight) had hardcoded colors swapped for semantic tokens (currently unused on pages, so visually inert; marquee was already clean); PrimeReact 10.9.8 wired as an UNSTYLED escape hatch under `src/components/primereact/` (provider wrapper + Tailwind passthrough baseline; nothing imports it, zero bundle impact). New `docs/agent/component-sources.md` is the sourcing guide for future sessions: approved copy-in sources, the token-remap cheat sheet, the static-vs-island checklist, and the heavyweight verdicts (Mantine/Chakra/Ant rejected for per-island providers + parallel theme systems). New deps: tailwind-variants, @tabler/icons (vanilla SVGs for Starwind), primereact, typescript (dev). Earlier: June 11, 2026: **Reverted Astro 6.4.6 → 6.3.8 (image build regression).** The 6.4.6 bump (with `@astrojs/cloudflare` 13.7.0, `@astrojs/react` 5.0.7) broke every Cloudflare build from `391876e` onward. Under `imageService: 'compile'`, a local image consumed only through `getImage()`, the theme-swap header/footer logos, which feed `getImage` for webp variants but never render their original PNG, no longer gets its original emitted to `dist/_astro/`, so Astro's build-time optimizer (`loadImage` in `assets/build/generate.js`) throws `ENOENT` opening `dist/_astro/logo-*.png` and the build dies in the "generating optimized images" step. Reproduced on a clean local build (cross-platform: same failure on Linux CI and Windows). Reverting `astro`→6.3.8, `@astrojs/cloudflare`→13.5.5, `@astrojs/react`→5.0.5 (the last-green set from `ea39767`) builds green with all 10 logo webps generated. The "Build verified green" claim on the 6.4.6 note below was a warm `node_modules/.astro` cache false positive, a clean build (what CI runs) fails every time. **Do not re-bump Astro past 6.3.8 until the upstream getImage/compile-service regression is fixed; verify any retry with a cleared `node_modules/.astro` cache.** **Locality centralized + made editable.** The home-base "Plainfield, IN / Greater Indianapolis" strings were duplicated across the footer and the LocalBusiness/serviceList JSON-LD. Added `city` / `state` / `serviceRegion` to the `businessInfo` singleton (one source of truth), coalesced into `getSiteSettings`, and threaded through `Footer.astro` (location line) and `schemas.ts` (`addressLocality`/`addressRegion` on LocalBusiness, `areaServed` on serviceList via a new optional `serviceListSchema(services, areaServed)` param passed from `services.astro`). All consumers use a stable `Plainfield`/`IN`/`Greater Indianapolis` code fallback, so the rendered output + structured data are byte-identical until Staci changes the fields (seeded with the current values via `setIfMissing`; field descriptions warn it must match the Google Business Profile for NAP consistency). Verified in-browser: footer unchanged, JSON-LD `addressLocality`="Plainfield"/`addressRegion`="IN". The only locality reference left static is the print-stylesheet pseudo-element (CSS can't read Sanity). `editor-vs-hardcoded.md` updated to move locality from "intentional hardcoded" to editor-driven. **Astro 6.3.8 → 6.4.6** (minor), plus `@astrojs/cloudflare` 13.5.5 → 13.7.0 and `@astrojs/react` 5.0.5 → 5.0.7; `@astrojs/mdx` left on v5 (its v6 is a major, not needed for the astro minor). Build verified green. Note: an already-running `astro dev` server throws "require is not defined" after the adapter is swapped under it; restart the dev server (the production build is unaffected). Also nudged the footer: in the sparse 3-up row the brand logo now top-aligns with the Studio / Get-in-touch column titles (dropped the `md:self-center` so it inherits the row's `items-start`). **Footer graceful collapse.** When section-visibility toggles leave only two or three footer columns, the even grid stranded them with a big empty gap. `Footer.astro` now switches (at `brandInline = colCount <= 3`) to a balanced "nav | brand | contact" flex row, pulling the brand signature up from its own centered row into the column row so a sparse footer fills the width. Extracted the logo + tagline into `FooterBrand.astro` so it can render in either spot without duplication. 4+ columns keep the grid + centered logo below (unchanged). Verified in-browser at the live all-sections-off config. **Sanity Studio upgraded v5 → v6 (latest).** Bumped `studio/` to `sanity@6.0.0`, `@sanity/vision@6` (was v4), `@sanity/orderable-document-list@2`, `@sanity/icons@3.7.4`, `react`/`react-dom@19.2.7`, `@sanity/eslint-config-studio@6`, and the third-party plugins (media/iframe-pane/unsplash) to their latest patches; all already declared `^6.0.0-0` peer support. Verified before deploying: `sanity build` (studio) green, `npm run typegen` (v6 schema extract + typegen, 82 types) green, `npm run build` (Astro site consuming the regenerated `sanity.types.ts`) green, then `npm run studio:deploy`, which this time reported **no local-vs-runtime version-mismatch warning** (the 5.28-vs-5.31.1 warning is resolved; local + auto-update runtime now both on 6.x). Schemas use the stable `defineType`/`defineField` API and needed no changes. The root project owns only the runtime libs (`@sanity/client`, `@sanity/image-url`); the `studio/` package owns the `sanity` framework dependency and the root `typegen` script delegates to it. Earlier the same day: Follow-up fixes (headshots, footer, SEO). **Full-res headshots:** the original headshot exports were 400-600px; re-shot full-res versions were re-uploaded from `Reid Design Pictures/New Headshots/` via `scripts/upload-headshots.mjs` (Sanity dedupes by hash, so the changed files become new assets) and the three placed references re-pointed via `scripts/place-headshots.mjs` (home Meet Staci = IMG_5680 at 1067x1600, About portrait = IMG_5685 at 4160x6240 full-res, About candid = IMG_5683 at 2048x1365). Old low-res assets were intentionally left in the media library per the standing "keep every uploaded photo" instruction (a cleanup-old-headshots script was written then removed when the auto-mode classifier flagged deletion as out of scope). **Footer empty-column fix:** when every link in a footer column is hidden by section-visibility toggles, the column now drops out entirely (heading included) instead of leaving a dangling title. `Footer.astro` gained per-column `showWork`/`showTools`/`showLatest` flags and a dynamic `lg:grid-cols-{n}` class (literal map so Tailwind keeps the classes) so remaining columns rebalance and Get-in-touch stays right-aligned; the old `LATEST PROJECTS` placeholder div was removed. Verified against the live config (all optional sections off) showing a clean two-column footer. **SEO backfill:** the 8 page singletons left blank (privacy, press, resources, e-design, gift, shop, quiz, calculator) got voice-compliant, location-forward `seoTitle` + `seoDescription` via `scripts/patch-seo-defaults.mjs` (setIfMissing, never overwrites). `scripts/audit-seo.mjs` added as a reusable read-only gap report. Core pages already had SEO; the 3 sample `[SAMPLE]` projects were left blank (deleted before launch). Earlier the same day: Deferred-polish + editor-control closeout (continues the June-10 owner-control build). **Flexible "Extra sections" zone on the non-marker pages:** the five standard pages that are not pageBuilder-marker pages, `faqPage`, `contactPage`, `privacyPage`, `journalPage`, `portfolioPage`, each gained an optional `additionalSections` array (shared `additionalSectionsField` helper + `SECTION_TYPES` from `sections.ts`, under a new "Extra sections" field group), projected via `sectionsProjection('additionalSections')` in `queries.ts`, and rendered by a second `<SectionRenderer idPrefix="…-extra">` placed above the final CTA (faq/journal) or at the page tail (contact/privacy/portfolio). Empty array = no change. Combined with the existing pageBuilder markers on the eight marketing/offering pages and the author-it-yourself `page` type, every page on the site is now extensible from the same block library. **Quiz + calculator SEO de-hardcoded:** `styleQuiz` and `budgetCalculator` singletons gained `seoTitle` + `seoDescription` fields (joining the existing `seoImage`), projected in `getStyleQuiz`/`getBudgetCalculator`; `quiz.astro` + `calculator.astro` now read them with the previous hardcoded strings as fallback. **Shop ItemList JSON-LD:** new `shopItemListSchema()` in `schemas.ts` emits an `ItemList` of `Product`s (name + optional brand/vendor + image + affiliate URL, no Offer/price since these are curated recommendations not a storefront); `shop.astro` flattens every collection's items, resolves Sanity image URLs page-side (mirroring `projectSchema`'s pre-built-URL split), and only emits the list when the page is enabled and has items. **Heading hierarchy:** `project.introStory` Portable Text gained a **Heading 2** style (it previously offered only H3, which skipped a level since the page H1 is the project title and the sibling sections "Before and after"/"Gallery" are H2); the renderer + TOC extractor already handled h2. `journalEntry.body` already offered h2/h3/h4. **Alt-text sweep:** audited every `type: 'image'` field across all 27 schemas; the convention is already correct and consistent, required alt on all genuine content images (galleries, image+text, project/journal photos, page-builder `imageWithAlt`, shop items, press logos, lead magnets, service/archetype/answer images), optional alt only on `seoImage` (social-share) and the home hero slideshow (first slide carries alt for LCP, slides 2+ render decorative/empty by design per `HeroBackground.astro`). No changes needed. **Intentional-hardcoded decisions recorded** in `editor-vs-hardcoded.md`: footer column/link labels (structural scaffolding), the site-wide "Plainfield, IN / Greater Indianapolis" locality (centralize in a planned session rather than make the footer line editable in isolation and desync the LocalBusiness JSON-LD), and the empty-state/coming-soon fallback strings (graceful degradation, replaced by real content). No backfill script was needed, every new field is optional with a code fallback. Build verified green; `studio:deploy` run after the schema additions; merged to main (Cloudflare CI auto-deploys). Earlier the same build (June 10, branch `feat/owner-control-page-builder`): owner-control + page builder build. **Settings/Content reorg:** new `businessInfo` Content-side singleton holds service areas, travel fees, availability, and studio geo (moved off `siteSettings`, now identity + infrastructure only); `getSiteSettings` coalesces them in under the same flat field names so every consumer is unchanged; old `siteSettings` fields kept `hidden` + `readOnly` for rollback; Studio Content tab regrouped to lead with Business info + a single Pricing & rates group; migrated by `scripts/migrate-business-info.mjs`. **Page builder (new):** `studio/schemaTypes/sections.ts` (9 reusable section blocks + `SECTION_TYPES` single source), `page.ts` (the author-it-yourself custom `page` type with a reserved-slug collision guard + menu-placement fields; not a singleton), `src/components/SectionRenderer.astro` (maps block `_type` → component and owns the alternating background cadence; opens on muted after a text hero), new block components under `src/components/sections/` (RichTextSection, ImageText, GalleryGrid, QuoteBlock, VideoEmbed; hero/CTA/stats/spacer reuse existing components), `src/pages/[slug].astro` (one static page per published custom page; reserved-slug filter lives INSIDE getStaticPaths per the Astro isolated-scope gotcha), and nav injection via `getNavPages()` → BaseLayout → Header/Footer; verified end to end with a demo page. **De-hardcode:** `siteSettings.primaryCtaLabel` + `headerTagline` (threaded through Header + MobileNav), `portfolioPage` before/after heading + SEO (was fully hardcoded). **Headshots:** 24 uploaded to the media library (`scripts/upload-headshots.mjs`); real photos placed on home Meet Staci (IMG_5680) + About portrait (IMG_5685) + candid (IMG_5683) via `scripts/place-headshots.mjs`, kept to medium slots since sources are 400-600px. **SEO/a11y:** real `og:image:alt` from the share image's alt; `serviceType` + `areaServed` on Service JSON-LD; phone-format validation; `generate-llms-full.mjs` repointed to businessInfo. **Guide:** Start Here expanded with how-tos for building a page / managing sections / changing photos+videos, a "Meet the section blocks" tip, a publish-troubleshooting tip, and the updated Settings/Content map. **About page retrofitted (marker approach):** `aboutPage` gains a `pageBuilder` layout array of `aboutSectionMarker` blocks (one type with a `section` dropdown, in `aboutSections.ts`) rendered by `src/components/AboutSectionRenderer.astro`. Each marker maps to the existing section component reading the UNCHANGED aboutPage fields, so Staci reorders/hides built-in sections and inserts library blocks between them with zero content migration. `AboutStory.astro` + `AboutPhilosophy.astro` extracted verbatim as surface-faithful components; hero/personal/press/stats/finalCta reuse existing components; inserted general blocks delegate to `SectionRenderer`. Default order matches today's page (`scripts/migrate-about-layout.mjs` persists it; about.astro also falls back to it in code). Verified pixel-identical. **All four core marketing pages now retrofitted the same way** (each with its own `<page>SectionMarker` type, `<Page>SectionRenderer`, and extracted section components, verified by stash-building the original and diffing the section sequence): About (`aboutSections.ts` / `AboutSectionRenderer`), Home (`homeSections.ts` / `HomeSectionRenderer`; MeetStaci, HomeTestimonials, ProcessPreview, HomeServices extracted; conversion order preserved with the bronze divider before the service-area cue), Services (`servicesSections.ts` / `ServicesSectionRenderer`; ServicesList, BuildersRealtors, ServiceArea, SatisfactionGuarantee extracted; sticky CTA + Service JSON-LD kept), Process (`processSections.ts` / `ProcessSectionRenderer`; ProcessSteps, ProcessFaq extracted). `scripts/migrate-page-layouts.mjs` seeds the default order for all four; each page also falls back to its default order in code. **The offering pages are now retrofitted too** (`offeringSections.ts` holds all four markers via a small factory): Resources (`ResourcesSectionRenderer`; ResourcesIntro + ResourcesCards extracted), Press (`PressSectionRenderer`; PressIntro + PressList extracted), E-Design (`EDesignSectionRenderer`; content sections inline, hero/coming-soon/closing-CTA kept in the page), Gift (`GiftSectionRenderer`; same shape). E-Design is the one live offering page and was verified pixel-identical via stash-diff; Resources/Press/Gift are visibility-gated off (they redirect, matching the original) and were verified via clean build + verbatim extraction on the same pattern. The layout migration (`migrate-page-layouts.mjs`) now covers all ten pages and skips docs that do not exist (so an unpublished eDesignPage/giftPage stays in its coming-soon state). Branch history: core-page work on `feat/owner-control-page-builder`, offering-page work on `feat/offering-page-retrofits`, both merged to main and pushed (Cloudflare CI auto-deploys main; local `wrangler deploy` needs CLOUDFLARE_API_TOKEN which isn't in the agent env). **Lighthouse accessibility sweep done** against the deployed workers.dev URL: every live page now scores 100/100/100 (a11y/BP/SEO) in light and dark, mobile. Four a11y fixes shipped: footer tagline contrast (`text-foreground/60` -> `/80`); the mobile availability pill's visual status spans set `aria-hidden` so the link's accessible name comes from its aria-label (WCAG Label-in-Name); decorative step numbers that failed contrast (`text-link/80` on the contact post-inquiry roadmap, `text-tertiary/60` on the E-Design + Gift how-it-works) switched to `text-primary-dark`; privacy fallback footnote `/60` -> `/80`. The gated sections (portfolio, journal, resources, press, shop, gift) redirect to home when off; the 404 returns an HTTP 404 so Lighthouse scores it 0 (expected, its content reuses the fixed Header/Footer). Earlier: May 29, 2026: Design polish flourishes shipped in two reduced-motion-aware batches (all utilities documented in `polish-layer.md`). **Batch 1 (CSS):** editorial drop cap + bronze blockquote on journal posts (`.prose-drop-cap` / `.prose-blockquote` via `JournalPortableText.tsx`); image zoom + warm bronze tint on card hover (`.img-zoom` / `.img-tint` / `.img-tint-light` on ProjectCard + JournalCard, fires on full-card `group` hover); grid stagger entrance (`[data-stagger-grid]` → `.is-staggered` IntersectionObserver in BaseLayout) on the portfolio, journal, home-services, about-philosophy, and services grids, with a `[data-stagger-grid] > .is-filtered-out` specificity guard so the portfolio filter still collapses cards. **Batch 2 (JS + Sanity schema):** image curtain reveal (`.img-curtain` Soft Linen panel scaling away from the top, `z-10` over hero overlays pinned at `z-[1]`/`z-[2]`/`z-[3]`) on the portfolio detail hero + FeaturedWork home hero; process connector lines (`.step-connector` 2px bronze thread, `ProcessStep` gains an `isLast` prop, grid switched to `items-stretch`) on `/process` + the home preview; About-page studio stat counters (`StatsRow.astro` shell + `client:visible` `StatsCounter.tsx` rAF count-up; new `aboutPage.stats` array schema, number/suffix/label, max 4, deployed to Studio and projected in `getAboutPage()`; section self-hides until populated); page cross-fade on navigation (`view-transition-name` on main/header/footer, 150/200ms, header+footer pinned). Case-study TOC links (`CaseStudyTOC.tsx`, shared by portfolio + journal) now smooth-scroll through `window.lenis` with a native + reduced-motion fallback and a `pushState` hash update, instead of snapping: Lenis honors the headings' `scroll-mt-24` so no manual offset is needed. Studio redeployed after the `aboutPage.stats` schema change, and the local `sanity` package in `studio/` bumped 5.27.0 → 5.28.0 to match the hosted runtime (clears the version-mismatch warning on `studio:deploy`). Final CTA sections can now carry an optional background photo per page (new `finalCtaBackgroundImage` on all 7 page singletons, projected in `queries.ts`, rendered in `FinalCta.astro` behind a fixed `bg-accent-dark/70` charcoal scrim so the cream headline and bronze button stay readable; empty falls back to the solid charcoal panel; journal uses one shared image across index + posts). Home hero can now be a slideshow: new `homePage.heroImages` array (one image = static hero as before, two or more = a slow cross-fading slideshow with a subtle Ken Burns zoom), rendered by the new `HeroBackground.astro` with slide CSS in `globals.css` and a small inline script (3s hold, 1.5s fade, single window-scoped timer, pauses when the tab is hidden, off under reduced motion); first slide stays the eager LCP image, the rest lazy-load; the legacy single `heroImage` was migrated into `heroImages[0]` and hidden. The no-em-dash rule was scoped to public-facing site copy only; code comments, commit messages, plans, specs, and internal docs are now exempt. Earlier: Footer logo repositioned: removed the standalone brand bar above the nav grid; logo now sits centered below the five-column link grid as a brand signature, with `siteSettings.tagline` displayed in small italic beneath it (`h-20`, theme-aware via existing anti-FOUC data attributes). The five-column grid has its STUDIO eyebrow label restored. `.claude/launch.json` added for the preview server (port 4321). Earlier: Home eyebrows no longer end with periods (Featured Work + Featured Journal matched to the others, fixed in the homePage Sanity doc + the index.astro defaults). Fixed a mid-viewport (~768 to ~900px) horizontal scroll: the footer's five-column grid made the Get-in-touch column too narrow for the email address, so the grid now steps 1 / 2 / 3 / 5 columns as the viewport widens. Footer tagline removed (the brand bar is now just the logo). Footer slimmed to about half its previous height: a compact brand bar replaces the tall stacked brand block, contact moved into a Get-in-touch column, and copyright/privacy/credit moved to a thin bottom bar. Before & After added to the header Resources dropdown (and so the mobile drawer). Home hero fills the viewport below the sticky header on first load (`size="tall"` → `.hero-fill` = `calc(100svh - var(--header-h))`, with `--header-h` measured from the live header by an inline script so there's no layout shift; `svh`-based) plus a soft pulsing bottom-center scroll cue that scrolls past the hero via Lenis, now exposed as `window.lenis` from BaseLayout. Project authoring guardrails in `project.ts`: `gallery` promoted to "Project photos" directly under the hero with a 3-image minimum, before/after moved up beside it, `designStyle` + `briefLine` + `designCall` now required, `briefSummary` min 60, `publishedAt` description corrected (scheduling is Sanity's Schedule publish action, not the field); the three placeholder projects are now prefixed `[SAMPLE: delete before launch]` in `seed-placeholder-content.mjs`. Project pages auto-surface journal posts that reference them via `journalEntry.relatedProject` ("Featured in the journal", reverse GROQ in `getProjectBySlug`; no field on the project, so the link is maintained only on the journal side). Header availability status now shows at every width (compact "Open" on narrow phones, full `siteSettings.availabilityStatus` from md up on the mobile pill + on the desktop eyebrow strip). Studio phone number surfaced site-wide from `siteSettings.phone` (header eyebrow, footer, mobile drawer, contact sidebar + email failsafe; LocalBusiness JSON-LD `telephone`) via new `src/lib/phone.ts` `telHref()` helper + `scripts/patch-site-phone.mjs`. Earlier (same day): About personal section: new `AboutPersonal.astro` component + `aboutPage.personal*` field group (currently list, rapid fire, local spots, beyond design + candid photo); all content self-hides when empty. Editable Start Here guide: `studioGuide` and `studioNotes` singletons now drive StudioGuide.tsx and the static sections of BusinessOverview.tsx; BrandKit.tsx stays hardcoded to stay in sync with globals.css tokens. Philosophy card numbering: visible numbers (01/02/03) now assigned by render position, not displayOrder; displayOrder is optional and backup-only. Contact lead sources: source dropdown now has 11 options (added "Took the style quiz" + "Downloaded a free guide"); patch script force-sets formProjectTypeOptions and formSourceOptions to keep Sanity in sync. New seed scripts: seed-about-personal.mjs + seed-studio-guide.mjs. Earlier: section visibility system added: `siteSettings.sectionVisibility` schema object with ten boolean toggles, `src/lib/sectionVisibility.ts` helper (`value !== false` rule), and off-behavior across nav/footer/homepage/pages documented; Studio defaults changed to All-fields tab (removed `default: true` from all field groups); Studio branding documented (`title: 'Reid Design'`, bronze `buildLegacyTheme`, `StudioLogo` component, `studio/global.d.ts`); SEO `.warning()` validations on seoTitle/seoDescription across all page schemas documented; Vision/GROQ plugin gated to non-production documented; Start Here handbook updated to three panels (StudioGuide / BusinessOverview / BrandKit, replacing the removed single-file StartHere). Earlier: consent banner removed (`ConsentNotice.tsx` deleted; site is effectively zero-cookie, no banner needed); `public/robots.txt` and `public/llms.txt` added; Pinyon Script accents extended to section headings via `src/lib/scriptAccent.ts` helper + `scriptAccent?` prop on `SectionHeading.astro` and `FinalCta.astro`; new editor fields for section/finalCta accents on home, about, process, services, faq, journal, e-design pages. Earlier: conversion build-out: new pages (`/e-design`, `/shop`, `/gift-certificates`, `/quiz`, `/calculator`, `/resources`, `/guides`, `/guides/[slug]`, `/press`, `/privacy`, `/portfolio/before-after`), grouped dropdown nav SERVER-RENDERED via `<details>` in `Header.astro`, email capture via `subscribeEmail()` → ESP/Web3Forms, `/privacy` page, new Sanity surfaces (styleQuiz, budgetCalculator, leadMagnet, shop, eDesign, gift, press, privacy, resources, post-inquiry roadmap, testimonial sourceType, satisfaction guarantee, Google reviews link). Earlier still: performance polish (Lighthouse 100s), single-img theme-aware logo, SanityImage AVIF ladder, long-read layout with TOC, header breakpoint md→lg, light-mode contrast sweep._
