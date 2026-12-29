# Plan — folio in kolbox: one app frame, fxr's

**Raised:** 2026-12-06, the user, on `apps/folio` (localhost:5217). Points verbatim:
- P1 "please can you fucin gfix folio? its disgusting, it follows no rhyme or reason, everything is disjointed"
- P2 "what has to happen such that you can make it look like kolbox ? can you plan that?"
- Carried from plan-2026-12-06-folio-home: P11 "fxr can be a good reference BUT NOT AS AN ABSOLUTE LAW"; his review of `/library` "nothing uses kolbox or fxr components"; the New document button "plus on the right".
**Status:** BUILT — 2026-12-06. W1 to W6 built and measured, nothing published (phase log `docs/operations/09-phase-log/2026-12-06-folio-in-kolbox.md`). W7 waits on him: 7.1 his eye, 7.2 his review, 7.3 the kol-website tickets once published.
**Shape:** W › phase › list.
**Laws carried:** one component set, a theme is values only (ARCHITECTURE §8); a local copy of what KOL ships is a defect; no import from kol-fxr; never rm, retired parts go to `_local/retired/`; an edge surface is a Rail; he publishes; Figma waits on his review of the code.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording. Added for this plan, because the last one closed on numbers nobody looked at: **no phase is marked built until its pair (fxr's screen and folio's, 1440×900 dark, same crop) is in `_local/screenshots/` and the box read is in `_local/retired/408-component-versions/161-folio-kolbox/`.**

## What is true today (looked at 2026-12-06, pictures in `_local/retired/408-component-versions/161-folio-kolbox/`)

Folio already has kolbox's colours (`data-theme-variant="kolbox"` on the root). It does not look like kolbox because it is **a website frame holding app parts**:

- **The frame.** Every screen sits under an 88 masthead (a 38 wordmark, centred shelf tabs, Search, Settings) and a 48 page gutter. kolbox has no masthead: a 240 Rail on the left carries the places, a 49 top bar carries the breadcrumb and the actions, the page fills the rest (fxr `#/home`, `fxr-home.png`).
- **The type.** A 72 page title, a 56 count, 28 section heads with "01" numbers, uppercase eyebrows. kolbox's chrome tops out at 16.
- **The library** (`folio-library.png`). A hero block, a count with a drawn shelf, a tab strip, a carousel, a continue card, then a table, each in its own style. fxr's Home is one thing: a list or a grid of files with two filters and a view toggle.
- **The reader** (`folio-reader.png`). Three columns under the masthead; the contents list prints raw markdown (`[LP](/library/vault/…`); a second Library tree sits under it; the cover has its own column.
- **The writer** (`folio-new.png` beside `fxr-write.png`). Inside, it equals fxr's writer. Around it, the masthead and a menu row take 144 of the window's height that fxr does not spend.
- **The colours.** 240 uses of `folio-*` classes (`text-folio-muted` 113, `border-folio-rule` 56, …) reach kolbox through an alias block in `apps/folio/src/index.css`, so no part says which kolbox role it is on.
- **KOL already ships the frame.** `CatalogPage` (its `browser` shape: sidebar, top bar, main), `CatalogGrid`, `ContentCard` with `file`, `Table`, `Rail`, `RailHeader`, `TreeRow`, `Breadcrumb`, `EditorShell`, `ToolRail`. fxr's `HomeRail`, `NavRow`, `BrowserTopBar` and `FileCard` are its own copies of those.

## Decided (his word 2026-12-06: "you use common sense and logic to figure out any open questions youself")

- `/` and `/library` become one screen, the library in kolbox's browser. The WATERCOOLER hero stays at `/landing` and nowhere else.
- The masthead leaves folio's own screens. The name "Folio" sits in the Rail's header, as "Home" does in fxr's.
- The jackets stay: they are the books' covers, drawn as the card's cover, as fxr draws a file's thumbnail.
- The reading text keeps the `folio` markdown set. kolbox is the frame around the page, not the page.
- Chrome questions that come up while building are settled the same way: what fxr's screen does, unless folio's job differs, and the choice is written in the phase, not asked.
- The reference is fxr's running screens read by Playwright. Where folio's job differs, the difference is one stated line in the phase.

## W1 — The frame (P1, P2)

**Cause:** folio draws a site frame; kolbox is an app frame.

### 1.1 — One frame for every screen
- A `FolioFrame` built from `CatalogPage` `browser`: the Rail (header "Folio" with its menu, the search field, All books, Continue reading, the seven shelves with their counts, Drafts; Settings and Shortcuts at the foot) and the top bar (`Breadcrumb`, then the screen's actions).
- `/`, `/library` and the reader use it. `Masthead`, `Frame` and `Page` in `Chrome.jsx` go to `_local/retired/`; `/landing` and `/mockups` keep `ShellHeader` as they are.
- Search opens `CommandOverlay` from the Rail's field; Settings opens the same popover from the Rail's foot.
- Acceptance: 0 `ShellHeader` on `/`, `/library`, a document and `/new`; folio's Rail and top bar read box for box against fxr's Home (rail width 240, row height, row type, lit row fill and radius, top bar height 49, breadcrumb x), 0 differing boxes outside the row labels; the open shelf's row carries `aria-current="page"`.

### 1.2 — Chrome type on kolbox's roles
- Every text outside the reading column takes a `kol-ui-*` role. The 72 title, the 56 count, the 28 numbered heads and the uppercase eyebrows go.
- Acceptance: 0 `kol-reader-*` classes outside the reading column; on `/library` and `/new` no computed font size above 16.

### 1.3 — Colours on kolbox's roles, no alias
- Each `folio-*` colour class becomes the kolbox role it aliases today; the alias block in `index.css` goes to `_local/retired/`.
- Acceptance: 0 `folio-` colour classes in `apps/folio/src` outside `/mockups` and `/landing`; a pixel compare of `/library` before and after 1.3 alone differs by 0.

## W2 — The library is kolbox's browser (his "nothing uses kolbox or fxr components")

**Cause:** the page was built from a site mockup, a section per idea.

### 2.1 — List and grid
- One list, two views, as fxr's Home: `Table` (Name with its jacket chip, Shelf, Call number, Modified, Chapters, Languages; sorted by a click on the head) and `CatalogGrid` of `ContentCard` `file` with the jacket as cover.
- The top bar holds the breadcrumb (Library, then the shelf), New document (`Button`, plus at the left), the sort `Dropdown`, the view toggle.
- The hero, the count, the tab strip, the Fresh carousel and the continue card leave the page; Continue reading is a Rail place that lists what is in progress.
- Acceptance: a box read against fxr's Home in list and in grid gives 0 differing boxes for row height, head type, cell x, card size, gap and card foot; 122 rows on All books; a head click sorts both ways; 0 console errors.

## W3 — The reader in the frame

**Cause:** the reader is its own three-column page.

### 3.1 — Rail, top bar, one column
- The Rail turns to the book: `RailHeader` (back to the shelf, the book's name), its chapters as `TreeRow`s with the open chapter's headings under it, the progress line. The second Library tree and the cover column go.
- The top bar: the breadcrumb (Library, shelf, book, chapter), the language toggle, text settings, Edit.
- The text is one centred column on the `folio` markdown set; a heading that is a link reads as a heading.
- Acceptance: 0 contents rows containing `](`; one lit row; the Rail's boxes equal W1's; the text column's width is `--container-column` and its centre is the main area's centre within 1px.

## W4 — The writer fills the window

**Cause:** the writer was set under the site's masthead and a menu row.

### 4.1 — No bars over it
- The writer starts at y 0 with `ToolRail` at the left (Library, Write), as fxr's. The File to Help menus move into the file name's menu; Find, Library and Rail move into the toolbar's more menu and their keys.
- Departures, stated: the document list lists folio's shelves; no account button.
- Acceptance: the writer's first box is at y 0; a box read against fxr's `#/write`, same empty document, gives 0 differing boxes outside the two departures.

## W5 — What the old look leaves behind

**Cause:** three theme words went onto KOL components this morning for a look folio no longer has.

### 5.1 — The three folio variants leave KOL, unpublished
- `ShellHeader variant="folio"`, `SectionHero variant="folio"` and `ContentCard variant="folio"` are theme words on a component, which ARCHITECTURE §8 forbids, and after W1 and W2 no folio screen uses them. They and their CSS go to `_local/retired/`, and their lines come out of `## Unreleased`. `Table variant="list"` (sorting, links) and `TabsRow choice` stay: they are jobs, not looks.
- `/landing` keeps the WATERCOOLER hero as folio's own part (`LandingHero`, in folio, on tokens, no hex, no raw width), full window, with one link into the library and no masthead.
- Acceptance: 0 `variant="folio"` in `packages/` and in `apps/folio/src`; `/landing` draws with 0 hex colours and 0 console errors; `pnpm validate` clean.

### 5.2 — The `/mockups` screens leave the app
- `FolioLibrary`, `FolioReader`, `FolioArticle`, `FolioIdentity` and the parts only they use (`parts.jsx`'s type constants, `FolioFrame`, `SectionHead`) go to `_local/retired/`, their routes with them. They are drawings of the old look and the drawings are in Figma. This settles verdicts 3, 4 and 5.
- Acceptance: 0 `/mockups` routes; 0 imports of a retired file; the build is green.

### 5.3 — Search rows carry their highlights
- `CommandOverlay`'s rows take `highlights` for the label and the body line; folio passes kol-search's ranges and `Marked` goes to `_local/retired/` (verdict 1).
- Acceptance: a search for a word in a document's body shows it marked in the row's body line; 0 uses of `Marked`.

### 5.4 — The fixture, one file per kind
- The old plan's W5.2. Record's data is in `apps/folio/src/fixture/data/` (122 books). Open one of each kind folio draws (book with chapters, document, twin, code, image, audio, video, PDF, originals); a kind record does not have is named, not invented.
- Acceptance: each kind present opens with 0 console errors; the kinds absent are listed in the phase log.

## W6 — Media in kolbox (was parked in AGENT-CONTEXT, Later: "I want a kolbox version of media")

**Cause:** KOL's media parts carry no kolbox values: 0 of `MediaPlayer`, `PlaybackBar`, `FileQuickLook`, `QuickLookFrame`, `MediaViewer`, `MediaTile`, `MediaLibrary` read the theme's variables for their fill, line, radius, control height or type, so under kolbox they draw the default look. A theme is values only (§8): no `variant="kolbox"`, the parts read variables the kolbox theme sets.

**A second skin, never a replacement (his word 2026-12-06: "it obviously shouldnt replace what we have just make another skin").** The default look is untouched; every phase proves it differs by 0 pixels.

**Where he views it (his word 2026-12-06: "kol-website has app/media it should also be here and there in settings i could switch skin"):** `apps/media` in this repo (6.0), with the skin switched in its settings. The same parts also show in folio's documents and on the showcase's component pages (the preview's Theme picker).

### 6.0 — `apps/media`, here, with a skin switch
- A copy of kol-website `apps/media` (`App.jsx`, `KindOverview.jsx`, `index.css`, `lib/settings.js`), as `folio` and `metric` are copies of real website apps: packages as `workspace:*`, its bucket API and sign-in replaced by `apps/media-fixture`, the Cloudflare scripts and workers left behind. Port 5218, root script `pnpm media`. Never published.
- Its settings Rail gains one row, **Skin: Default or Kolbox** (`TabsRow choice`), saved with the other settings; it stamps `data-theme-variant` on the root, so the whole app changes and nothing else is switched. Light and dark stay the footer's toggle, and work under both skins.
- The showcase's `previews/apps/media` (the MediaLibrary preview) stays as it is.
- Acceptance: `pnpm media` opens the explorer on fixture data with 0 console errors and 0 network calls off localhost; the Skin row flips the root attribute and survives a reload; with Skin on Default the app differs from kol-website's own (same fixture folder, 1440×900) by 0 boxes.

### 6.1 — The players
- `MediaPlayer` and `PlaybackBar` (the reader's audio and video, seen in `folio-reader.png`: a 48 bar, mono 16 timecodes, 20 icons): fill, line and radius from kolbox's field and line variables, buttons at kolbox's control height on its plain tone, timecodes on `kol-ui-meta`, the scrubber on the accent.
- Acceptance: in folio's reader the bar's height, button box, icon size, type size and radius equal fxr's `MediaPlayer` read at the same width, 0 differing boxes; the default theme's player differs by 0 pixels before and after.

### 6.2 — Figures and Quick Look
- `Figure` (image and caption in the text), `KindPreview`, `FileQuickLook` and `QuickLookFrame` (image, video, audio, PDF, markdown, text, code): frame, head, close and the PDF thumbnail Rail on kolbox's variables; the caption on `kol-ui-help`.
- Acceptance: one fixture file per kind opened in Quick Look under kolbox: 0 colours, radii or font sizes outside kolbox's variables (a computed-style read); default theme differs by 0 pixels.

### 6.3 — The picker and the library
- Folio's image picker (`ModalShell`, the bucket `TabsRow`, `ContentCard` `file` tiles) and KOL's `MediaLibrary`, `MediaViewer` and `MediaTile` on the same variables, so `apps/media` under Kolbox reads as fxr's Media screen.
- Acceptance: the picker's tile, gap and foot equal W2's grid card, 0 differing boxes; `apps/media` with Skin on Kolbox passes the computed-style read (0 colours, radii or font sizes outside kolbox's variables) on the explorer, the wall, the picker and the viewer; `pnpm validate` clean.

## W7 — After the build

### 7.1 — The reading sizes — his eye, once W3 is built
- Built to Figma's `folio` set. `kol-reader-chapter` and `kol-reader-section` stay, as parts of that set inside the reading column. If he lowers the body, it is one value in the set.

### 7.2 — Figma follows the code — after his review of the code (his word)
- The kolbox screens (library list and grid, reader, writer, the players and Quick Look) drawn in the library from the built code, by the Figma agent.
- Acceptance: each screen measured from the code; audit 0.

### 7.3 — Record takes folio's shape — a ticket to kol-website when W1 to W6 are published
- His words: "so record in kol-website can finally get its shape". A second ticket carries the Skin row to kol-website's own `apps/media`. The ticket names the frame, the parts and the versions; the work is kol-website's.
- Acceptance: the ticket is filed with the published versions in it.

## Order

W1 → W2 → W4 → W3 → W6 → W5 → W7. A pair in `_local/screenshots/` after each W.
