# PENDING, the open-loops registry

Created 2026-08-27 during the starter sync session (PORTS.md card 15; pattern
from the WCP and presacademy repos).

The live registry of open patches, known gaps, and waiting-on-a-human items.
Read it early in a session, and edit it in the same commit that opens, closes,
or discovers an item. It is a **registry**, not a changelog: it says what is
true right now. The narrative record lives in `docs/agent/changelog.md`, and the
tactical playbook in `OPERATIONS.md`.

Each item says what it is, why it is open, and what unblocks it. Move finished
items to "Recently closed" with a date, and prune that section when it grows.

## Open, needs a human (Nathan)

### From 2026-12-18: the new Studio interface

- [x] **Built 2026-12-19** (starter card 241): `docs/agent/studio-design.md`, "As built".
- [x] **Media library for Staci** (2026-12-19, Nathan: yes): `'media'` is in `staffTools` (`src/sanity/kit.config.ts`), and the Site Guide warns that deleting a photo there is for good.
- [ ] **Short videos**: the seven clips in `public/guide-videos` show the old Studio. The steps are the same; the frame around them is not. Re-record when convenient.
- [ ] **Site Guide pictures**: the ones in `public/guide-shots` (Home, portfolio photos, Quick update, help panel) show the old Studio. Retake with `tools/guide-shots/capture.mjs`.

### From 2026-11-04: the Portfolio is a gallery

Staci wants a plain gallery with no commentary, so room stories are retired and the Portfolio is one list of photos (`portfolioPage.gallery`).

- [x] **Staci adds her photos**: done; the live `/portfolio/` page showed 21 on 2026-12-19.
- [x] **Signed in, once (2026-11-04)**: `Choose photos` with two test images landed both on the draft at the right shape; the draft was discarded. The two test images stay in the Media library as unused assets (`upload-test-wide.jpg`, `upload-test-tall.jpg`), safe for Nathan to delete there.
- [ ] **Dead-code candidate**: room story code is dormant, not deleted: `project` schema (kept for the stored draft `drafts.project.firstRoomStory` and references), `[slug].astro`, `detail/ProjectDetail.astro`, `ProjectBoard`, `ProjectCard`, `ProjectGallery`, `FeaturedWork`, `PortfolioCursor`, `PortfolioFilterChips`, `CaseStudyTOC`, `ProjectMetaBand`, `templates.ts` "project-story", `seed-room-story-placeholder.mjs`.

- **The `e2e` job is pinned to ubuntu-24.04 (2026-10-30).** `ubuntu-latest` moved to 26.04, where Playwright's WebKit will not launch, so every `[webkit-iphone]` test failed. `ci.yml` now says `runs-on: ubuntu-24.04` on that job only. Unpin it once a Playwright release supports 26.04 (try it on a branch first). Starter PORTS.md card and vault gotcha `playwright-webkit-ubuntu-26-04`.

### From 2026-10-28: refoundation phases D and E

- [x] **The photo style shows the script accent (2026-10-28).** "Photo behind the words" on Services or E-Design now draws the script accent word in white Waterfall over the photo (starter card 203: PhotoHero `accent`, `--ph-accent-*` tokens in `reid.css`, the same contrast unit test). The field help no longer says it is dropped.
- [x] **Business facts confirmed (2026-10-28).** Phone and address (Plainfield, IN) ticked confirmed, hours note "By appointment" set (`scripts/patch-business-facts-confirmed.mjs`, backup, dry run, apply, verify). The studio is by appointment: no street, ZIP or weekly hours, so no opening hours in the structured data. The Contact details block now shows the hours note on its own where hours would go.
- [ ] **`audit:data` (2026-10-28)** reports two things, both left alone: the `eDesignPage.finalCta.internalPage` orphan (item below, still to decide) and documents of type `trashedItem`, the Studio's own trash records (no schema type by design; nothing to fix unless the audit should learn to skip them).
- [x] **Refoundation finished (phase E, 2026-10-28):** dead code deleted, four byte-identical starter files marked PORTABLE (sync-check 244 same, 0 drift), `scripts/.parity` recaptured (20 routes), CLAUDE.md rules 15 and 16, page-architecture and DESIGN.md "Blocks" updated.

### From 2026-10-28: refoundation phase B (looks and the builder kit)

- [ ] Three draft saved sections wait in the Studio (Saved sections: "Season: Booking notice with dates", "What a consultation includes", "A note from Staci"). Each holds [Placeholder: ...] lines only Staci can fill (her dates, what her visits include, her own letter). They stay drafts until she rewrites and publishes them.
- [ ] Tick "The phone number is confirmed" in Site settings if the contact-details block should show the phone and the Call button; until then it leaves them out.

### From 2026-10-27: refoundation phases A and A2 (signed-in Presentation check)

- [x] **Fixed 2026-10-27** (all three older than phase A; causes in `docs/agent/changelog.md`): a new section now gets its layout card, Move shows its rows, and a canvas drag runs vertically. Ported as starter card 201 (2026-10-27): the three overlay files are now PORTABLE copies of the starter's, and the family sites carry them. Original report: **The layout card did not open off its handle** in the deployed Studio (Contact > Extra sections, a new Text block): the round handle draws and clicking it selects the Width field in the form, but no card appears in the canvas. Phase A did not touch the handle or the overlay code (`SectionLayoutCard.tsx`), so this is probably older; check it against an older deploy before changing anything. Insert, duplicate, remove, the coach note, instant text and moving a Home marker from the form all worked; the canvas "Move" submenu draws zero-width and a synthetic drag in the canvas did nothing (try a real mouse drag).

### From 2026-10-27: the Auburn port run (starter cards 186 to 198)

- [ ] Decide whether to fill Site settings > Menus > Where next rows and the Phone action bar ("Book a consultation" to /contact/). Both render nothing while empty. If the bar goes on, `StickyCTAChip` hides while it shows.
- [ ] Ask Staci whether the studio address and any set hours should show. Business info > street, ZIP, opening hours and the hours note ("By appointment") are all empty; the footer, the contact details block and Google's structured data use them only once set AND ticked as confirmed (strict since phase D, 2026-10-28; a new address or hours row starts unticked).

### From 2026-10-19: the Studio made complete for Staci (phase A; plan in `docs/agent/studio-plan.md`)

- [x] Card 137 wired (2026-10-19): tours, welcome and What's new from `src/sanity/studio-tours.ts`; Quick update edit jobs for the Google rating and availability; pick lists on the review and question forms.
- [ ] **Videos, phone clips**: re-record the five scripts in `tools/tutorial-videos/scripts/` with Astro's dev toolbar and Sanity's "What's new" toast hidden (script `cover.selectors`), check every caption frame, register them in `src/sanity/guides/videos.ts` and add each guide's `video` (add-review, announcement, press, add-question, google-rating).
- [x] **Videos, desk clips**: first room story, change a price and trash from `docs/agent/studio-video-scripts.md`. They need a signed-in Studio that can publish (the kit harness refuses writes), then `videos.ts` entries and each guide's `video`. _(room stories retired 2026-11-04; change a price and trash remain unrecorded, and the desk clip add-portfolio-photos exists)_
- [x] **Post a photo onto a room story** (starter card 143, `postPhoto.stories`, 2026-10-20): built and unit-tested; signed in, pick a room story, add one photo with alt text, check it lands on the story's DRAFT gallery and nothing publishes, then Trash the test photo. No phone clip: it needs a real story, so it was not recorded. _(now posts onto the Portfolio, see the top of this file)_
- [ ] Signed in, take the first-run tour and "How this screen works" on Home and Quick update at desktop and phone width, and check every spotlight lands on its button.
- [ ] **The `publish-button` picture** still shows the wireframe: the kit harness signs in as a pretend user who cannot publish, so its Publish button is greyed. Capture it signed in (studio-kit.md, "Real captures in the guides").
- [ ] Look at the new guides and pictures in the real Studio, signed in, at desktop and phone width: Where enquiries and bookings go, Ask a client for a Google review, Add a question, Quick update.

### From 2026-10-19: starter sync (PORTS.md cards 130, 133, 134)

- [x] Site Guide pictures (2026-10-19): `src/sanity/guides/shots.ts` now holds captures from the kit harness for Home, Quick update, a room story, Site settings Reviews, Contact Scheduling and Help for this page.
- [x] The "How to" chip beside fields (card 134) now opens at its heading: `GuideView` moved onto the kit's `GuidePage` (2026-10-19).
- [x] `PreviewLayout.astro` now imports `starwind.css` after `globals.css`, in BaseLayout's order, so live draft preview gets the accordion keyframes and semantic tokens.

### From 2026-10-19: the Studio design language and token sign-in (PORTS.md cards 128, 129)

- [ ] Staci signs out (avatar menu) and back in once after this deploy: the Studio now holds a sign-in token, so Home's cards and the other kit routes stop answering "not signed in".
- [ ] Signed-in look check: the Site Guide and its index, Help for this page, and "View the website" on Home's banner (now the cream sample tag) in the real Studio, light, at desktop and phone width.

### From 2026-10-18: Studio art pass and the phone app (PORTS.md card 125)

The Studio's art now comes from the public site's own grammar: Home's banner foot is the home page's tape measure with paint chips hanging off it, the /studio splash is the Direction B fan deck fanning open, and the phone app icon is the cream monogram on Walnut (`public/icon-maskable-512.png`). Card 125 came in with the starter catch-up: the Studio installs as a phone app (`/studio/manifest.webmanifest`, `/studio/sw.js`, the "Put the Studio on your phone's home screen" guide). Still for Nathan:

- [ ] **Signed in, on a phone**: open `/studio/`, add it to the home screen, check the icon, that it opens on Home, and the offline page with the network off. Look at the new banner foot at phone and desktop width.
- [ ] **Earlier versions** (card 125) is switched off (`features.earlierVersions: false` in `src/sanity/kit.config.ts`): it needs the nightly backup running, `SANITY_API_WRITE_TOKEN` and `SANITY_PROJECT_ID` repo secrets, and the Worker's `GITHUB_DEPLOY_TOKEN` (Actions: Read and write). Switch it on, and add its guide back (`src/sanity/guides/content.ts`, the card 125 lines), once those exist.
- [x] **Post a photo** (card 125) is not set up (`kitConfig.postPhoto` unset): decide whether Staci wants it (room photos from her phone), then set it and add its guide. _(set up, posting to the Portfolio since 2026-11-04)_

### From 2026-10-18: the Studio kit (PORTS.md cards 106 to 120)

The Studio is now the shared kit, dressed as Reid Design (detail: `docs/agent/studio-kit.md`; switches: OPERATIONS.md, "The Studio kit: settings and switches"). Built, unit-tested and checked signed out; these need Nathan:

- [x] **Visitors on Home.** Shows real numbers from Google Analytics (`ANALYTICS_PROVIDER: "ga4"`, checked signed in 2026-11-06: 31 visits in the week), so the Cloudflare settings once listed here are not needed.
- [ ] **Retire Site stats when Staci gets the Report.** Home shows the last 7 days and Site stats the last 28; the Report (administrators only for now) is what replaces the longer view, so retire it when `'report'` goes into `staffTools`. The duplicate: `src/sanity/components/StatsTool.tsx`, `src/pages/api/stats.ts`, `src/lib/site-stats.ts` (+ test), the `tools:` entry in `sanity.config.ts`, `'stats'` in `kit.config.ts` and `brand.config.json`, and the docs that name them.
- [ ] **Publish webhook filter**: add `"studioWeek", "previewShare"` to the deny-list (OPERATIONS.md, "Rebuild webhook filter"), or every hand tick on Home and every new preview link rebuilds the site.
- [ ] **`SANITY_API_WRITE_TOKEN` repo secret** (a Sanity Editor token) for scheduled room stories. `publish-due.yml` runs every half hour and skips with a warning until it exists. Optionally `CF_DEPLOY_HOOK_URL` too (it also unblocks `weekly-rebuild.yml`, which has been skipping).
- [ ] **Staci's Sanity user id** in `kitConfig.staff` (sanity.io/manage > Members), if she should get the staff view while being an administrator.
- [ ] **`PUBLIC_STUDIO_HELP_EMAIL`** on the Workers Build, for the "Ask Nathan" button on Home.
- [ ] **Morning change note**: uncomment the schedule in `.github/workflows/change-note.yml` and watch the repo, if Nathan wants a daily email of Staci's edits.
- [ ] **The old `studioGuide` document** (Start Here > How the website works) is off the desk; the Site Guide replaced it. Its data is untouched. Decide whether to retire it under rule 16 (backup, dry run, delete) or leave it.
- [ ] **Starter cards 121 and 122, next round.** Their PORTABLE kit files are synced (the custom-code Checkup rules no-op here: no custom-code fields). Not adopted: the custom code block (121) and private and hidden pages (122). This site has no `_seoFields.ts` / `hideFromSearch` yet, so nothing claims to hide a page from menus or search.
- [ ] **Authoring kit, signed in**: make a page from each template (Service, Town, Seasonal, Consultation, Simple, Blank) and Discard it; "+ Add item" opens on the picture grid; "Save a section as preset..." on Home; "Insert a saved section" as a copy and as synced on a custom page, and the synced one changes when the saved section is published; a page with a [bracket] left shows the yellow warning; add a Press mention and a Press mentions section and see it in Live preview.
- [ ] **Signed-in walkthrough** (not possible signed out): Home opens first with the walnut banner, paint chips and the four quick actions; This week's hand ticks stick; Fix-it list Edit buttons open the right field; "Start a room story" opens the prompted template; Quick update "Add a review" and "Post a notice" publish valid documents (then Trash them); Move to Trash and Bring it back on a review, and the 2026-10-02 trashed service still restores; Share a preview makes a link that opens logged out, shows the banner, and stops; the table views sort; Help for this page on a room story lists the room-story guides; the status line after a Publish; the paint-chip icons in lists, search and the create menu at 16 and 24px; the phone layout of Quick update at 375px; the console is clean.

### From 2026-10-13: data in production that the schema no longer declares (`npm run audit:data`)

The first run of the data audit (starter card 95) found 8 array items with no `_type` (`contactPage.postInquiryRoadmap[0..3]`, `eDesignPage.howItWorks[0..3]`); those were backfilled the same day (backup outside the repo, dry run, write, re-audit: 0 left), and `seed-conversion-content.mjs` now writes the `_type`. What is left is data with no schema, which only Nathan may remove, because unsetting or deleting it deletes data. The Studio shows an "Unknown fields" banner for the first; never click its "Remove field".

- [ ] **Orphan field, left alone:** `eDesignPage.finalCta.internalPage` = `"/contact?type=e-design"` (beside `linkType: "internal"`, `label: "Start my E-Design"`). No current field carries this link: `ctaBlock`'s replacement is `internalLink`, a reference to a page document, which is unset on this CTA and cannot hold a query string. (`internalPage` was only ever a `navLink` field, a reference too; the seed wrote a string into the CTA by mistake.) `seed-conversion-content.mjs` still writes `internalPage`. Decide: set `internalLink` to the Contact page (losing `?type=e-design`), or switch the CTA to `linkType: "external"` with the full URL, then unset `internalPage` in an idempotent script, and fix the seed.
- [x] **24 documents of 12 types the schema dropped: DELETED 2026-10-13 with Nathan's approval** (transaction `PVL5pks3vr142x6mf5REm5`, after the export and a full raw backup below; `audit:data` afterwards: 63 documents, only the `finalCta.internalPage` field left).
      Originally exported, NOT deleted: All 12 types left the schema in commit 0ce23f7 (2026-09-30, "Remove the eight never-launched sections and the newsletter"), which removed the sections from the site and the Studio with no dataset writes. Checked 2026-10-13: no drafts of any of them, and no document of a live type references any of them.

  | Type               | Count | What it was                                                                 |
  | ------------------ | ----: | --------------------------------------------------------------------------- |
  | `budgetCalculator` |     1 | Singleton for the budget calculator tool page                               |
  | `giftPage`         |     1 | Singleton for the gift certificates page                                    |
  | `journalCategory`  |     5 | Journal (blog) categories: Behind the Scenes, Process, Project Stories, ... |
  | `journalPage`      |     1 | Singleton for the journal index page                                        |
  | `leadMagnet`       |     2 | Downloadable guides ("5 Paint Colors I Come Back To", consultation prep)    |
  | `pressItem`        |     3 | Press mentions (seed placeholders) for the press page and home press strip  |
  | `pressPage`        |     1 | Singleton for the press page                                                |
  | `resourcesPage`    |     1 | Singleton for the resources hub                                             |
  | `shopCollection`   |     2 | Shop collections ("Lighting I reach for", "Rugs that hide real life")       |
  | `shopItem`         |     5 | Shop product picks (affiliate links, e.g. "Rejuvenation Vernon Pendant")    |
  | `shopPage`         |     1 | Singleton for the shop page                                                 |
  | `styleQuiz`        |     1 | Singleton for the style quiz page                                           |

  Backups, outside the repo in `C:\Users\natha\Documents\Claude\Projects\_backups\reid-design-site-2026-10-13\`: `orphans-2026-10-13.ndjson` (exactly these 24 documents, ids included; count and ids checked against the script's list) and `production-raw-before-orphan-delete.tar.gz` (the whole dataset, `sanity dataset export --raw`, 379 documents). The dry run of the delete printed one transaction of 24 deletes and wrote nothing.

  **The delete (run 2026-10-13) was one command** from the repo root (PowerShell):

  ```powershell
  $env:NCS_PRODUCTION_WRITE='yes'; node scripts/retire-removed-type-docs.mjs --apply; Remove-Item Env:NCS_PRODUCTION_WRITE
  ```

  The script touches only the 24 ids listed in it, and refuses if any has changed type, has a draft, or is referenced by a live document. Then run `npm run audit:data`: the removed-type findings should be gone, leaving only the `finalCta.internalPage` field above. Undo: `npx sanity dataset import C:\Users\natha\Documents\Claude\Projects\_backups\reid-design-site-2026-10-13\orphans-2026-10-13.ndjson production --missing`.

### From 2026-10-13: R2 API token for the weekly off-site backup

The Monday full Sanity export is about 557 MiB, over `wrangler r2 object put`'s 300 MiB cap, so the weekly R2 copy has been failing. `sanity-backup.yml` now uploads big files with `aws s3 cp` (multipart) instead, but that needs an R2 API token. Until it exists, the step warns and skips, and the 14-day GitHub artifact is the only copy.

- [ ] Cloudflare dashboard > R2 Object Storage > Manage API tokens > Create API token: **Object Read & Write**, apply to the `ncs-backups` bucket only. Save the two values in 1Password, then `gh secret set R2_ACCESS_KEY_ID` and `gh secret set R2_SECRET_ACCESS_KEY` in this repo. Check the next Monday run (or a manual run) logs `with aws s3 cp (multipart)` and no warning. Detail: `docs/agent/deployment.md`, "Sanity backup off-site copy".

### From 2026-10-03: Portfolio needs real case studies (Impeccable audit, P1)

`/portfolio` is the one real gap the audit found, and it is content, not code. The empty state is now honest and has a next step (rating card, booking button, services link), but a buyer deciding on thousands of dollars of furniture still has no finished room to look at, and the lead photo is a client kitchen with "Party of 3" decor.

- [x] Staci supplies 1 or 2 finished rooms (8 to 12 photos each, tier and price, client OK to share) for Sanity `project` documents (Projects > room story; fields as in the first-room-story item below). Optionally a stronger lead photo in `portfolioPage.heroImage`. _(replaced 2026-11-04 by the gallery, see the top of this file)_
- [x] Until then, Nathan decides whether the Portfolio nav link stays (the audit suggested hiding it; the switch is Site settings > Section visibility). _(decided 2026-11-04: the link is on)_
- [ ] Observation, not fixed: the floating "Ready to talk it through?" chip on `/services` is translucent enough that page text shows through its lower edge at 390px. Cosmetic; see `StickyCTAChip.tsx`.

### From 2026-10-03: the annotated concept room (MERGED to main: #93 the room, #94 swatches + phone track, #95 chip look, #98 wall touch-ups)

Built by a delegated agent and reviewed by the main session (brief: `docs/design/2026-10-03-annotated-room.md`). The `../reid-concept-room` worktree now sits on `claude/wall-mask-fixes`.

- [ ] Staci reviews the piece notes, the example brief and the plan labels in `tools/room-lab/rooms/living-transitional.json`; the notes are plain design principles drafted by Claude, not her words. The beat short names ("The bones", "Easy to live in", "Making it yours") are new too and need her eye. Change them in that file, then `npm run room:publish -- --room living-transitional` and commit.
- [x] Main session: patch `homePage.roomStoryHeadline` / `roomStoryScriptAccent` / `roomStoryIntro` (checked 2026-10-03 against the live dataset: headline "Every piece is chosen for a reason.", accent "for a reason", intro "Watch one empty room get built, and see why each piece is there.").
- [ ] Nathan looks at it on a real phone and laptop (the tag hand-over speed is `NOTE_IN` / `CLOSE_LEAD` in `src/lib/room-story.ts`), and Lighthouse on `/` in CI (a11y 100).
- [ ] Decide whether `tools/room-lab/walls.mjs` (+ `room:walls`) and `layers.mjs` (+ `room:layers`) go: they are v2 leftovers (the cut-out layers and their base wall mask); nothing the site uses reads their output any more, but `layers.mjs` still needs `walls.mjs`, so they were kept as a pair.
- [ ] Nathan tries the phone scrub on a real phone (900svh track since 2026-10-03, about 578px of swipe per piece; `SCRUB_TRACK_SVH_PHONE` tunes it).
- [ ] Nathan looks at the paint swatches on the finished room (branch `claude/room-swatches`, 2026-10-03): all four shipped (Sage, Clay, Lake, Espresso). Known and judged acceptable at 2x: a faint pale rim on some olive leaves under the darkest colour (the AI image's own edge halo) and a few pixels of dark shadow right at the curtain edges. A held room gets swatches only once `npm run room:wall` has made and hand-corrected its finished-frame mask.
- [ ] A held room (the kitchen, the four others) now needs a `note` (and a `pin` checked with `room:preview`) on every piece, plus `label` on each stage and a `brief`, `plan` and `closing` in its spec, before `room:publish` will accept it.

### From 2026-10-01: mid-market pass (`ccr-a5ebbe27-eingtv`), content APPLIED 2026-10-02

Staci's decision: Reid Design is a mid-market studio (polished and trustworthy,
never discount, never showroom; PRODUCT.md "Positioning"). The three content
scripts have been run against the dataset (sanity project ba403vjc, production):
the mid-market copy and the $695 E-Design package, the draft room story, and
the em-dash sweep. `npm run llms:full` was regenerated from live data. What is
left is below. Scripts note: the shared client used to read the PUBLISHED
perspective only, so none of them ever saw drafts; it is `raw` now
(`scripts/lib/sanity-script.mjs`). The sweep never rewrites a testimonial's
`quote` (a client's own words stay verbatim, so Sarah Bishop's Google review
keeps its em-dash on /about), and `PHRASE_FIXES` in `strip-em-dashes.mjs` holds
hand-written replacements for sentences the automatic rule turns into a comma
pile.

Still to do: look at Home, Services, E-Design and About on a phone once this deploys.

- **Starter em-dashes (Nathan).** Ten PORTABLE files (`docs/RESTORE-DRILL.md`,
  `scripts/lib/loadEnv.mjs`, `scripts/propose-drift.mjs`, and seven
  `src/lib/preview-*.ts`) still hold em-dashes in comments. The CI sync-check
  needs them byte-equal to `ncs-astro-sanity-starter`, so they can only change
  there: run `node scripts/sweep-em-dashes.mjs` in the starter, add a PORTS.md
  card, then pull the copies back here.

What only Staci can do:

- ~~Fill in the room story~~ Retired 2026-11-04: the Portfolio is a gallery, see the top of this file.
- **About > Off the clock.** The step-1 script removes the lists the seeder
  invented (oat latte, 70s soul, brass lamps, Mass Ave). The paragraph about
  growing up in central Georgia stays; it was edited by a person. Ask her for
  three true answers and add them back in Studio if she wants them.
- **Confirm E-Design step 2**, "a short video call", came from the first seed
  and is not in her own spec. (The duplicate Builder & realtor service card is
  gone from the dataset; only the dedicated Services section remains.)
- **Service and FAQ wording, fixed 2026-10-02, two things for Staci to confirm.**
  `scripts/patch-2026-10-02-faq-consistency.mjs` made the FAQ agree with the
  site (30 minutes not miles, out-of-area now points to E-Design from $695 and
  the travel fee, generic market range removed, E-Design cities removed, the
  Signature home refresh text says the price). Still hers: (1) the "What's your
  background as a designer?" answer is a short PROVISIONAL first-person line
  built from site facts only (one-person studio, Plainfield); she should write
  the real one in Studio > FAQ. (2) Trade pricing: the hidden-fees FAQ now says
  "how trade vendor pricing works is explained at the start" and the trade-access
  FAQ says trade pricing is passed along; confirm that is how she actually
  works. The dataset needs a rebuild (merge or publish) before the site shows these.
- **Travel fees have a gap**: "Within 30 minutes: None", then "45 to 75
  minutes". Decide the 30 to 45 minute fee in Site settings > Travel fees.
- **Phone number**: the site shows a 931 (Tennessee) number. Decide before more
  listings go up (see docs/design/2026-09-30-design-debate.md).

### From the 2026-09-30 quiet pass (`claude/great-mendel-v4xvi0`)

- **Show Staci the calmer version** once it is deployed, and ask which of the
  remaining touches (tape measure, About board, floor plan) she likes. A
  local build without the read token rendered services, reviews and process
  steps empty, so those bands were not seen with the quiet pass applied;
  check Services, the home reviews band and About's Kind words on a real
  phone after the deploy.
- **Her first message said she saw no pictures.** Ask for a screenshot from
  her phone; if images really are missing there, it is a bug, not taste.

### From the 2026-09-30 share cards design F branch (`ccr-1d8c83a7-uw3ifl`, second PR)

- **After merging, check the first Workers Build log** for `[og-cards] 8 card(s)
drawn with satori, 0 fallback(s)` and no `photo enlarged` or `photo failed`
  WARN lines. Then open one card per page (`/og/services.png` etc.): Services
  should read "from $225", Process "4 steps", FAQ "19 answers" with its topic
  checklist, Contact the "Book a consult $225" tag. A local build without the
  read token cannot see services, FAQs or process steps, so those were only
  seen in scratch renders, never in a real build.
- **Refresh the old previews.** Facebook and LinkedIn cache a link's card:
  paste each main page into Facebook's Sharing Debugger and press "Scrape
  Again" (LinkedIn: Post Inspector).
- **Full-size originals of three branding shots.** IMG_5694 (About), IMG_5696
  (Contact) and IMG_5702 (FAQ) are in the library only as 400 x 600 copies.
  They hold up at the card's strip size, but uploading the originals and
  swapping the URLs in `src/data/card-portraits.mjs` makes them sharper.
- **Ask Staci she is happy with her face on every shared link** (all page
  cards except Privacy and projects). Swapping a shot is one line in
  `src/data/card-portraits.mjs`; dropping the portrait from a page is a
  `ROOM_KINDS` change in `src/lib/og-card.ts`.

### From the 2026-09-30 hand layer + share cards branch (`ccr-1d8c83a7-uw3ifl`)

- **Build the concept room on the GPU PC.** Nathan chose to do the AI "room
  fills up as you scroll" feature in a local session. The paste-ready prompt and
  everything the cloud session learned (wall masks, the paint shader, the sharp
  channel trap) are in `docs/design/2026-09-30-concept-room-handoff.md`. Nothing
  of it is in the repo yet.
- **Botanicals in her hand, from four posts.** The section ambience was
  redrawn from the four Instagram posts Nathan shared. If Staci has original
  drawings (not the template art in her posts), trace one or two into
  `scripts/doodles.config.mjs` and `npm run doodles`.

### From the 2026-09-30 Kind words + Instagram branch (`claude/kind-words-instagram`)

The code ships dark: with no `INSTAGRAM_TOKEN` the feed renders nothing, and
the About "Kind words" wall already shows every review. What only a human can do:

- **Staci's one-time Instagram approval.** The feed reads @reiddesignin through
  the SAME Meta app WCP uses ("Instagram API with Instagram Login" product; WCP
  site/docs/PAGE_BUILDER.md has the notes). Staci's account must be a
  **Business or Creator** account linked to a Facebook Page (Instagram app >
  Settings > Account type and tools; free, reversible), and she must be added
  as an **Instagram Tester** on the Meta app (App roles > Roles > Instagram
  testers) and accept the invite FROM HER INSTAGRAM ACCOUNT (Settings > Website
  permissions > Apps and websites > Tester invites), or the token step fails
  with "Insufficient developer role".
- **Generate the long-lived token.** In the Meta app, Instagram > API setup
  with Instagram login > "Generate access tokens", add her account and
  authorize: that gives a long-lived (~60 day) token. Check it with
  `curl "https://graph.instagram.com/me/media?fields=id,permalink&limit=1&access_token=<token>"`.
- **Set it in three places** (the same value):
  1. Cloudflare > Workers & Pages > reid-design-site > Settings > Build >
     Variables and secrets: `INSTAGRAM_TOKEN`, type Secret, on the PRODUCTION
     (main) trigger. Then publish anything or push, and the next build logs
     `[ig] 8 tiles saved to public/ig/`.
  2. GitHub > Settings > Secrets and variables > Actions: `INSTAGRAM_TOKEN`.
  3. Locally in `.env` only if you want the real feed under `npm run dev`.
- **GitHub secrets for the two new workflows** (docs/agent/deployment.md,
  "Instagram feed"): `CF_BUILDS_API_TOKEN` (a USER API token with Workers
  Builds Configuration: Edit; account-owned tokens are rejected by the Builds
  API), `CF_ACCOUNT_ID`, `CF_BUILD_TRIGGER_UUID` (the production trigger's
  UUID), `GH_ACTIONS_PAT` (fine-grained, this repo, Secrets: Read and write),
  and `CF_DEPLOY_HOOK_URL` (a Workers Builds deploy hook on main, or the one the
  Sanity webhook already uses). Until they exist both workflows warn and exit 0.
  After setting them, run "Refresh Instagram token" once by hand
  (workflow_dispatch forces a refresh) to prove the Cloudflare write.
- **Check the populated feed live** after the first token build: Home (just
  above the service-area line) and Contact (above the footer), 375 and 1280,
  and that every tile image is `/ig/<id>.jpg` on reiddesignllc.com.
- **Nothing to write in Sanity.** The Kind words wall and the Instagram section
  place themselves on the existing About and Home layouts (see
  docs/agent/sanity.md). Optional for Staci: drag "Kind words" / "Instagram
  feed" in Layout & order to move them, or edit their words (About > Kind
  words tab; Site settings > Instagram feed tab). "Hide on the website" now
  shows on every testimonial, not only Google ones.

### From the 2026-09-29 art-direction rebuild (PR #53, live 2026-09-30)

- **Get Staci's reaction to the new home page, now LIVE.** Nathan first
  planned to show her on staging, then asked for it all on main; PR #53 merged
  (7bffc16) and reiddesignllc.com served it about 105s later. Her call on: the
  Walnut hero with her red-top portrait, Zodiak as the new type, and the
  paint-chip prices. Phase 2 (the other seven pages + portfolio) waits on it.
- **Fontshare licence, formally.** The ITF Free Font License is meant to be
  held by the site owner. It is free: Staci (Reid Design LLC) accepting it at
  fontshare.com for Zodiak and General Sans closes the question. The build
  already avoids the licence's one hard limit (no redistribution through a
  public repo) by fetching the files at build time.
- **Sanity content written 2026-09-29 (with Nathan's OK):** home page
  `heroPortrait` = the red-top photo with the fan deck (hotspot on her face)
  and `heroScriptAccent` = "completely yours", on BOTH the published doc and
  Staci's unpublished 2026-09-06 draft (the draft was otherwise left alone and
  NOT published). Neither field changes the live site, whose code ignores them.

### From the 2026-09-29 locked-set audit (`claude/dependabot-lock-set`)

- **Sign in to the Studio (production /studio, or `npm run dev`) and open Presentation: the only proof #32 is
  safe.** Dependabot's 2026-09-06 group (#32, on `main` as `2facf2b` and on
  staging as `8d9bbd4`) moved `react`/`react-dom`/`react-is` 19.2.7 to 19.2.8,
  `styled-components` 6.4.3 to 6.5.3 and `@astrojs/cloudflare` 14.2.4 to 14.3.0,
  none of which Dependabot was told to leave alone. Audited and KEPT: every peer
  range is satisfied, there is one copy of `styled-components` 6.5.3, `@sanity/ui`
  3.5.4, `react` and `react-dom` 19.2.8 on disk, the built bundle has exactly one
  styled-components instance, the generated `dist/server/wrangler.json` has no
  `legacy_env`, and the built Worker boots `/studio/` with a single 6.5.3 style
  sheet and no runtime errors. What that cannot show is a signed-in desk, because
  a broken theme context only fails after login (and `localhost:8787` is not on
  the Sanity CORS list, so it cannot sign in locally). Partial proof already
  exists: production has carried #32 since 2026-09-06, and the 2026-09-29 night
  check of build `bfbc119` opened `/studio/presentation` signed in with no
  errors. What nobody has recorded yet is a custom component pane plus the
  in-canvas hover, which is where a split theme context throws. So, on production or `npm run dev`: open
  `/studio`, sign in, open **Brand Kit** or **Business Overview** (custom
  component panes), then open **Presentation** and hover a section so the layout
  card and the script-accent picker draw. Pass = no styled-components error #18
  and no `Cannot read properties of undefined (reading 'v2')`. Fail = revert
  those four packages to 19.2.7 / 6.4.3 in package.json + package-lock.json (the
  adapter can stay; it has nothing to do with the Studio). This click-through also
  closes the older "Sanity phase-1 stack bump" item further down.

### From the 2026-09-29 editor-experience branch (`claude/studio-editor`)

Every automated gate is green, but none of these can be exercised without a
signed-in Studio. Click through them on production (or `npm run dev`),
signed in as an editor:

1. **Search.** Studio search box: type a project's town ("Fishers") or a
   testimonial client's first name. The matching project/testimonial should rank
   first.
2. **Share link (HTTPS only, so deployed, not localhost).** Open About. Publish
   menu arrow, "Copy share link": a green toast says the link is copied and
   works for about an hour. Paste it into a private/incognito window with no
   Sanity login: you land on `/preview/about` showing the draft. Then in the
   Presentation tool, the share icon beside any page in the page list does the
   same. Bonus: after tier1's card-57 cookie check merges, repeat once; the link
   must still work (the enable route writes the same fingerprint cookie).
   **Also on a project (branch `claude/reid-followups`, 2026-09-29):** open a
   project, "Copy share link", paste logged out: you land on
   `/preview/portfolio/<slug>` showing the project page (it used to 404). The
   style quiz and the calculator should NOT offer the action any more.
   And paste `https://reiddesignllc.com/studio/structure/pages` into a new tab
   while signed in: the Pages list opens (it used to be the site's 404), and
   the address bar reads `/studio/#/structure/pages`.
3. **Check this page.** On a project with a gallery photo missing its alt text,
   publish-menu arrow, "Check this page...": the dialog lists it under "Main
   content". Add an empty Photo gallery block to a custom page: it is listed as
   "Section N: Gallery ... nothing typed". Publish is still clickable with the
   dialog open.
4. **Undo / Redo.** On Home, drag a section to a new spot, then publish-menu
   arrow, "Undo last change": it moves back, toast "Change undone". "Redo" moves
   it again. Then click outside any text box and press Ctrl+Z / Ctrl+Shift+Z:
   same. Inside a text box Ctrl+Z must undo typing only.
5. **Grouped "+ Add section" menu.** In a custom page's Sections, click "Add
   item": five groups (Built-in sections hidden on a custom page) and a search
   box. On Home's "Page layout", the Built-in sections group shows. In
   Presentation, hover a section and click the insert button: the same grouped
   menu opens in the canvas.
6. **Starting layouts.** Pages, Custom pages, "+": the picker offers Custom page,
   Service page, Neighborhood page (e.g. Carmel). Create a Neighborhood page:
   five sections arrive with [bracketed] prompts. Content, Projects, list menu:
   "New project story (with writing prompts)". Discard both drafts afterwards.
7. **Section coach.** On that Neighborhood draft, open Presentation: the empty
   Photo gallery shows a dashed "Nothing here yet, Photo gallery" note. Add one
   photo: the note turns into the gallery.
8. **Releases off.** The top bar has no Releases tool.
9. ~~Refresh the in-Studio guide.~~ Superseded 2026-10-18: the how-tos moved
   to the Site Guide tool (`src/sanity/guides/content.ts`), rewritten in the
   current Studio's words; the `studioGuide` document is off the desk. Do not
   run the seeder for this.

### From the 2026-09-29 site-features branch (announcements, search, stats, link health)

- **Create the Cloudflare token for "Site stats", then `npx wrangler secret put
CF_ANALYTICS_TOKEN`.** Until it exists the Studio tool (top bar, "Site
  stats") shows "not set up yet" and nothing else is affected. Token: Cloudflare
  dashboard > My Profile > API Tokens > Create Token > Custom token, ONE
  permission, Zone > Analytics > Read, Zone Resources > Include > Specific zone
  > reiddesignllc.com. Read-only. The zone is on the Free plan and its
  > `httpRequests1dGroups` dataset answered a real query with 56 days of page views
  > and visitors on 2026-09-29, so the panel will have data the moment the secret
  > is set. Then open Presentation once in the Studio (it hands the browser the
  > preview cookie the endpoint checks by value) and open Site stats.
- **Optional: a daily rebuild.** Announcement start dates, and "Show until" removing
  a bar from the page code, are read at BUILD time. A bar hides itself in the
  browser once its end passes, but a start date only lands on the day if a build
  runs that day. A daily Cloudflare deploy hook (OPERATIONS.md, "Scheduled
  publishing") makes that automatic; without it, publishing anything on the day
  does the same.
- **Run the first link-health workflow by hand** (Actions > Link health > Run
  workflow) to see the Summary table once. It runs itself on Mondays at 09:15 UTC.

### From the 2026-09-29 tier-2 hardening (full CSP, icon set, redirects on rename)

- **After the deploy, sign in to `/studio` with DevTools open.** The Studio now
  runs under its own Content-Security-Policy (`/studio/*` in `public/_headers`).
  Verified locally up to the sign-in screen with zero violations, on the
  production hostname so Sanity's CORS answered for real. What no agent could
  check is the SIGNED-IN desk: open a document with a custom pane (Brand Kit),
  upload a photo through the Media tool, open Presentation. Any line reading
  "violates the following Content-Security-Policy directive" names the missing
  host; add it to the `/studio/*` rule. If the desk is badly broken, the fast
  rollback is to delete the `/studio/*` Content-Security-Policy line (keep the
  `! Content-Security-Policy` detach above it), which leaves the Studio with
  no CSP, exactly as before.
- **Try a rename once.** No published page, project, post or guide exists yet,
  so the redirect action has never fired against real data. Next time Staci
  (or you) renames a PUBLISHED one: Publish should toast "Old link kept
  working", a row should appear under Pages → Redirects (old links), and after
  the rebuild the old address should answer 301.
- **Glance at the new home-screen icon.** `favicon.svg` is now a rounded bronze
  tile instead of a disc, so the iOS/Android icons have an opaque plate. If you
  prefer the disc in the browser tab, the touch icons then need a separate
  drawing (see `scripts/generate-favicons.mjs`).

### From the 2026-09-29 share-card redesign (branch `claude/og-redesign`)

- **After merging, check the first Workers Build log for the card line.** It should
  read `[og-cards] N card(s) drawn with satori, 0 fallback(s)`. satori + resvg need no
  browser and the lockfile carries the prebuilt `@resvg/resvg-js-linux-x64-gnu`, but
  the build has only been run on Windows so far. Any fallback there does not fail the
  build; it copies `og-default.png` into that card's place and says why in a WARN
  line, so read the log rather than trusting a green build. Then paste a page URL into
  a share debugger (opengraph.xyz) to see the live card.
- **No project image has a hotspot set.** A project card's photo strip crops
  around the centre (design F, 2026-09-30). Setting a hotspot on a project's hero in
  the Studio moves the crop on the next build.

### From the 2026-09-06 Sanity phase-1 stack bump

- **Sign in to the Studio (production /studio, or `npm run dev`), then open Presentation.** (Same click-through
  as the 2026-09-29 locked-set item at the top; one pass closes both. Since #32
  the styled-components count below is one copy of 6.5.3, not 6.4.3.) The stack moved to
  `sanity` 6.9.1 / `@sanity/ui` 3.5.4 / `@sanity/client` 7.26.2 /
  `@sanity/visual-editing` 5.7.3 / `@sanity/preview-url-secret` 4.1.5. Every
  automated gate is green and the single-instance invariant holds on disk and in
  the bundle (one `@sanity/ui` 3.5.4, one `styled-components` 6.4.3, one
  styled-components `errors.md#` chunk). But the failure this pinning regime
  exists for shows up ONLY after sign-in: the login screen is core code and
  renders fine even when the theme context is broken. So open `/studio` on
  production, sign in, open a document with a custom component pane (Brand Kit or
  Business Overview), then open **Presentation** and hover a section so the
  in-canvas layout card and the script-accent picker draw. If the desk throws
  styled-components error #18 or `Cannot read properties of undefined (reading
'v2')`, the bump is bad and the revert is the two-file diff on package.json +
  package-lock.json. Bonus while you are in there: 6.6.0 added **tables in
  Portable Text**, so a table should now be insertable in body copy.

### From the 2026-08-28 Astro 7 / Sanity 6.4 / live-preview upgrade

Three of these four were done on 2026-09-05 when the unified-Studio branch
was ported to `main` (SANITY_TOKEN set on production and staging, CORS origins
for the apex, www, and both workers.dev hosts, deploy command changed; Workers
Build 509b91db deployed with it and `/studio/`, `/preview/**`,
`/api/draft-mode/*` all answer). The retirement of the old hosted Studio is the
one still open. Kept here in full because they document WHY each is needed.

- **DONE 2026-09-05. `npx wrangler secret put SANITY_TOKEN`.** The Worker RUNTIME secret the
  preview stack reads through `cloudflare:workers`. Nothing else can supply it:
  the preview routes are `prerender = false` and run per request, long after the
  build-time `.env` is gone. Use a Viewer token from
  sanity.io/manage → project `ba403vjc` → API → Tokens; it may be the same value
  as `SANITY_API_READ_TOKEN`. Locally this already lives in `.dev.vars`
  (gitignored, created 2026-08-28); `.dev.vars.example` is the committed
  template. Rotating it invalidates outstanding preview cookies, which is
  harmless: editors reopen the Presentation tool.
- **DONE 2026-09-05 (apex, www, both workers.dev). `npx sanity cors add <origin> --credentials`, twice.** Once for
  `https://reid-design-site.nathanjnixon86.workers.dev` (and again for
  `https://reiddesignllc.com`, done with the 2026-09-05 pass above), once for `http://localhost:4321`.
  Verified locally 2026-08-28: the embedded Studio at `/studio` mounts and
  renders its own React shell, then shows Sanity's "Connect this Studio to your
  project / Add CORS origin" screen, with the browser console carrying only the
  expected CORS preflight failures for the un-allowlisted origin. That is the
  whole remaining gap. **After adding the origins, sign in to `/studio` and open
  one document plus the Presentation tool**: a signed-in desk with custom
  components is the only thing that proves the styled-components theme context
  end to end, and it is the check the starter's own session could not run.
- **DONE 2026-09-05. Change the Cloudflare Workers Build deploy command.** Cloudflare's GitHub
  integration builds this repo on every push to `main`. `npm run build` is
  unchanged, but `@astrojs/cloudflare` 14 now splits the output into
  `dist/client` + `dist/server` and writes its own `dist/server/wrangler.json`,
  so the deploy step must be `npx wrangler deploy -c dist/server/wrangler.json`.
  A plain `wrangler deploy` against the root `wrangler.jsonc` would ship the
  static assets without the SSR bundle, and `/studio`, `/preview/**` and
  `/api/draft-mode/*` would all 404. Set it in Cloudflare → Workers &
  Pages → reid-design-site → Settings → Build. `npm run deploy` locally already
  passes the flag.
- **Retire the old `reid-design.sanity.studio`.** This repo no longer deploys it
  (`studioHost` and the `deployment.appId` block were removed from
  `sanity.cli.ts`), so from now on it is a frozen Studio pointed at live
  production data: its schema will fall further behind every schema change, and
  an editor using it would see "unknown fields" prompts on the real dataset.
  Delete it in sanity.io/manage, tell Staci her Studio is now
  `<site>/studio`, and then delete the `*.sanity.studio` and
  `localhost:3333/3334` entries from the `frame-ancestors` line in
  `public/_headers` (they are kept only for that transition, and the file says
  so).

## Open, code and content work queued

### Concept room: five more rooms to build (the living room is merged and live; the rest are held)

**State.** The living room (transitional) is DONE and approved by Nathan: published to
`src/assets/room/living-transitional/` (11 whole frames; manifest v5 since 2026-10-03) and merged
to main (#81, then the scrub, the annotated room and the swatches). Tabs appear automatically once a second room is
published.

**Rules (Nathan, 2026-09-30):** every room 100% AI-generated, never Staci's photos, not even
as tests; hyper-realistic, check at 1:1 before showing; kitchen and bath are STYLING ONLY
(Staci keeps existing cabinets, appliances, toilet, tub; changes hardware, fixtures, paint,
rugs, decor); light trim stays as step one everywhere; Lake #8b9ea3 and Clay #b5785f approved.

**2026-10-03, About placeholders (waiting on Staci):** the About "Off the Clock" board shows placeholder rows (`_key`s start `ph-`, wording "Placeholder...") in Currently, Rapid fire and Local spots, published at Nathan's request so the whole layout shows. Staci writes her real answers in Studio > About > Off the clock. Never restore the old seed wording (invented, see changelog 2026-10-03).

**2026-10-03, wall masks (the all-frames paint deck and its eleven masks were removed for the annotated room the same day; ONE finished-frame mask came back with the swatches, #94, and got touch-ups in #98, see the top of this file):** Nathan reported paint fringes (halos round leaves and the sofa, curtain-edge patches). Fixed by `tools/room-lab/lib/wallrefine.mjs` (see changelog); PR on `claude/room-wall-masks`. Any room published from now on gets it automatically (`room:publish`); the held kitchen and the four other rooms need no extra step. A thin warm edge beside the curtain stays under a dark chip: it is the curtain's own edge.

**2026-10-02, the scroll scrub (branch `claude/concept-room-scrub`, worktree
`../reid-concept-room`, PR #83 on top of the merged #81):** built by a delegated agent for the main session to
review. The build now follows scroll position both ways in a 300svh pinned track: the room
full width on a laptop with a paper caption card in its left margin and the chips
in a one-row dock under it; on a phone the card sits below the room and everything fits one
375x667 screen; reduced motion snaps to whole frames; tabs keep the visitor's place. Open on
it: (1) Nathan to look at it on a real phone and laptop (the feel of the scroll speed, about
three screens; `SCRUB_TRACK_SVH`, `SCRUB_DWELL` and `SCRUB_BEAT_REST` in
`src/lib/room-story.ts` tune it), (2) Lighthouse on `/` in CI (a11y 100, hero stays LCP),
(3) the room-tab path has only been exercised against a temporary copy of the living room,
so re-run `tests/room-story.spec.ts` once a second real room is published.

**2026-10-02 update (Nathan):** the release is the LIVING ROOM ONLY. The kitchen (modern, styling
only: black pulls, faucet, pendant, runner, roman shade, art, counter styling) is fully built and
reviewed in `tools/room-lab/work/kitchen-modern/` (frames, spec `rooms/kitchen-modern.json`) but
held back, so it is not under `src/assets/room/`. To add it later:
`npm run room:publish -- --room kitchen-modern` (rewrites its folder and rooms.json), check
`room:preview`, build, commit. (Its two known wall-mask flaws no longer matter: the paint deck is gone. It needs notes, pins, a brief and a plan in its spec first.) The other four rooms
(family, dining, bath, bedroom) are still held (see below). Work in a git worktree
(`../reid-concept-room`): another session shares the main checkout and switches its branch.

**Run it (PC with the GPU):**

1. Start ComfyUI: `cd C:\Users\natha\AI\ComfyUI_windows_portable` then
   `python_embeded\python.exe -s ComfyUI\main.py --listen 127.0.0.1 --port 8188 --disable-auto-launch --windows-standalone-build`.
   Run ONE generate job at a time (two at once starved VRAM and crashed it once).
2. Per room (slugs in `tools/room-lab/rooms/index.json`), all with `--room <slug>`:
   `room:generate -- base` (sheet in `work/<slug>/base/sheet.jpg`, pick one) →
   `room:generate -- stages --base tools/room-lab/work/<slug>/base/<pick>.png --workflow edit-reflatent` →
   look at every frame at 1:1; redo a weak piece with `room:candidates -- --piece <id>` then
   `--pick <seed>` (then regenerate later pieces with `stages --only <id>` in order) →
   `room:grade` → write each piece's `note` and `pin` in the spec → `room:publish` → `room:preview` (check
   `preview-pins.jpg` and the `preview-pin-<id>.jpg` crops at 1:1: every pin on its object) → `npm run build` and
   check the page → show Nathan → commit `src/assets/room/`.
3. Base picks so far: family-farmhouse **khaki-6606**, dining-deco **salmon-2202**, kitchen-modern **yellow-3303**, bath-seaside **pink-6606**, bedroom-japandi **bluegrey-6606**.
   Kitchen, bath: re-rolled as dated-but-complete rooms (specs rewritten), candidates were
   rendering at handoff; pick from their sheets. Bedroom: 13 of 16 candidates exist, no sheet
   yet; rerun `room:generate -- --room bedroom-japandi base`.
   **HELD (Nathan, 2026-09-30): finish the kitchen only; bath, bedroom, family and dining wait
   for another day.** Nothing is queued for them. Their base picks and fixed specs are ready,
   so each is one `stages --base ...` run away (see step 2).
4. First family/dining builds FAILED review (dining trim painted a mural on the walls;
   family trim smeared the rug onto the floor; family rug looked like pixels). Specs fixed
   (carpentry-only trim at full quality, full-drift guard 12, real rug) and both queued to
   rebuild after kitchen/bath/bedroom. Review every frame of each room before publishing.
5. At handoff a queued job was building family then dining stages; check
   `work/family-farmhouse/final/` and `work/dining-deco/final/` for frames before rerunning.

**Known lessons (don't relearn):** cut-out layers were abandoned (lost rods, clipped
shadows); whole frames only. Lightning (8-step) draws foliage and small styling as flat
graphics: use `workflow: edit-reflatent-full` for those pieces. Prompt lamps/pendants as
switched off. Each piece has its own `negative`. Edits re-light the room slightly: lockDown's
brightness-only light match handles it. Room specs are generated by
`tools/room-lab/rooms/make-specs.cjs`, but it OVERWRITES pinned seeds: once a room is being
picked, edit its JSON directly.

**Before merge:** publish at least two rooms (tabs), rerun the full gates in CLAUDE.md,
Lighthouse on `/` (hero stays LCP, a11y 100), measure home weight with real rooms, update
`tools/room-lab/README.md` (still describes v2 publish in places), then PR.

### Art-direction rebuild, follow-ups (phases 1 and 2 both live)

Phase 2 (all seven interior pages, the page-builder blocks and the portfolio
templates) went live 2026-09-30 via PR #58 (3c17ab8). Left:

- **Content fixes for Staci**: the E-Design price, the "reveal" accent, the
  "30 miles" wording and the em-dashes are fixed by the 2026-10-01 scripts
  above once they are applied. Still open: interior hero photos are wide phone
  shots (Contact shows her children), best swapped for close-ups or her brand
  shoot.
- **Google reviews sync (Nathan):** apply for Google Business Profile API access
  (Google Cloud project + access request form); Staci signs in once. Until then
  Staci adds each new review in Studio, Content > Google reviews. Field map and
  plan: docs/agent/sanity.md, "Google reviews". Place ID
  `ChIJn4hYoY0EZiMRZGWh-Gtr6kQ` is already in Site settings.
- **Staci's answers for the next design release** (docs/design/2026-09-30-design-debate.md,
  last section): the true E-Design price, the $225 visit length and written-plan
  promise, the 60-day credit, and a first room-story client. The fan-deck price
  ladder, the $225 page and the room story wait on them.
- **Dead code after phase 2: DONE 2026-10-28** (refoundation phase E): all of
  it deleted in one commit, with the hero slideshow CSS that only
  `HeroBackground.astro` used.
- **Remove the unused @fontsource packages** (cormorant-garamond, pinyon-script,
  source-sans-3 variable, and now the static `@fontsource/source-sans-3` too: the
  share cards moved to Zodiak and General Sans on 2026-09-30). Check nothing
  else imports each (BaseLayout, BrandKit and FeaturedTestimonial mention
  Cormorant), then drop them and their `_headers` / globals.css comments in one
  commit.
- **CI and Lighthouse build without a Sanity read token** (still true after card 138: the committed snapshot is the anonymous view on purpose, so private documents are not committed to a public repo; a token-backed export would add them). Anonymous reads
  return only the page singletons (dotted _ids like `service.*` are private),
  so `ci.yml` and `lighthouse.yml` audit pages with no services, testimonials
  or process steps. Staging was fixed on `claude/redesign` (2026-09-29) by
  passing `SANITY_AUTH_TOKEN` as `SANITY_API_READ_TOKEN`; do the same for the
  CI build/Playwright job and the Lighthouse job so the gates see real pages.
- **Parity baselines: DONE 2026-10-28** (refoundation phase E, 20 routes
  recaptured from the post-cleanup build). Was: (`scripts/.parity`) will differ everywhere after the
  rebuild by design. Recapture them from the merged build, after checking the
  static build still carries no `data-sanity` attributes (checked 2026-09-29:
  none).

### From the 2026-09-29 site-features branch

- **Port the link-health fork up to the starter.** `scripts/check-live-links.mjs`
  is a deliberate fork of the starter's card 42 (marker dropped so sync-check
  leaves it alone). The canonical sweep, run against this dataset, probed 222
  links that were all `cdn.sanity.io` image assets and never looked at
  `shopItem.affiliateUrl`, `testimonial.reviewUrl` or the `navItems` menu. The
  fix that generalises: walk every published non-system document for
  whole-string http(s) values instead of listing field names, skip the asset CDN,
  and write `$GITHUB_STEP_SUMMARY`. Needs a PORTS.md card in the starter (do not
  edit the starter from a site session); `scripts/propose-drift.mjs` can draft it.
- **The mobile drawer has no Search entry.** The header shows a search icon beside
  the hamburger on phones, but `MobileNav.tsx` (owned by another workstream in this
  batch) was not touched. Add a "Search" row to the drawer.
- **The `parity` normalizer gained rule 5 (island uid)** in
  `scripts/page-parity.mjs`; other branches hit the same false diff and may add the
  same rule. Keep one copy when merging.
- **The Studio Presentation preview does not draw announcements** (the preview shell
  is chrome-less by design). Verified on the built site instead; the Studio's
  location panel for an announcement says so.

### Found in the 2026-09-29 tier-2 hardening

- **`/preview/**` has no Content-Security-Policy.** Cloudflare applies
  `_headers` only to static responses; the preview routes are SSR, so they
  answer with no CSP and no `frame-ancestors` (checked on production). The fix
  is to set the header from the SSR code (middleware or the preview route),
  with the Studio grants plus `frame-ancestors 'self'`. Not done here because
  the preview routes belonged to another workstream that day.
- **The home hero's rotating word is the whole of the home page's CLS
  (0.033 on Lighthouse mobile).** `Hero.astro` swaps "Creating" for
  "Lived-in" / "Considered" / "Quiet", each a different width, so the h1
  re-wraps and Lighthouse logs four layout shifts on it. The font work cut
  `/services` from 0.027 to 0.0006 but cannot touch this one. Fix options:
  reserve the widest word's width on the rotating span (inline-block,
  min-width), or move the rotator to the end of a line. A design call.
  **Decided 2026-09-29: leave it.** Reserving the widest word's width (all
  words stacked in one grid cell) did take CLS to 0, but left a wide gap after
  "Creating" at every width, which looks worse than a 0.031 shift that is
  already inside Google's "good" range (< 0.1). Revisit only with a rotator
  that sits at the end of a line.
- **Starter fold-back candidates (PORTS.md card 22).** (1) The rename-and-rename-
  back loop that `src/lib/redirect-guard.ts` guards against at build lives in
  the canonical `slugRedirect.tsx`: when a page moves back to an address, the
  action should delete (or retarget) the redirect whose `from` is the new
  address. (2) Under `wrangler dev`, a second `_headers` rule for `/_astro/*`
  holding only `! Content-Security-Policy` both failed to remove the CSP AND
  wiped the adapter's immutable Cache-Control for that path (answered
  `max-age=0`); one rule carrying both lines works; any family repo that
  adds an `/_astro/*` rule must carry the Cache-Control itself.

### Other queued items

- **`OPERATIONS.md` still describes the old two-package world, and this session
  could not touch it.** It was already modified in the working tree when the
  2026-08-28 upgrade started (an uncommitted "Meet Staci bio" launch-blocker
  line), so it was left alone deliberately rather than merged blind. Stale
  sections to fix on the next pass: the Deploy section (`npm run deploy` is now
  `wrangler deploy -c dist/server/wrangler.json`), the whole "Studio deploy" /
  "run studio:deploy after every schema change" block (there is no studio deploy
  any more), and the `npm --prefix studio` invocations. `CLAUDE.md`,
  `docs/agent/deployment.md`, `docs/agent/sanity.md`,
  `docs/agent/stack-and-config.md` and `docs/TESTING.md` were all updated in the
  same session and are current.
- **Radix dropped `aria-controls` from accordion triggers, and we accepted it.**
  The mandated clean lockfile re-resolve floated `@radix-ui/react-accordion`
  1.2.12 → 1.2.20, which stopped emitting `aria-controls` on the trigger button.
  Checked in a real browser 2026-08-28: it is absent after hydration too, both
  open and closed, so it is a deliberate upstream removal rather than an SSR
  artifact. The association survives through the panel's `aria-labelledby` back
  reference plus `aria-expanded`, WCAG does not require `aria-controls`, and the
  axe sweeps (light and dark, 140 tests) stay green. Left as-is rather than
  pinning `radix-ui`, because pinning would freeze the whole primitive set to
  keep one optional attribute. Revisit if a screen-reader pass finds the
  accordions harder to follow.
- **`@astrojs/cloudflare` 14 copies `.env` into `dist/server/.dev.vars`.** Noticed
  2026-08-28. It is how the adapter hands build-time vars to `wrangler dev`, and
  `dist/` is gitignored so nothing leaks to the repo, but it does mean the build
  output on disk contains `SANITY_API_READ_TOKEN` and
  `SANITY_API_WRITE_TOKEN` in plain text. Worth knowing before anyone zips a
  `dist/` for someone or points a CI artifact upload at it. Not worth working
  around today.
- **`sonner` markup moved too, harmlessly.** Same re-resolve took sonner
  2.0.7 → 2.0.8, which adds `data-react-aria-top-layer="true"` to the Toaster's
  `<section>`. Recorded here only so the next parity re-capture is not a
  mystery.

- **White on Warm Bronze is a 4.06:1 near-miss.** `--primary-foreground`
  (#FFFFFF) on `--primary` (#9C7661) in the light `:root` map measures 4.06:1,
  under the 4.5:1 AA body-text bar. It is defensible for filled bronze buttons,
  whose labels are short and set at button sizing, so
  `src/lib/theme-tokens.test.ts` asserts the 3:1 large-text/non-text bar it does
  hold and says so in a comment. The real fix is one of two things: darken the
  filled-button surface toward `--primary-accent` (#7A5D4C, 6:1 with white), or
  pin white button labels at >=18.66px bold. When either lands, raise that one
  assertion to `AA_BODY_TEXT`.
- **Meta-refresh stubs for switched-off sections (out of the sitemap since
  2026-09-28); none is live now.** (Checked 2026-10-03: `https://reiddesignllc.com/portfolio/` answers a real page, no refresh tag, since the Portfolio switch went ON 2026-10-02; the other eight sections were removed outright.) `tests/routes.ts` `hiddenRoutes` still lists `/portfolio` as a smoke-only entry; trimming it is a code change. The original note: `tests/routes.ts` `hiddenRoutes` documents this fully:
  sections switched off in `siteSettings.sectionVisibility` make the page call
  `Astro.redirect('/')`, which a static build bakes into a ~275-byte stub with
  no `lang`, no `<main>`, no `h1`, no analytics tag, and a
  `<meta http-equiv="refresh">`. Those stubs fail five axe rules. The axe sweeps
  are scoped around them so the suite stays honest rather than
  green-by-omission. The sitemap half is done (the `astro.config.mjs` filter
  reads the same flags). Still open: the stubs answer 200 at their URLs; the
  clean end state is turning the sections on once their content is real. See
  `migration-docs/05-reid-design-2.0-changes.md`.
- **`scripts/lib/sanity-lib.mjs` is installed but no script uses it yet.** It is
  the shared seed/patch plumbing (token-authed client, dry-run-by-default apply
  gate, Portable Text builders, idempotent asset uploader). The 46 existing
  ad-hoc `patch-*.mjs` / `seed-*.mjs` scripts were deliberately NOT refactored
  onto it: they are one-shot, most have already run against production, and
  rewriting them buys nothing while risking a re-run. Use sanity-lib for **new**
  scripts, and take the dry-run gate seriously.

## Recently closed

- 2026-10-28, refoundation phase D PR 3: Services and E-Design offer the photo hero as an Opening style (card 189, opt-in, unset on both); the street and hours stay hidden until ticked (card 196 riders).

- 2026-10-28, refoundation phase D PR 2: the one scale named on Reid's existing values (pixel-identical on every route), the shape contract on the builder blocks' pictures (card 188).

- 2026-10-28, refoundation phase D PR 1: the gallery block opens the photo viewer (card 124; the wide photo already did), an empty optional button no longer blocks Publish (card 178), the script accent matches whole words (card 200).

- **2026-10-13, /privacy names Cloudflare's edge beacon.** The zone's Web Analytics
  automatic setup injects the beacon on every HTML page, so "How traffic is measured"
  now says Cloudflare counts visits without cookies, beside the Google Analytics
  paragraph. It is code, not Sanity copy (PORTS.md card 54): `cfEdgeBeacon` in
  `src/pages/privacy.astro`, which needs setting to `false` if automatic setup is
  ever switched off. The seed's stale "There is no Google Analytics" line is gone too.
  **Resolved 2026-12-14:** automatic setup was switched off (manual JS snippet), the
  site renders its own beacon from the `PUBLIC_CF_ANALYTICS_TOKEN` build variable,
  and `cfEdgeBeacon` is now `false`; `/privacy` still says Cloudflare counts visits.

- **2026-10-02, Portfolio switched ON** (Site settings > Section visibility, set by
  script at Nathan's request; live about 2 minutes later via the publish webhook).
  There is no published project yet, so `/portfolio` shows its empty state until
  Staci publishes the First room story. Live check the same day: new FAQ and
  service wording present, old text gone, Home accessibility 100.

- 2026-10-02: mid-market content scripts applied; Studio guide re-seeded (no
  review count); duplicate Builder & realtor service card archived. Notes:
  the midmarket patch now accepts the em-dash form of the SEO titles;
  `strip-em-dashes.mjs` skips `testimonial` documents (a client's review is
  verbatim, never rewritten). Retired journal entry
  `plainfieldFamilyRoomWalkthrough` deleted to free the sample projects.
- **2026-10-02, Home accessibility back to 100.** Lighthouse `target-size` on the
  services band link ("Message Me to Get Started"): the chips' entry animation
  parks them 3rem lower than rest, on top of the link, until they scroll into
  view, so an audit that never scrolls saw it covered. `.chips__foot` now sits
  above the chips (`position: relative; z-index: 1` in `PaintChips.astro`). Home,
  Services, E-Design and About all score 100 on mobile and desktop settings.
  Live was 96 before this. CI never caught it because the token-less CI build
  has no services band.
- **2026-10-02, mid-market content applied.** Home/About/Services/Process/Contact/
  FAQ copy and titles, the single $695 E-Design package, the em-dash sweep of the
  dataset, the draft "First room story" (the three samples were already gone),
  and `public/llms-full.txt` from live data. Built and checked at 390 and 1280:
  no overflow, no em-dash on any page title, Home/Services/E-Design/About read
  right. Gates: check 0 errors, format clean, 607 unit tests, 142 Playwright
  (axe included), links, parity 13/13 (baselines refreshed for the new copy).
  Lighthouse accessibility 100 on Home, Services, E-Design and About.

- **2026-10-01, design pass follow-ups closed.** Nathan checked the live
  site: the room-photo cards look good, the Google map on Contact looks
  good, and the Google-cookie line is in Staci's privacy policy. The sketch
  map's towns item went with the sketch map (deleted; the home band now uses
  the Google map).
- **2026-09-30, window light removed.** Nathan looked at it and did not like
  it, so the WebGL layer was deleted rather than tuned.
- **2026-09-29, parity baselines recaptured (branch `claude/reid-followups`).**
  Stale since 2026-08-28. Against a production-like build of this branch the
  old set scored 10/20, and the measured diffs were: the favicon, manifest and
  Sanity-preconnect links on 9 pages, the empty `{}` FAQ and services JSON-LD
  (the old swallowed read; FAQ now carries 19 questions), the 404 page's share
  image, and the `/studio` island uid.
  Recaptured once from a clean build with `PUBLIC_GA_ID=G-YSVYFME1FT` set, the
  way the production Workers Build builds; 21 routes now (`/search` joined).
  Two further clean builds each compared 21/21 PASS. **Compare with the same
  variable set**, or the 10 real content pages (not the redirect stubs or the Studio) differ by exactly the GA snippet.
  Detail in `docs/TESTING.md`, "The parity harness".

- **2026-09-29, "Copy share link" 404 on a project, journal post or guide
  (branch `claude/reid-followups`).** The preview route now draws
  `/preview/portfolio/<slug>`, `/preview/journal/<slug>` and
  `/preview/guides/<slug>` through the same body component the live page uses
  (`src/components/detail/*`, extraction parity 27/27 with every section on),
  and the share action is offered only where the route can draw the link, from
  one list (`src/sanity/preview-routes.ts`; the quiz and calculator lost it).
  Under `npm run preview`: all six detail previews 200, `data-draft="1"` with
  the fingerprint cookie; production answered "No document found" for the same
  paths before. Detail in `docs/agent/sanity.md`.
- **2026-09-29: Studio deep links 404 (same branch).** `public/_redirects`
  proxies `/studio/* /studio/ 200`, and `src/sanity/lib/studio-deep-link.ts`
  moves the path into the hash before the Studio starts. Under `npm run
preview`: `/studio/media`, `/studio/structure/pages`, `/studio/presentation`
  200 with the Studio CSP; chromium lands on `/studio/#/media` etc. with no
  console errors beyond localhost CORS.

- **2026-09-29, three "Older" needs-a-human items were already done; the
  registry had not caught up.** Verified that day, read-only:
  - `SANITY_AUTH_TOKEN` exists. `.github/workflows/sanity-backup.yml` has
    succeeded on its nightly schedule every night checked (2026-09-25 through
    2026-09-29, `gh run list --workflow sanity-backup.yml`), with the export
    job running about two minutes, so there IS a dataset to restore from.
  - `SITE_URL` is set, to `https://reiddesignllc.com` (the main session set it
    2026-09-29; `gh variable list`), and `uptime.yml` runs green against it.
  - The DNS cutover happened weeks ago: `reiddesignllc.com` answers from
    Cloudflare with this Worker's own headers (`Server: cloudflare`, our
    `frame-ancestors` CSP). The canonical URLs, sitemap and JSON-LD `@id` in
    `src/data/site.ts` are true statements now.
- **2026-09-29, tier-1 correctness pass (branch `claude/tier1-correctness`).**
  PORTS.md cards 52, 55, 56 and 57 ported: `MobileNav` at `client:idle`; build
  reads always on the Sanity CDN; one `sanityFetch` read path that throws in a
  production build and retries twice; every static route's page-level
  `.catch(() => null)` removed so a failed read fails the build instead of
  shipping empty pages; dynamic routes refuse to publish a listed doc as a
  redirect; the preview routes check the cookie's VALUE (`isStudioPreview`)
  rather than its presence. Also `.gitattributes` (LF) and Tailwind
  `@source not` for `scripts/.parity` and `docs/`. Detail in
  `docs/agent/changelog.md`.

- **2026-08-28: Astro 6.3.8 → 7.2.9, `@astrojs/cloudflare` 13.5.5 → 14.2.4,
  wrangler `~4.110.0`.** `scripts/with-workerd.mjs` is no longer an unwired
  safety net: `npm run build` runs through it. Also landed with the upgrade:
  `session: false` (the adapter was declaring a `SESSION` KV binding with no
  namespace id, which would fail the deploy), `nodejs_compat`, and the removal
  of `not_found_handling: "404-page"`. Verified in the generated
  `dist/server/wrangler.json`: no `legacy_env`, no KV bindings, and a real
  `wrangler dev` serves every static route, the SSR routes, and a 404 page for a
  miss. **The `vite: ^7` override had to go**: Astro 7 peers vite ^8 and its
  static build died on "Could not find the prerender entry point in the build
  output. This is likely a bug in Astro", which was a silently downgraded vite,
  not a bug in Astro.
- **2026-08-28, the nested `studio/` package is gone.** Folded into the root on
  the Sanity 6.9.1 pin set, Studio embedded at `/studio` via `@sanity/astro`.
  One node_modules, one `@sanity/ui`, one `styled-components` (verified on disk
  and in the bundle). `sanity-plugin-iframe-pane` was dropped with it: it
  depends on `@sanity/ui` by caret, which would float off the pinned 3.5.4, and
  the Presentation tool replaces what it did. PORTS.md card 10.
- **2026-08-28, live preview + in-canvas section controls.** Verified end to
  end locally against `wrangler dev`: 401 on a bad preview secret, 302 and a
  perspective cookie on a real one minted through
  `@sanity/preview-url-secret/create-secret`, `/preview/live` 403 without the
  cookie and 200 `text/event-stream` with it, preview pages rendering
  draft-aware with stega markers, and the `data-sanity` attribute count matching
  a GROQ count of the section array on three pages (`aboutPage.pageBuilder` 7/7,
  `servicesPage.pageBuilder` 6/6, `faqPage.additionalSections` 0/0). PORTS.md
  cards 10, 11 and 17.

- **2026-08-27, the Playwright suite is finally in CI.** `tests/`,
  `playwright.config.ts` and `@axe-core/playwright` had been in the repo for
  months while `ci.yml` never ran any of them, so the pipeline reported green by
  omission. Verified 140/140 passing locally, then wired as a real gate (no
  `continue-on-error`) with an html report artifact. PORTS.md card 8.
- **2026-08-27, stale committed Sanity types can no longer ship green.**
  `npm run build` does not chain typegen, so `src/lib/sanity.types.ts` is
  committed by hand. CI now regenerates it and fails on a diff. Verified
  byte-stable across two runs first. PORTS.md card 5.
