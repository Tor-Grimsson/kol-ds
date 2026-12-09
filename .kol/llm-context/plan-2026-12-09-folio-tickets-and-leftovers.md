# Plan — kol-website's three Folio tickets, and the leftovers of fxr-forks-home

**Raised:** 2026-12-09, his words: "open tickets and /p", "everything goes to the same plan". Tickets verbatim in `lobby/inbox/FolioDashboardSlot.md`, `FolioResumeFeature.md`, `FolioBrandBookMode.md`. Leftovers from plan-2026-12-09-fxr-forks-home.
**Status:** ✅ closed 2026-12-09. Open: nothing.
**Shape:** W › phase › list.
**Laws carried:** KOL owns every part an app draws; the host owns its data (Folio never holds resume or dashboard data); an optional feature absent changes nothing; type is a role class (rule 13).
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his words.

## W1 — Folio takes the host's features (kol-website tickets)

### 1.1 — The host's dashboard is a sidebar place and a route (FolioDashboardSlot) — ✅ 2026-12-09 (kol-folio 0.5.0 `features.js`; the host's dashboard opens in kol-ds-ui's Folio host with 0 page errors)
- `<Folio dashboard={...}>`, passed like `client`: Browser.jsx's Rail draws a Dashboard `NavRow` under the places, FolioRoutes mounts `/dashboard` under `base`, Folio's Frame around the host's board.
- Acceptance: with no dashboard the Rail and routes are today's; with one, 1 NavRow and 1 route open with 0 page errors.

### 1.2 — Resume is a Folio tab where he builds and keeps his resume (FolioResumeFeature; his correction 2026-12-09: "folio should have a tab like a feature, where you (I) can build and maintain my resume") — ✅ 2026-12-09 (kol-folio 0.5.0 `resume.js`, `FolioResume.jsx`; 0 of 962 of record's values missing; a bio edit shows on Source and the treatment; 3 pages 0 page errors)
- kol-studio's shape (`/Volumes/dev/projects/kol-studio`, his word: "a way", not the best): a Resume place in the sidebar with Source and Library under it, the treatments at `/resume/t/:slug`; kept here.
- What changes from kol-studio: its facts were code (`data/business-data.js`, one `TIMELINE` of 700 lines split by `kind`), edited by hand. In Folio they are documents in a Resume shelf, written in Folio's writer and saved through the client: the bio, the timeline (one document per kind: work, education, exhibitions, press, awards), each letter and each portfolio project (already markdown in kol-studio's `data/letters/` and `data/portfolio/`).
- kol-folio depends on kol-resume, which already draws Source, Library and the treatments from that data shape; Folio reads the documents into it.
- Record's content moves in once, every timeline entry written out as its document's rows.
- Acceptance: a change saved in a Resume document shows in Source and every treatment on reload; the three pages open with 0 page errors; Record's data reads back with 0 values missing.

### 1.3 — kol-print comes home to kol-ds-ui, and Folio prints with it (his word 2026-12-09: "move kol-print to here since its more utility then brand") — ✅ 2026-12-09 (kol-print 0.2.0 from kol-ds-ui with `/studio`; kol-branding's copy in its `_local/retired/043-kol-print/`, kol-styleguide 0.35.1 re-exports, logged there; Folio's Print opens a document as 4 A4 sheets with PDF, DOCX and MD, 0 page errors)
- `@kolkrabbi/kol-print` moves from kol-branding `packages/kol-print` to kol-ds-ui `packages/print`, same name, next version; its source copied whole.
- `PrintStudio` leaves kol-styleguide for kol-print (a React entry beside the plain-JS engine); kol-styleguide re-exports it from kol-print so kol-branding's brand app and record keep working unchanged.
- No ticket (his word 2026-12-09: "you just go in there move it and log what you did"): this session edits kol-branding itself. Its `packages/kol-print` goes to kol-branding `_local/retired/NNN-kol-print/`, `apps/brand`, the voyager fixture and kol-styleguide repin to the kol-ds-ui release, and a session log in kol-branding records the move.
- Folio mounts `PrintStudio` as a Print place; a document's Print action opens it with that document. Resume treatments print through kol-resume's print stylesheet and the browser's print (kol-studio's dev-only headless export stays out).
- Acceptance: kol-print published from kol-ds-ui with its fixtures passing; 0 imports of PrintStudio from kol-styleguide's own source; any Folio document gives a PDF, a DOCX and an MD; a resume treatment prints to A4 with its sheet count unchanged.

### 1.4 — The brand-book reader (FolioBrandBookMode) — ✅ 2026-12-09 (kol-folio 0.5.0 `brandBook.js`, `MarkdownBrandBook.jsx`; 40 of 40 hexes, 7 of 7 and 20 of 20 embeds, 4 of 4 families; 8 pages 0 page errors)
- A document whose frontmatter says `type: brand` reads through MarkdownBody with three block overrides: a ramp table as `SwatchGrid`, a logo or favicon table with embeds as a logo grid, the type tables as specimens; the rest is Folio's prose.
- The fixture is `lobby/_assets/2026-12-09-folio-brand-book/brand/`, loaded as a book in Folio's own docs host.
- `03-embeds.md` ships whole in kol-folio's docs.
- Acceptance: the 8 fixture pages open with 0 page errors; every hex in 05-colour's ramps is a swatch, every embed in 04-logos and 07-assets draws in a grid cell, 06-typography's families each draw a specimen.

### 1.5 — Close the three tickets — ✅ 2026-12-09 (kol-folio 0.5.0; 3 tickets in `lobby/done/`, 0 in `inbox/`; kol-website's remainders written in each resolution (its outbox stubs untouched: this session does not edit kol-website))
- kol-folio published, each resolution cites the version; the receipts tell kol-website its Return steps.
- Acceptance: 3 tickets 🟢 in `lobby/done/`, 0 in `inbox/`.

## W2 — Module faces in the showcase

### 2.1 — One Modules page, the groups as tabs (ruled 2026-12-09: "same agreeed") — ✅ 2026-12-09 (`showcase/src/pages/HardwareModules.jsx`, `/components/modules`; 5 tabs (fxr's picker order: control, math, generators, display, utility), 59 faces, each on one tab; gates clean; faces stay NO_PREVIEW pointing at the page, the gate's rule for SHOWN_IN)
- One page "Modules" in kol-hardware's nav beside the rack parts; tabs control, display, generators, math, utility, the order of fxr's module picker.
- Each tab is a rack: every face of the group in its `ModuleFrame` at its HP and U, a stub jack handed in.
- The 56 faces leave NO_PREVIEW and point at the page through SHOWN_IN.
- Acceptance: 1 page, 5 tabs, 0 faces with their own preview page, every face on exactly one tab, 0 page errors in Default and Kolbox.

## W3 — Leftover rulings

### 3.1 — The fps chip on the value role (ruled 2026-12-09: "yees sounds great") — ✅ 2026-12-09 (kol-component 0.435.0)
- `FpsReadout` in `atoms/FpsChip.jsx` on `kol-ui-value`, mounted by `FpsChip` and `CanvasStudio`; kol-component bumped to 0.435.0.
- Acceptance: 0 `kol-mono-*` in either chip; one span definition; gates green, then publish with W1.

### 3.2 — Patch's cable count line clipped in Kolbox — ✅ 2026-12-09 (kol-theme 0.275.0: the cause was the one ladder's 24 xs inside a plate laid out for 22, not the line; `.kol-hw-panel` keeps 22; the line ends 0.5px inside its plate in Default and Kolbox)
- The "14 cables" line's box is a fixed height while Kolbox's type is taller; the box takes its role's line height.
- Acceptance: the line's box height ≥ its text's height in Default and Kolbox (0px clipped).
