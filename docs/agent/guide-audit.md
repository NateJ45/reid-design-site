# Site Guide audit (2026-12-19)

Every guide and tour, checked against the new Studio (starter card 241) before the rewrite into wiki pages. Delete this
file once its points are done.

**How it was checked.** Every button, tab and box a guide names was looked up in the Studio's code, and the main screens
were read on the test bench signed in as an editor. Rows marked **look** still need a look on screen; they are gathered
at the end.

**Result: 39 guides.** 19 have a step or a name that is wrong today, 4 have the right words beside an old picture, and 16
read true. Of the 4 tours, two have a stop to reword.

## What moved, and which guides it breaks

| The guides say                                         | The Studio has                                                                                | Guides                                                                       |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `Publish` is at the bottom right                       | A large `Publish` at the top right, and a second one at the foot                              | start-here                                                                   |
| "The small arrow beside `Publish`"                     | Three dots beside the lower `Publish` (the same menu is behind the three dots at the top)     | reuse-sections, share-a-preview, check-page, undo, trash                     |
| `Pages` in the menu, then `Home`, `About` or `Contact` | `Pages` opens on the tab `Pages you build`. The main pages are under the tab `Built-in pages` | about-off-the-clock, enquiries, home-hero, edit-a-page                       |
| The `Page layout` box is near the top                  | It is on the tab `Layout & order`. Long pages are split into tabs                             | extra-sections, about-off-the-clock (`Personal` tab), home-hero (`Hero` tab) |
| "Pick up where you left off" on Home                   | `Needs you`                                                                                   | housekeeping                                                                 |
| Home, `Your pages`, `Google rating`                    | Home has no `Your pages` card. The button `Update your Google rating` opens the right tab     | ask-for-review                                                               |
| "Start Here" in the Content list                       | `Your business` in the menu, then `Grow your studio`                                          | portfolio-photo-tips                                                         |
| The clock icon at the top right                        | A `History` button under `Publish`                                                            | undo                                                                         |

## Every guide

Slug, then what to do. "True" means the words hold; it still gets the new layout.

### Start here

| Guide                  | State        | What to change                                                                                                                                                                                                                 |
| ---------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `start-here`           | Out of date  | Where `Publish` is; `Discard changes` is behind the three dots.                                                                                                                                                                |
| `studio-home`          | Out of date  | Follow Home's real order: the buttons (now with `Quick update`), On your Portfolio, What clients see, Recent edits, then Needs you, This week, Your website, Coming up, visitors. Add the help links at the foot. Old picture. |
| `website-status`       | Out of date  | Home's card now says `Live`, `Updating`, `Taking a while` or `Update failed`; the guide has only the words of the line at the top of the screen. `Update failed` is not covered at all.                                        |
| `help-panel`           | Old picture  | The button is now a question mark icon. Add the `How to` chips beside boxes, and `Before you publish`, which sits next to it.                                                                                                  |
| `studio-on-your-phone` | True, shared | Comes from the shared `phoneGuides.ts`.                                                                                                                                                                                        |

### Portfolio

| Guide                  | State       | What to change                                                                 |
| ---------------------- | ----------- | ------------------------------------------------------------------------------ |
| `portfolio-photos`     | Old picture | Add the menu row `Portfolio photos`. `Show all` opens the rest of a long list. |
| `portfolio-photo-tips` | Out of date | The way to the longer checklist.                                               |

### Pages and words

| Guide                 | State          | What to change                                                                                                                                                                                                 |
| --------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `edit-a-page`         | Out of date    | Live preview has the tabs `This page` and `All pages`, and clicking words on the page needs `Edit mode` on. `Desktop` and `Phone` sizes are not mentioned. Its picture is a drawing, not the Studio.           |
| `extra-sections`      | Out of date    | The `Layout & order` tab. Live preview now lists the page's sections on the left, with drag, a three dots menu and `Add a section`; that is the easiest way and the guide does not have it. Split (see below). |
| `section-kinds`       | True           | Group and block names are pinned by `reid-section-lists.test.ts`. Best as a table. Copy and paste of a section is missing.                                                                                     |
| `add-a-page`          | True           | `SEO` boxes may now sit in the side column: **look**.                                                                                                                                                          |
| `page-templates`      | True           | Best as a table.                                                                                                                                                                                               |
| `reuse-sections`      | Out of date    | Three dots, not an arrow. `Saved sections` is a tab on `Pages`.                                                                                                                                                |
| `synced-sections`     | True           |                                                                                                                                                                                                                |
| `seasonal-patterns`   | True, **look** | Three of the sections it names are still drafts (PENDING.md). Check they appear in `Add a section` before promising them.                                                                                      |
| `accent-word`         | Out of date    | The box is called `Script-font accent word`, `Handwritten accent word` or, on Home, `Accent words`. On Home it takes a word or short phrase and sets it in italic, not in the handwriting.                     |
| `announcement`        | True           | Add which pages it shows on, and how often a popup opens.                                                                                                                                                      |
| `section-visibility`  | True           |                                                                                                                                                                                                                |
| `about-off-the-clock` | Out of date    | `Built-in pages`, then the `Personal` tab.                                                                                                                                                                     |
| `rename-a-page`       | Out of date    | The box is called `Web address`, and the list is the tab `Redirects`.                                                                                                                                          |
| `share-a-preview`     | Out of date    | Three dots, not an arrow.                                                                                                                                                                                      |
| `check-page`          | Out of date    | Three dots. Say how it differs from `Before you publish` and the Checkup.                                                                                                                                      |
| `undo`                | Out of date    | Three dots, `History`, and the `Undo` some messages offer right after a change.                                                                                                                                |
| `menus-and-footer`    | True           |                                                                                                                                                                                                                |

### Services, prices and reviews

| Guide            | State       | What to change                                                                                                  |
| ---------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| `prices`         | True        | Add the menu row `E-Design prices`.                                                                             |
| `google-rating`  | Old picture |                                                                                                                 |
| `add-review`     | Old picture | The full editor calls the boxes `Quote` and `Attribution`; name them. Add the list's tabs (`Google`, `Hidden`). |
| `press`          | True        |                                                                                                                 |
| `availability`   | True        | Opening hours, the address and holiday closures are on the same page and no guide covers them.                  |
| `enquiries`      | Out of date | `Built-in pages`, then `Contact`. Old picture.                                                                  |
| `ask-for-review` | Out of date | The way to the link.                                                                                            |
| `add-question`   | True        |                                                                                                                 |

### Pictures

| Guide            | State       | What to change                            |
| ---------------- | ----------- | ----------------------------------------- |
| `images-and-alt` | True        | Updated 2026-12-19 for the Media library. |
| `home-hero`      | Out of date | `Built-in pages`, then the `Hero` tab.    |
| `instagram`      | True        |                                           |

### Housekeeping

| Guide          | State       | What to change                                                                                                                          |
| -------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `quick-update` | Out of date | It promises eight jobs; there are seven. It says everything goes live straight away, but a photo is saved as a draft. Two old pictures. |
| `trash`        | Out of date | Three dots. A list row's own menu can do it too.                                                                                        |
| `seo-fields`   | True        | **look**: these boxes sit in a side column headed `Google` on a wide screen.                                                            |
| `housekeeping` | Out of date | `Needs you`. The "Never click Remove field" warning deserves its own heading.                                                           |

## Tours

| Tour               | State           | What to change                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------ | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `first-run`        | One stop to fix | Run on screen at desktop and phone width: all 8 stops appear and the highlights land. The last stop says Home has a card for asking Nathan; it is a row of links at the foot of Home. On a phone the `This week` card covers the top of the thing it points at, and the Quick update and Live preview stops have no highlight because the menu is closed. Consider a stop for `Search or jump to`. |
| `home`             | Words true      |                                                                                                                                                                                                                                                                                                                                                                                                    |
| `quick-update`     | One stop to fix | Run on screen. The first stop says everything goes on the website straight away; `Post a photo` saves a draft.                                                                                                                                                                                                                                                                                     |
| `portfolio-photos` | Words true      | Its last stop lights the lower `Publish`, not the larger one at the top.                                                                                                                                                                                                                                                                                                                           |

The What's new notes are dated history. Leave them.

## Missing for the new Studio

- **Find your way around**: the menu, `Search or jump to`, `New`, collapsing the menu, keyboard shortcuts.
- **Work with a list**: search, sort, the tabs, and changing several at once.
- **Use Live preview**: the section list, `Edit mode`, phone size. Split out of `edit-a-page` and `extra-sections`.
- **Your photo library** (`Media`): split out of `images-and-alt`, keeping the warning about deleting.
- **Opening hours, address and holidays**: in `Business info`.
- **Take something off the website without deleting it.** The three dots on a review (and other list items) have `Take off the website`. Pages do not; they go to the Trash.
- **Something's wrong?**: changes not showing, `Publish` greyed out, a form message that never came, an "Unknown field" box.

## Split, merge, drop

- Split `extra-sections` into moving and hiding (stays at its address) and the new Live preview page.
- Drop nothing. `page-templates` and `synced-sections` are short enough to fold into their neighbours, but their addresses
  must keep working, so they stay unless the shared layout can forward an old address.

## Proposed sections

New pages are marked with a plus. Everything else keeps its slug.

1. **Start here**: start-here, + find your way around, studio-home, website-status, help-panel
2. **On your phone**: quick-update, studio-on-your-phone
3. **Your portfolio and photos**: portfolio-photos, portfolio-photo-tips, images-and-alt, + your photo library, home-hero, instagram
4. **Prices, reviews and questions**: prices, add-review, ask-for-review, google-rating, press, add-question, + work with a list
5. **Change a page**: edit-a-page, + use Live preview, extra-sections, section-kinds, accent-word, about-off-the-clock, section-visibility
6. **New pages and saved sections**: add-a-page, page-templates, reuse-sections, synced-sections, seasonal-patterns, rename-a-page, share-a-preview
7. **Business details and notices**: availability, + opening hours and holidays, enquiries, announcement, menus-and-footer, seo-fields
8. **Check, undo and tidy up**: check-page, undo, trash, + take something off the website, housekeeping, + something's wrong?

That is 46 pages: 39 today and 7 new.

## Still needs a look on screen

- The `home` tour (it did not start on the bench) and the `portfolio-photos` tour.
- `Discard changes`, with an unpublished draft open.
- The `SEO` boxes on a page Staci built, and the three draft saved sections in `Add a section`.
- The Trash list.
- The pictures: `public/guide-shots/` all show the old Studio, and `publish-button` has none. Retake or remove.
