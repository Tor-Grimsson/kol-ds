# Plan — The DS owns the UI, an app owns its engines; one settings window

**Raised:** 2026-12-08, his review (fxr's Display settings beside folio and media). Points verbatim: P1 "fxr has [Display settings] for example. could we not use the same ?"; P2 "was it not already lifted into DS? I thought DS owned the chrome fxr ownedd the engine?"; P3 "but you have context of ds owning fxr ui, while fxr owns its engines?"; P4 "that is fucked up, yes it needs to be documented! wtf."; and the start of it, P5 "I want to view thing in kolbox and default. where would I do that?".
**Status:** CLOSED 2026-12-09 on his word ("close the plan"). W1, W2, W4, W5, W6 built. W3 built: 3.1 the docs set (fxr's docs page now runs on `ReaderPage`), 3.2 the 48 parts swapped in kol-fxr, 3.3 the forks at 0 (`LayerRow`, `ColorInputRow`, the docs rail), 3.4 the article set page and doc, 3.5 folio reads in docs, 3.6 `MarkdownPage` with research and site moved into kol-branding's kol-styleguide 0.34.0. Published: kol-theme 0.272.1, kol-component 0.429.0, kol-shell 0.150.0, kol-folio 0.3.2, kol-framework 0.82.0. Left open, none of it this plan's to build: 4.5 Kolbox as default (parked, his word); kol-website's record still imports `MarkdownPage` from kol-framework (its ticket `MarkdownPageFromStyleguide` waits; he said not to touch the website), so `MarkdownPage`, the research and site styles and `.kol-sheet` stay in kol-ds-ui until that lands; pictures `_local/trash/_media/screenshots/001-before-888/087` to `094` not looked at by him; a document opened through kol-branding's library page seen 2026-12-09 (`_local/trash/_media/217-unseen-phases/ds-owns-the-ui-3.6.png`); push due in kol-ds-ui, kol-branding, kol-fxr. Old status: W1 and W2 BUILT 2026-12-09; 1.4 ruled 2026-12-09. W3: 3.1 BUILT 2026-12-09 (the bar under 1024 seen 2026-12-09, `_local/trash/_media/217-unseen-phases/ds-owns-the-ui-3.1.png`; the fxr ticket waits on the publish), 3.5 half built; 3.2 BUILT 2026-12-09 (48 of 48 swapped in kol-fxr); 3.3, 3.4 and 3.6 not built: what is left and its order is 3.7 (planned 2026-12-09). W4 (the showcase reads in docs) BUILT 2026-12-09: 4.1 and 4.4 built, 4.2 withdrawn, 4.3's ruling withdrawn (wrong), 4.6 and 4.7 built 2026-12-09 (the look: Kolbox and the docs rails; the settings window on ⌘,), 4.5 parked. W5 (the docs set fitted to KOL) built 2026-12-09, gates not run. W6 (one key opens settings) planned 2026-12-09. Not published, no gates run. Nothing published.
**Shape:** W › phase › list.
**Laws carried:** one build per control (plan-2026-12-08-one-build-per-control); themes are values only (ARCHITECTURE 8); a base takes a mark as a slot (ARCHITECTURE 2); Tailwind first; never touch copy; nothing removed, the loser goes to `_local/retired/`; a catalog doc moves with its file; another repo's code changes by ticket, never from here; no publish.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## What is true today (read 2026-12-08)

- Neither repo writes the split down. kol-ds-ui's ARCHITECTURE and AGENT-CONTEXT and kol-fxr's ARCHITECTURE (§2 "consuming the published DS") say nothing about who owns a window; the practice ran on tickets (ToolRailSlotToComponent, SurfaceNamesFromKol) and missed whatever was never ticketed.
- Four settings builds: kol-shell `HubSettingsRail` (Settings, Shortcuts, About, Docs; the theme toggle and reset in its foot); kol-fxr's `WindowSettings` (the same tabs as a `ModalDialog`, Profile, Display with Mode and Style, its comment calling itself "the real hub's Settings rail"); media's own rail (`apps/media/src/App.jsx:79`, "the hub rail's anatomy … Not HubSettingsRail itself"), which holds the only Skin row in this repo (plan-2026-12-06-folio-in-kolbox 6.0); folio's settings `PopoverPanel` (`Chrome.jsx`), no skin.
- So Default against Kolbox can be switched in media alone (P5).

## W1 — The law, written (P2, P3, P4)

### 1.1 — kol-ds-ui's ARCHITECTURE and the docs vault say it
- Cause: the split lived in practice and memory, never in a law, so nothing stopped an app's own window.
- ARCHITECTURE gains a section: every part an app draws (a window, rail, menu, control, its frame) is the DS's; an app keeps its engines (state, stores, render loops, its data) and the wiring that hands them to DS parts. A part an app needs and the DS lacks is a ticket to the DS, built here, then consumed; an app's own copy of a DS part is a defect. The docs vault's "Read first" table gets the row that points to it.
- Acceptance: the section and the row exist; `grep -c` finds the law's sentence in ARCHITECTURE and in `docs/documentation/INDEX.md` (2 of 2).

### 1.2 — kol-fxr says it too
- A ticket to kol-fxr: its ARCHITECTURE §2 carries the same sentence, worded for fxr (fxr owns the editor's engines; every part it draws comes from the DS).
- Acceptance: the ticket is in `lobby/outbox/`, the sentence quoted in it.

### 1.3 — What fxr draws itself, listed
- **Built 2026-12-09:** `_local/retired/411-fxr-forks-staged/188-fxr-own-ui/list.md`, 103 findings, 48 missing in the DS. Fork cause: fxr plan 64 (2026-11-28) copied DS parts in.
- Cause as 1.1: the same gap let other windows through, not only settings.
- A read of kol-fxr's `src/` (read-only): every component that draws a window, rail, menu or control without a DS part under it, each with the DS part it should be or "missing in the DS".
- Acceptance: a list in `_local/tmp/` with a count, every entry a file path and a verdict; it goes to him before any of it becomes a ticket (TALK below).

### 1.4 — Which of 1.3's list are tickets at all — ✅ ruled 2026-12-09
His ruling: *"why does it need a ticket, you just go in and … grab it??!"* A ticket is for changing another repo's code. Reading fxr and building the part here is this repo's work and needs none.
- 1.3's list splits in two. 48 are missing in the DS: each is lifted here, no ticket, no ruling (W3). 55 are parts the DS ships and fxr forked: nothing to lift; the swap in fxr is a ticket, filed when the DS part is confirmed to cover fxr's use.
- The fault recorded: the whole list sat as "tickets pending his ruling" from 2026-12-09, so the 48 waited for nothing (his *"it should have migrated WHEN WE … DECIDED DS OWNS … UI"*).

## W2 — One settings window (P1, P5)

### 2.1 — `HubSettingsRail` draws as a rail or a window
- **Built 2026-12-09:** 480 by 656 on every tab; title, tabs and sections 16 in, both skins.
- Cause: the DS's settings came as a rail only, so fxr built the window form and media copied the rail.
- `HubSettingsRail` takes `frame="window"`: fxr's `ModalDialog` form (title, the tabs track full width, one height for every tab, the reset in the foot), the same tabs and rows. The rail stays the default.
- Acceptance: on apps/layouts' hub, `frame="window"` laid over his fxr screenshot at the same scale puts the title, tabs track, first section heading and first row within 1px; switching tabs changes the window's height by 0px.

### 2.2 — Display is a named section: Mode and Style
- **Built 2026-12-09:** kol-shell `useStyle`; Style flips the attribute and survives a reload in media and folio.
- The window carries a Display section the app does not build: Mode (dark, light, system) and Style (Default, Kolbox), Style stamping `data-theme-variant` on the root and surviving a reload, as media's Skin row does today. An app can leave Style out (fxr keeps it to its kolbox screens).
- Acceptance: in media and folio the Style row flips `data-theme-variant` on `<html>` and a reload keeps it (2 apps, 2 checks); Mode equals the foot toggle's value after either changes.

### 2.3 — Media and folio open it
- **Built 2026-12-09:** media's rail to `_local/retired/177-media-settings-rail/`; folio's popover replaced; folio's two selected tokens now KOL's `--kol-ui-selected`. Measured: 0 rail copies in media and folio, 4 left in apps/ (layouts' rail demo, metric demo 7), outside this phase. 0 console errors; folio on Default reads no unset variable of its own.
- Media's own rail goes to `_local/retired/`; it passes its sections to `HubSettingsRail`. Folio's settings popover gets the window from its settings button (its reading rows as its own section).
- Folio has only ever worn kolbox: three of its own rules are scoped to it (`apps/folio/src/index.css:37`, `:102`, `:110`). Each sets its values for Default too, so folio on Default draws whole.
- Acceptance: folio on Default, its library, a document and the writer, computes no colour, font or size from an unset variable (0 reads that fall back), and 0 console errors.
- Acceptance: 0 copies of the hub rail's anatomy in `apps/` (`grep` for `SettingsPanel variant="rail"` outside packages: 0); both apps' settings windows measure the same frame as 2.1.

### 2.4 — fxr comes onto it
- **Filed 2026-12-09:** SettingsWindowFromKol.
- A ticket to kol-fxr: `WindowSettings` becomes `HubSettingsRail frame="window"` with its sections; its own window goes to its `_local/retired/`.
- Acceptance: the ticket is in `lobby/outbox/` with the DS version that carries 2.1 and 2.2.

## Ties
- `plan-2026-12-08-shortcuts-search` — the window's Shortcuts tab is the same keymap as the S sheet; its W1 builds first.

## Records
- ARCHITECTURE, the vault's Read first row, the kol-shell component doc and inventory row, the shell changelog, the phase log in `docs/operations/09-phase-log/`.

## W3 — fxr's own parts come into the DS (1.4's ruling)

Planned 2026-12-09, not built. Source: `_local/retired/411-fxr-forks-staged/188-fxr-own-ui/list.md`, read-only from `kol-fxr/src`. Nothing in kol-fxr is edited from here.

### 3.1 — fxr's docs page, first: the `docs` set
Checks for this phase (his "sure" 2026-12-09): the browser may be opened on localhost to lay the docs page beside fxr's while it is built. Gates still do not run.
His points: fxr.kolkrabbi.io/docs beside folio's reader, *"is this in DS?"*; *"every other style has a name? we dont give this a name? compared to site, research, article, folio, workshop?"*; *"ok docs good, and this docs has a fully fledge set, how will we make sure it remains grouped as is?"*
Cause: fxr builds its docs page itself (`kol-fxr/src/docs/`: `DocsPage.jsx`, `Rails.jsx`, `Blocks.jsx`, `docs.css`); the list names the DS's `DocumentationReader` and `ExhibitSidebar` as nearest matches by name, never compared. Lifted as loose parts it would scatter, as the DS's five Docs parts already have (`DocPage`, `DocsHeader`, `DocsArticle`, `DocsToc`, `DocumentationReader`).

**Names, his ruling 2026-12-09:** the text style is the set `docs`; with 3.5 and 3.6 it is one of three, beside article and workshop (`[data-markdown="docs"]` in `kol-markdown.css`, `MarkdownBody variant="docs"`). No part is named for fxr. A piece the DS has keeps the DS's name; a new one takes the `Docs` prefix.

- **Compare.** fxr's page against the DS's Docs parts, piece by piece: the top rail, the left rail with its filter and counted groups, the text and its blocks, On this page (`DocsToc`), the card grid, the search field. Each is ruled "the DS part covers it" or "missing".
- **The style.** fxr's `docs.css` type (the compact display headings, the body, the card text) becomes the `docs` set's tokens in `kol-markdown.css`, on the ramp's steps.
- **The parts.** Each missing piece is built in the DS, fxr's as the reference.
- **One page part, the shared one (3.4's ruling).** The whole page is one part, built to take any of the three styles: an app hands it its content (groups, pages, the open page) and gets the top rail, left rail, text, On this page, cards and search. No app assembles the set from its pieces.
- **One set page.** `showcase/src/sets/docs.jsx`, the whole set drawn together, beside the other sets.
- **One composition doc.** In `docs/documentation/04-compositions/`, the next number: every member of the set and the `docs` style, with the inventory rows.
- **Then the ticket.** One to kol-fxr: its docs page draws the DS's page part; its own goes to its `_local/retired/`.
- Acceptance: the comparison in this phase, one row per piece with its verdict; 0 pieces ruled missing left unbuilt; `[data-markdown="docs"]` exists and `variant="docs"` is on MarkdownBody's list; 1 page part exported, 1 set page, 1 composition doc, each naming the same members; the ticket in `lobby/outbox/`.

**BUILT 2026-12-09 (not published, no gates run).** Seen in the browser: folio at `/vault/quick-notes/00-overview` and the showcase at `/sets/preview/docs`. Measured on folio: h1 32/40, h2 22/28, text 15/24, table head mono 12/16, cell 14/20, column 760, which are fxr's.

| fxr's piece | Ruling | In KOL |
|---|---|---|
| The text and its blocks (`docs.css`) | missing | `data-markdown="docs"` in `kol-markdown.css`, `variant="docs"` |
| The page (head, column, previous and next) | missing | `ReaderPage` (kol-shell), takes any of the three styles |
| The left rail (filter, counted folding groups) | missing | `DocsRail` (kol-shell) |
| On this page | covered | `DocsToc`, in `ReaderPage`'s right rail |
| The search field | covered | `Input size="md"` with a `Kbd` |
| The top rail | covered | `TabsRow`, `Input`, `Button`: an app's own row, no new part |
| Code block | covered | `CodeBlock` (fxr's bar with a language name is not taken) |
| Callouts (note, tip, warning) | missing | `MarkdownBody` reads `> [!NOTE]`, `[!TIP]`, `[!WARNING]`; seen on the set page |
| The front page's card grid | missing | `DocsCards` (kol-shell); seen on the set page |
| On this page as one bar | missing | in `ReaderPage`, under 1024 where the right rail hides. seen 2026-12-09 at 900: `_local/trash/_media/217-unseen-phases/ds-owns-the-ui-3.1.png` |

- Also done here: 3.5's first half. Folio's reader draws `ReaderPage variant="docs"`; its own markup and scale rule are in `_local/retired/187-folio-reader-markup/`. The writer's Preview and the `folio` style block are not touched yet.
- `MarkdownBody` painted links, list markers and quote rules in the accent for every style. A style can now name its own (`--kol-md-link-ink`, `-link-rule`, `-marker`, `-quote-rule`); docs does.
- Fixed on the way: `showcase/src/docs/components/CodeBlock.mdx` line 61 was broken by 12.6's edit and stopped the showcase loading.
- Set page `showcase/src/sets/docs.jsx`; composition doc `docs/documentation/04-compositions/27-docs-set.md`.
- The ticket to kol-fxr waits for the publish: fxr cannot draw parts that are not out.

### 3.2 — The other missing parts
- The list's remaining "missing in the DS" entries, in the list's order, each lifted as 3.1's pieces are: the part, its showcase page, its inventory row.
- Acceptance: of the 48, a count built and a count left, in this phase; 0 left when it closes.
- **BUILT 2026-12-09: 48 built, 0 left.** All 48 are KOL's in kol-fxr (its copies in its `_local/retired/102-fxr-48-to-kol/`, the phone tab bar in `101-phone-tab-bar/`), measured by kol-fxr area by area against its baselines; two were already KOL's under other names (Table is `FileTable`, SectionSplit is `RailResizeSplit`). On kol-theme 0.270.0, kol-component 0.426.0, kol-shell 0.148.0, kol-folio 0.2.3. Defects kol-fxr found and fixed here: the randomiser sheet over the phone bar, hugging tab tracks (`fill`), md fields (sm), the type lab's ruler (`plain`), folio reading its host at load. Contracts: `_local/retired/411-fxr-forks-staged/193-fxr-48-contracts/contracts.md`. Looks that now differ from fxr's, his to overrule: the phone's menus, buttons, search field and switch; the writer's fused dropdowns, Wrap control and accent margin markers; the tuner's even join row; the file table's star on every row. Open on the phone: Monitor, Write and Type stay gated under 768 (his call).

### 3.3 — The forks go back
- For each of the 55 forked parts, the DS part is checked against fxr's copy; what fxr added that the DS lacks is added here first.
- Then tickets to kol-fxr, grouped by folder, not one per file.
- Acceptance: 55 rows ruled "covered" or "added"; the tickets in `lobby/outbox/`.

### 3.4 — Every text style is a grouped set
His points: *"if this set can be grouped as a collection then by that logic does shocase have a similar page? what about folio reader? what about article, what about reseearch what about site?"*; *"and we can group the other styles the same way? yes or no?"* (yes); *"and how do we access and view them?"*
What is true today (read 2026-12-09): each of the five is a text style in `kol-markdown.css` and nothing more is grouped.
- article, research, site: one page part, `MarkdownPage` (kol-framework), and one doc (`04-compositions/20-markdown-page.md`). The text and a contents list; no rails, no top bar, no cards. No set page.
- folio: the reader is the app's own (`apps/folio/src/folio/FolioDocument.jsx`, `Browser.jsx`): left rail, top bar, right rail, previous and next.
- workshop: the rails are in kol-workshop; the page is assembled in the showcase (`showcase/src/lib/ShellChrome.jsx`).

- **Three styles remain, his count 2026-12-09 (3.5, 3.6): `docs`, `article`, `workshop`.** Each is a set as 3.1's `docs` is: one page part an app hands content to, one set page, one composition doc. The lines below that say five or six were written before 3.5 and 3.6 and are corrected here.
- **Where he sees them:** the showcase's Library, Sets: one page per style (`showcase/src/sets/<style>.jsx`: docs, article, workshop), each the whole page drawn live on sample content.
- **In code:** one import of the page part and the style's name.
- Order: after 3.1 and 3.5. The showcase's page (workshop), then article. Folio and research retire (3.5, 3.6) and site goes to kol-branding (3.6); none of the three becomes a set here.
- Acceptance (three styles since 3.6): 3 set pages under Sets, 3 composition docs, 3 styles each drawn by a page part exported from a package; 0 reading pages assembled in an app's own code (folio's `FolioDocument.jsx` and the showcase's `ShellChrome.jsx` hold wiring only).

**Ruled 2026-12-09 (his "ok" to the recommendation):** the styles are ONE page part, the style's name choosing the look. Three apps built the same left rail, text and right rail three times; a part each would be more copies. 3.1 builds that part for `docs`; 3.4 brings article and workshop onto it.

**Changed 2026-12-09 (W4):** the showcase moves to `docs` and `workshop` retires (4.4), so two styles remain, `docs` and `article`.

### 3.5 — Folio's reader is out; folio reads in `docs`
His ruling 2026-12-09: *"I think folio reader is out, and rather use docs from fxr? we have too many styles."*
Cause: the folio text style is a print page's sizes (body 20, section 28, title 72) inside an app whose interface is 11 to 13. Review 2 shrank and patched it a screenshot at a time (the four-fifths scale, inline code, the table, the code block's ground, tags and related, the right rail). fxr's docs is the same job at interface scale, and one style fewer.

- **After 3.1.** The `docs` set exists first: its style, its parts, the one page part.
- **The reader.** `apps/folio/src/folio/FolioDocument.jsx` hands its book to the docs page part: the left rail is the book's chapters, the text is the document in `variant="docs"`, On this page, tags and related are the right rail's. Folio keeps its engine: the shelf, the open document, languages, originals, Edit, previous and next.
- **The writer's preview.** `FolioWrite.jsx`'s `Preview` draws `variant="docs"`, so a document previews as it will read.
- **The folio style retires.** `[data-markdown="folio"]` and its 34 styles leave `kol-markdown.css`, `folio` leaves `markdownVariants.js` and MarkdownBody's list, the `kol-reader-*` classes and tokens that only the reader used go with it. All to `_local/retired/`, with the reader's own markup. A `kol-reader-*` name another part reads (9 files in kol-component and kol-shell read one today) is checked first: it moves to a KOL name or stays.
- **What review 2 built for the old reader** goes with it: `--kol-md-scale: 0.8`, the `[data-folio-text]` font tokens, the folio set's inline-code step. Listed in the retired folder's note.
- Home and the writer's editor are not touched.
- Acceptance: 0 `variant="folio"` and 0 `data-markdown="folio"` in `apps/` and `packages/`; `folio` off MarkdownBody's list (3 names once 3.6 lands); `FolioDocument.jsx` imports the docs page part and holds no rail or text markup of its own; the writer's preview and the reader draw the same style (1 `variant` value across both).

### 3.6 — Research is out; site goes to kol-branding; three styles remain
His rulings 2026-12-09: *"I think also research is out"*; *"ok whatever site as well is out."* With 3.5 the text styles are three: `docs`, `article`, `workshop`.
What is true today (read 2026-12-09):
- research is `MarkdownPage`'s default. Three calls in kol-branding draw it by passing no style (`kol-styleguide`'s `DocumentLibrary.jsx`, `apps/workspace`, `apps/brand`'s document app). Six pages of kol-website's record app draw it (Prints, Finances, Clients, Studio, Opportunities, PortfolioProject); two fxr stylesheets name its sheet class (`kol-labs.css`, `kol-editor.css`). kol-atlas does not use it (0 files), so atlas stays connected to the DS.
- site: no call names it (`variant="site"` 0 times in this repo and the eleven beside it); it is a row in `markdownVariants.js` and a block in `kol-markdown.css`.

- `MarkdownPage`'s default becomes `docs`, once 3.1 has built it.
- `[data-markdown="research"]`, its row in `markdownVariants.js` and the classes only it reads (`kol-sheet`, `proj`) go to `_local/retired/`. The name stays accepted for one release and draws `docs`, on the retirements ledger, so record does not break at the bump. Site is not retired this way: see its line below.
- Tickets, two. To kol-website: record's six pages on `docs`, checked by it. To kol-branding: the site style and the tick rail handed over (below), and its three `MarkdownPage` calls name their style, since the default they draw today changes. fxr's two stylesheet references ride 3.1's ticket.
- **The tick rail is kept** (his 2026-12-09: *"we should take the scrub wheel on the right side, with the ticks"*). It is `DocsToc variant="rail"`, the fisheye ruler `MarkdownPage` draws at the page's right edge (`toc="rail"`); it is the contents part's, not the research style's, so it does not retire. The docs page part (3.1) takes it as its On this page: the list in the right rail, or the tick rail at the edge, one prop.
- **Site goes to kol-branding** (his 2026-12-09: site is *"the style in brand guide"*; *"so we can give it actually to kol-branding since they use it?"*). It is not retired to nowhere: the `[data-markdown="site"]` block and its `markdownVariants.js` row are handed to kol-branding by one ticket, to live in its `kol-styleguide` package beside the brand guide's pages; here they go to `_local/retired/` once the ticket is taken. The tick rail goes with it AND stays here (his ruling 2026-12-09: *"tick rail can stay in kol and go to kol=branding"*): the same ticket carries `DocsToc`'s rail build and its `.kol-toc-*` rules to `kol-styleguide` as branding's own (4 uses there), and the DS keeps its own for the docs page. Two copies by his ruling, against 1.1's law that an app's copy of a DS part is a defect; recorded as the exception, each side free to change its own. Open in the ticket: no call in kol-branding names `variant="site"` today (its three `MarkdownPage` calls pass none), so the ticket asks where the brand guide reads the style.
- Research: his own style made for atlas, out, no new home (his word: stop discussing it).
- 3.4 shrinks with it: set pages and composition docs for three styles, not five.
- Acceptance: 3 `[data-markdown=…]` blocks in `kol-markdown.css` (docs, article, workshop); 3 names on MarkdownBody's and MarkdownPage's lists plus the accepted old words (folio, research; site until branding has taken it); 2 tickets in `lobby/outbox/` (kol-website, kol-branding).

### 3.7 — What is left of W3, in build order (read 2026-12-09 evening; his "ok why dont you plan it")
What is true now, measured in this tree:
- Forks: `_local/retired/411-fxr-forks-staged/188-fxr-own-ui/list.md` holds 26 fork rows, not 55. 23 went back (the `ForksBackToKol` ticket, closed by kol-fxr 2026-12-09) and 3 were missing parts built in 3.2 (SectionSplit, Table, FolderCard). Where 55 came from is not known.
- Styles in `kol-markdown.css`: docs (31 rules), site (5), article (3), folio (1), research (1). `workshop` already draws docs (4.4).
- Who still draws an old style here: `packages/folio/src/FolioWrite.jsx:92` (the writer's preview, `variant="folio"`) and `showcase/src/previews/MarkdownBody.jsx:54`. No file here names research or site as a text style; `MarkdownPage` with no style named draws research (3 calls: `apps/layouts/src/pages.jsx:47`, two in the showcase).
- Sets: `showcase/src/sets/docs.jsx` and `04-compositions/27-docs-set.md` exist. Article has neither. 12 files read a `kol-reader-*` name.

Order, each a phase of its own below: 3.3 first (a count, no build), 3.5's remainder, 3.6, then 3.4 (it documents what the other three leave standing).

**3.3, corrected — the fork count closes.**
- **COUNTED 2026-12-09, read-only from this repo** (552 KOL export names against kol-fxr `src/`): 72 fxr components carry a KOL part's name. 58 import KOL's and wrap it. Of the other 14: 3 are wrappers under another import name (`editor/shell/Canvas.jsx` on `CanvasEditor`, `editor/layout/Table.jsx` on `FileTable`, `writer/parts.jsx` `Icon`); 7 are a different thing with the same name (the type lab's `Canvas` renderer, `writer/route.jsx` `Link`, Monitor's hardware `Rail`, Writer's `PageSection`, two local `Section` helpers, `WindowSwatches`'s `Chip`); 4 draw their own and are to be ruled by kol-fxr against KOL's part: `LayerRow` (`editor/shell/layers/LayersList.jsx`), `ColorField` (`editor/compose/inspectors/ColorField.jsx`), `LeftRail` (`docs/Rails.jsx`, the docs rail; KOL's is `DocsRail`), `StepPicker` (`editor/morph/StepPicker.jsx`, on `ShellSearchOverlay`). The plan's "55" stands unexplained; the list it came from holds 26.
- **RULED by kol-fxr 2026-12-09:** three are forks, one is dead code. `LayerRow` lacks fxr's rename in place, drag to reorder with drop markers, right-click menu, hover shared with the canvas, group tint, tree chevron, shift and ⌘ click, the shape's outline glyph, eye and lock pinned when set (`LayersList.jsx:53-133`). fxr's `ColorField` is KOL's `ColorInputRow` forked: the default mode lacks the picker with palette refs and Theme/None in its footer, hex committed on blur or Enter with 3-digit expansion and revert, the swatch inside the hex field, the Labs inline order (`ColorField.jsx`). fxr's docs `LeftRail` is `DocsRail` forked: lacks the under-1024 overlay, scrolling the open page into view, Overview as a group's index label, `aria-current`, the host's filter ref, sections under `LabeledControlSection` (`docs/Rails.jsx:44-102`). `editor/morph/StepPicker.jsx`'s component renders nowhere; fxr retires it and moves its two helpers. Fork count left: 3. **BUILT 2026-12-09** in kol-component 0.429.0 (`LayerRow`, `ColorInputRow`) and kol-shell 0.149.0 (`ReaderPage leftOpen`/`onLeftClose`, `DocsRail filterRef`/`isIndex`); pictures `_local/trash/_media/screenshots/001-before-888/089` to `091`, not looked at by him; kol-fxr briefed to swap. **SWAPPED in kol-fxr 2026-12-09:** `LayerRow` (0 px against the old row), `ColorField` on `ColorInputRow` (no screen draws it: its one user, `KineticPanel`, is registered and never read), and the docs page whole onto `ReaderPage` (kol-shell 0.150.0 added `bare`, `crumbs`, and `aside` in the bar under 1024). Fork count left: 0. Before and after pairs: `_local/trash/_media/screenshots/001-before-888/092` to `094`, not looked at by him. Look differences in fxr's docs, all KOL's look now: quieter section heads with no rules, the open row filled, On this page in the help voice with no lit row or accent bar, the bar under 1024 at the column's top with no current heading, previous and next as KOL's, the home's cards wider. Not built: the label-above 32 swatch form of the colour field, and `LabeledControlSection` heads in the docs rail (the two looks differ).
- kol-fxr counts, by script, every file under its `src/` that defines a component whose name is an export of kol-component, kol-shell, kol-framework, kol-workshop or kol-folio. Each hit is ruled a wrapper (it imports and returns KOL's) or a fork (it draws).
- A fork goes back the way the 23 did: what it has that KOL lacks is added here first, then fxr imports KOL's and retires its copy.
- Acceptance: the script's fork count is 0; the plan's "55" is replaced by the number counted and where the difference went.

**3.5, the remainder — the folio style leaves.**
- **BUILT 2026-12-09, seen 2026-12-09: `_local/trash/_media/217-unseen-phases/ds-owns-the-ui-3.5.png`** (kol-theme 0.271.0, kol-framework 0.82.0, kol-folio 0.3.1): the block is in `_local/retired/191-folio-markdown-style/`, `folio` draws docs through `markdownSet`, the writer's preview and the showcase's preview draw docs. Counted: 0 `MarkdownBody`, `MarkdownPage` or `ReaderPage` with `variant="folio"`, 0 `[data-markdown="folio"]` rules. The `kol-reader-*` names, ruled: all 11 variables are read and stay; of 16 classes, 2 are read here (`kol-reader-book`, `kol-reader-meta`) and 14 only by kol-website's record app (its own folio copy), so they stay until record takes the folio package. Left: the DOM check that the preview and the reader carry the same style.
- `FolioWrite.jsx`'s preview draws `variant="docs"`; the showcase's MarkdownBody preview drops its folio frame.
- `[data-markdown="folio"]`, its `markdownVariants.js` row and what review 2 built only for it (`--kol-md-scale`, `[data-folio-text]`, the folio inline-code step) go to `_local/retired/`. `folio` stays accepted one release and draws docs, beside `workshop` in `markdownSet`.
- Each of the 12 files reading a `kol-reader-*` name is ruled: the name moves to a KOL name, or stays because another part reads it.
- Acceptance: 0 `variant="folio"` and 0 `data-markdown="folio"` in `apps/`, `packages/` and `showcase/src/`; 0 `[data-markdown="folio"]` rules in `kol-markdown.css`; the writer's preview and the reader carry the same `data-markdown` value (read in the DOM: 1 value across both).

**3.6, as written above, with today's numbers.**
- **kol-branding BUILT 2026-12-09 from this session, on his word:** `MarkdownPage` and `.kol-sheet` are in kol-styleguide 0.34.0 (live on npm), four kol-branding pages pixel-identical before and after. kol-website NOT touched, on his word ("donit fucki with wbsite", "I said kol branding thats it"): my six import edits there were reverted; its ticket waits. Note: the apps run kol-framework 0.78/0.79, whose part sets no `data-markdown`, so the look they have is `.kol-sheet` alone.
- **DECIDED AND FILED 2026-12-09** (his "I dont care what happens to reseaarch, you do whatever with it", then "research is not parked, I told you to figure it out"). Census, all repos: every real `MarkdownPage` call is kol-branding's (4, one numbered with notes) or kol-website record's (6), all drawing research by naming no style; nothing draws it as article, site or docs; record already depends on `@kolkrabbi/kol-styleguide`. So the whole part, with its research and site styles and the `.kol-sheet` layout, moves into kol-styleguide (his "why dnt we just give it also to kol-branding"), and record imports it from there: no page changes its look. Tickets: `MarkdownPageComesToBranding` (kol-branding) and `MarkdownPageFromStyleguide` (kol-website, on hold until branding publishes). Owed here once both close: `MarkdownPage`, its two rows, the two blocks and `.kol-sheet` retire to `_local/retired/`. The lines below are the old plan and are replaced by this.
- `MarkdownPage`'s default becomes `docs`; `research` joins `markdownSet` as an accepted old name that draws docs; its block, row and the classes only it reads (`kol-sheet`, `proj`) go to `_local/retired/`.
- Site: its block and row are handed to kol-branding by ticket and stay here until the ticket is taken.
- Two tickets: kol-website (record's six pages, checked on docs by it) and kol-branding (site and the tick rail handed over; its three `MarkdownPage` calls name their style).
- Acceptance: `kol-markdown.css` holds `[data-markdown=…]` rules for docs, article and site only (site until branding takes it), 0 for research; `MarkdownPage` with no `variant` renders `data-markdown="docs"` (read in the DOM); 2 tickets in `lobby/outbox/`.

**3.4, corrected to two styles — docs and article are sets.**
- **BUILT 2026-12-09, seen in a browser, not ruled by him**: `showcase/src/sets/article.jsx` (`ReaderPage variant="article"`), `04-compositions/28-article-set.md`. Pictures: `_local/trash/_media/screenshots/001-before-888/087-article-set.png`, `088-article-set-lower.png`. Open for him: with no left rail the column sits left of centre.
- Article is drawn by the one page part (`ReaderPage variant="article"`), with a set page `showcase/src/sets/article.jsx` under Library, Sets and a composition doc beside `27-docs-set.md`.
- Acceptance: 2 set pages under Sets (docs, article), 2 composition docs, both pages drawn by `ReaderPage`; 0 reading pages assembled in an app's own code (`FolioDocument.jsx` and the showcase's `ShellChrome.jsx` hold wiring only).

How each closes: gates green, then Playwright on the showcase's set pages and on folio's reader and writer preview at 1440 against the acceptance lines; a version bump and publish per package touched; kol-fxr, kol-website and kol-branding check their own side by ticket.

## W4 — The showcase reads in `docs`

His points 2026-12-09: *"I would like to talk about moving showcase to docs? does that make sense?"*; *"lets move shoacase to docs"*. Ruled: yes, on its own; Kolbox as the default is a separate step (4.5).

What is true today (read 2026-12-09):
- The `workshop` text style is drawn by nothing: 0 files name `data-markdown="workshop"` or `variant="workshop"`, in this repo or in kol-website, kol-branding, kol-fxr, kol-atlas.
- The showcase's text is typed with the older `.kol-doc-*` classes: 70 files here (`kol-doc-body` 97 uses, `-eyebrow` 41, `-figure` 13, `-caption` 13, `-heading` 12, `-section-title` 11, `-lede` 10). Outside: kol-website 9 files, kol-branding 2, kol-atlas 2.
- Its pages are 90 `.mdx` docs through `showcase/src/lib/mdx-components.jsx` (144 lines), and the markdown reader in kol-workshop (`DocumentationReader` 406 lines, `DocsArticle`, `DocsHeader`, `DocKit`).
- Its frame is kol-workshop's `ShellLayout` (811 lines), `ShellRail`, `RightRail`, wired in `showcase/src/lib/ShellChrome.jsx` (428 lines). No other repo depends on kol-workshop.

### 4.1 — The `.kol-doc-*` roles read the docs set — ✅ built 2026-12-09
Cause: the showcase's type is a sixth set living in classes, not in `kol-markdown.css`.
- Inside `[data-markdown="docs"]`, each `.kol-doc-*` role reads the docs set's values (one rule block in `kol-markdown.css`). Outside it, the classes keep today's values, so the 13 files in other repos do not move.
- The showcase's `<html>` carries `data-doc-roles="docs"`, not `data-markdown`: that one also types every bare `h1`, `p` and `table`, which would restyle the component previews. `data-doc-roles` sets the docs values and types only the `.kol-doc-*` classes.
- Measured on `/components/button`: body Inter 15/24, title 32/40, section title 22/28, lede 17/26, eyebrow mono 11/16, table head mono 12/16, cell 14/20, inline code mono 13/20. 0 of the 70 files edited.
- Acceptance: on `/styles/shell-and-layout` a `.kol-doc-body` computes Inter 15px/24px, a `.kol-doc-section-title` 22px/28px, the page title 32px/40px; 0 of the 70 files edited.

### 4.2 — The showcase's pages are `ReaderPage` — NOT BUILT, withdrawn (mine)
Why: `ReaderPage` and `ShellLayout` are each a whole page frame, with their own scrolling column and right rail. One inside the other doubles both, and the showcase's pages need more than a 760 column for previews. 4.1 already makes the showcase read in docs. This phase would only come back with 4.3's other way.
Cause: the reading page is assembled twice more, in `mdx-components.jsx` and in `DocumentationReader`.
- The MDX page and `DocumentationReader` hand their head, text and headings to `ReaderPage variant="docs"`; On this page comes from it.
- `mdx-components.jsx` maps tags to plain tags; the docs set types them. Its figure, table and code pieces stay.
- Acceptance: `[data-reader-page]` is on every MDX route (90) and on the reader; `mdx-components.jsx` names 0 `kol-doc-body`; the column is 760.

### 4.3 — The frame — WITHDRAWN, see 4.6 — was ruled 2026-12-09 (his "I trust you have this"): it stays `ShellLayout`, whole
- With 4.2 withdrawn, "This page" stays in the showcase's right rail too. Nothing is built here.
- Recommendation: the frame stays kol-workshop's `ShellLayout` and its left rail; only its right rail's "This page" block goes, since `ReaderPage` draws it. `DocsRail` is for a docs site with no frame of its own.
- The other way is the showcase on `DocsRail` and no `ShellLayout`: 1,700 lines retire, and the search, theme controls and package tree need a new home.

### 4.6 — The showcase LOOKS like fxr's docs (4.2 and 4.3 were wrong) — ✅ built 2026-12-09
Built, seen on his `localhost:5170/docs` at 1512: `data-theme-variant="kolbox"`; rail rows Inter 11px, 24 high; labels `text-transform: none`; both rails 240; 1 filter field, and "tok" leaves 2 rows. Mono left in the rails: the counts only.
- How: one Kolbox block in `kol-components-workshop.css` over the rail classes, not `NavRow` inside `RailRow` (every row in both rails is one of those classes, so no markup changed). The filter is `ShellRailFilterContext` and `pruneRoutes` in `ShellRail.jsx`, the field in `ShellNavColumn`.
- Changed from the list below: the rails keep the page's ground (a filled rail left a gutter at the page's edge); the filter has no `/` key (the showcase's `/` is search); This page keeps its own rows, restyled, not `DocsToc`.
- The tabs row is still mono, as "kept" says.

**Second pass 2026-12-09, after his two screenshots side by side** (*"are you joking over here? can you do one goddamn thing like i ask"*). Mine: the first pass repainted the old frame; he asked for fxr's. Rebuilt to `kol-fxr/src/docs/Rails.jsx`, seen on `localhost:5170/docs` and `/documentation/01-tokens`:
- One top bar, 72 high (`ShellLayout bar="docs"`): the mark, the space as a tag, the spaces as text tabs, the search field with ⌘K, GitHub, settings, theme. The mono tabs row and the two rail toggles are gone from it.
- Left rail at the page's edge, 264, a rule at its right: the filter with its `/` key (`/` now focuses it; ⌘K is search), medium section labels with a rule between sections, rows 28 high with the 18 glyph, a plain count and the chevron at the right (`RailSection` markup, both skins), pages stepped in 24.
- Right rail 240, no rule: mono uppercase labels, the list on a 1px line, the row in view on a 2px accent line. Its Links and Tags blocks stay under it in the same list form; their group rows (Contents, Quick actions, Domain) are hidden.
- Not done: the `/docs` home as fxr's front page (eyebrow, large title, lede, search field, card grid). It is still the markdown list.
His points 2026-12-09, on a screenshot of `/docs` after 4.1: *"this still looks like it used to"*; *"what the fuck did you think I meant?"*. Mine: I read "move showcase to docs" as the text style and ruled the frame stays. He meant the page: fxr's docs, as it looks. 4.3's ruling is withdrawn.
Cause: the showcase's look is its skin and its two rails, and 4.1 touched neither. It is on Default (mono, 16 rows); fxr's docs is Kolbox (Inter, 24 rows). Both rails are drawn by two parts in kol-workshop: `RailRow` (`shell-nav-item kol-mono-14`, the tree, the This page rows, the quick actions) and `RailSection` (the uppercase mono labels).
- **Kolbox.** The showcase's `<html>` carries `data-theme-variant="kolbox"`. Its preview cards keep their own skin switch.
- **The rows.** `RailRow` draws the docs rail's row: KOL `NavRow` (24 high, the 16 glyph, the count plain at the right, a chevron trailing, children indented 24). `RailSection`'s label is the docs rail's label (`kol-ui-help`, the 64 ink, no uppercase).
- **The filter.** The left rail opens with the docs rail's filter field (`/` focuses it); it filters the tree's rows by label.
- **The right rail.** This page is the docs list (`DocsToc`), with the showcase's Links and Tags blocks under it as `ReaderPage`'s `aside` would be.
- **The widths.** Both rails are the docs rail's width (the `Rail` part's docked width), not 256.
- Kept: the top bar, the Library, Styles, Docs, Search, Development tabs, search, settings.
- Not in this phase: `ReaderPage` inside `ShellLayout` (4.2's reason stands: two scrolling frames).
- Acceptance, on `/docs` at 1512 wide: `html[data-theme-variant="kolbox"]`; a left rail row is 24px high in Inter; 0 elements in either rail compute a mono font except counts and `Kbd`; the left rail holds 1 filter input; a rail label's `text-transform` is `none`; laid beside `localhost` fxr docs or `/sets/preview/docs`, both rails' row height, font and label match.

### 4.7 — The showcase's settings are the window, on ⌘, — ✅ built 2026-12-09
Built, seen: ⌘, opens the centred window with Display (Mode, Style on Kolbox), Layout, Search, Components; 0 rails. `ShellLayout` already drew `HubSettingsRail`, so this is `frame="window"`, `display`, and the key. That unset `display` was also why the showcase could not hold Kolbox: the part stamped Default on mount.
- The acceptance line's `grep SettingsPanel` was already 0. The five Layout toggles pressed 2026-12-09: `_local/trash/_media/217-unseen-phases/ds-owns-the-ui-4.7.png`.
His point 2026-12-09, on two screenshots (the showcase's settings rail; fxr's settings window): *"also make setting window instead of siderail settings? … not this but this, on command ,"*.
Cause: W2 gave the window to media, folio and fxr; the showcase's frame (`ShellLayout`, kol-workshop) still opens its own `SettingsPanel` rail, on a bare `,`.
- `ShellLayout` opens `HubSettingsRail frame="window"` (2.1) with its sections as they are: Layout (top bar, tab bar, left rail, icons only, right rail), Search, Components, Type, and the Shortcuts tab.
- The window's Display section (2.2) replaces nothing here: Mode stays the header's toggle too.
- The key is ⌘, (Ctrl+, off a Mac); the bare `,` goes, and the Shortcuts tab's row says ⌘,.
- Acceptance: on `/docs`, ⌘, opens a centred window 480 by 656 and 0 rails; a bare `,` opens nothing; `grep -c "SettingsPanel" packages/workshop/src/shell/ShellLayout.jsx` is 0; the five Layout toggles still hide and show their parts.

### 4.4 — `workshop` retires — ✅ built 2026-12-09
- Built: the block is in `_local/retired/188-workshop-text-style/`; `markdownSet()` in `markdownVariants.js` turns `workshop` into `docs` for `MarkdownPage` and `MarkdownBody` (checked with node). The showcase's Markdown modes preview lists docs in its place.
- The `workshop` block leaves `kol-markdown.css` and `markdownVariants.js` for `_local/retired/`; the name is accepted one release and draws `docs`.
- 3.4 is closed by this: two styles remain, `docs` and `article`. Article becomes a set as 3.4 says.
- Acceptance: `grep -c 'data-markdown="workshop"' packages/theme/kol-markdown.css` is 0; `MarkdownPage variant="workshop"` renders `data-markdown="docs"`.

### 4.5 — Kolbox is the default — PARKED: his word, after he has seen the website and the brand guide in Kolbox
- His point: *"if we did we could just remove default and only have workbox"* (Kolbox).
- Every app that sets nothing draws Default today, so each would change face on its next update.

## W5 — The docs set is fitted to KOL

His point 2026-12-09: *"is everything in this 'docs' style fitted to ds?"*. No. What is true today (read 2026-12-09):
- The `docs` block in `kol-markdown.css` holds 17 raw pixel roles (fxr's values as stored); 3.1 said ramp steps.
- The showcase's frame look is one Kolbox block in `kol-components-workshop.css`: 31 rules over the old workshop classes, fixed 28, 264 and 240, two `!important` paddings. It does not use `NavRow`, `Rail` or `DocsRail`, so KOL holds two docs rails.
- `DocsCards`, the callout in `MarkdownBody` and the bar's tag use one-off values (`rounded-lg`, `fg-04`, a hand-built bordered span).
- `ReaderPage`, `DocsRail`, `DocsCards` have a set page and a composition doc, and no inventory row, no component page, no changelog line.

### 5.1 — The docs sizes are ramp steps — built 2026-12-09 (his yes to the nearest steps)
The ramp has no 15, 17, 22 or 13, so binding moves sizes off fxr's. Recommendation, the nearest step each:

| Role | fxr | Ramp step |
|---|---|---|
| h1 | 32/40 | `h5` 32 |
| h2 | 22/28 | `t1` 24 |
| h3 | 17/24 | `t3` 18 |
| h4 | 15/22 | `t4` 16 |
| lede | 17/26 | `t3` 18 |
| body, list, quote | 15/24 | `t4` 16 |
| table cell, card line | 14/20 | `t5` 14 |
| code, caption | 13 | `t5` 14 |
| table head | 12/16 | `t6` 12 |
| eyebrow | 11/16 | `t7` 11 |

- Line heights are each step's own `-lh`.
- Acceptance: `grep -c "px" ` over the `[data-markdown="docs"]` variable block is 0; on `/sets/preview/docs` body computes 16px, h2 24px, h1 32px.

### 5.2 — The showcase's rails are KOL's rows — built 2026-12-09
Cause: `RailRow` and `RailSection` carry their own classes, so the look was painted on by skin instead of drawn by the part.
- `RailRow` draws KOL `NavRow` (it keeps its router wiring); `RailSection`'s group row is a `NavRow` with `count` and a trailing chevron; its label is the rail's section label.
- The rail columns are `Rail mode="docked"` at the docs rail's width, which becomes one token, `--kol-docs-rail-w`, read by `DocsRail` and the showcase.
- The Kolbox block in `kol-components-workshop.css` goes to `_local/retired/`, the two `!important` with it. What Default needs stays in the parts.
- `DocsRail` and the showcase's rail then draw the same rows; `DocsRail` stays the part for a site with a flat two-level tree.
- Acceptance: `grep -c 'data-theme-variant="kolbox"' packages/theme/kol-components-workshop.css` is 0; `grep -c "!important"` in that file does not rise above its count before 4.6; on `/docs` every rail row has class `kol-nav-row`, is 28 high, and the page looks as it does today (his fxr screenshot beside it).

### 5.3 — The one-off values go — built 2026-12-09
- `DocsCards`: the card's radius, fills and gaps are KOL tokens (`--kol-radius-*`, `--kol-ui-field`), no arbitrary colour brackets.
- The callout: the same tokens; its three icon colours are ink roles, not the accent by hand.
- The bar's tag is KOL `Tag`.
- Acceptance: 0 `[color:var(--kol-fg-` and 0 `rounded-lg` in `DocsCards.jsx` and in `MarkdownBody.jsx`'s callout; the bar holds 1 `kol-tag`.

### 5.4 — The books — written 2026-12-09 (his "no gates yes to else"); gates not run
- An inventory row and a component page each for `ReaderPage`, `DocsRail`, `DocsCards`; `ShellLayout`'s `bar` and `display` props in its doc.
- Changelog lines for kol-theme, kol-framework, kol-shell, kol-workshop, kol-component; the retirements-ledger rows for `workshop` and `SegmentedToggle`'s last caller.
- Gates run here, last, on his yes (repo law).

Built notes (2026-12-09): the frame is one look in both skins, not Kolbox alone; Default seen 2026-12-09: `_local/trash/_media/217-unseen-phases/ds-owns-the-ui-W5.png`. `SegmentedToggle` still has ten callers, so it gets no ledger row. A new Tailwind class in a package shows on his dev server only after the showcase's stylesheet is saved or the server restarts. Seen in the browser on Kolbox: `/documentation/01-tokens` (every rail row `kol-nav-row`, 28 high, rails 264 and 240), `/sets/preview/docs` (h1 32, h2 24, h3 18, body 16; cards and callouts on the 4 radius), `/` (main pads 24).

## W6 — One key opens settings

His point 2026-12-09: media and folio should do as the showcase does. Media and folio already open the settings window (`HubSettingsRail frame="window"`, `apps/media/src/App.jsx:327`, `apps/folio/src/folio/Chrome.jsx:180`). What differs (read 2026-12-09): the key. The showcase opens it on ⌘, (`ShellLayout.jsx:437`); media on a bare `,` (`App.jsx:133`), folio on a bare `,` (`Chrome.jsx:160`, `useSKey(…, ['Comma'])`), and `AppHub` on a bare `,` (`packages/shell/src/AppHub.jsx:276`). Cause: each app binds its own key, so the window has no key of its own.

### 6.1 — The window owns its key — built 2026-12-09 (AppHub left on its bare `,`: its rail tier is other apps', a ticket's worth)
- `HubSettingsRail` takes `onOpen` and binds ⌘, (and Ctrl+, off a Mac) itself while mounted: closed it calls `onOpen`, open it calls `onClose`. It works while typing, as a modifier chord does.
- The showcase's frame, media, folio and `AppHub` drop their own binding and pass `onOpen`.
- The bare `,` goes in all four. Each app's shortcut list reads `⌘,` for Settings.
- Acceptance: the four bindings named above are gone (`App.jsx:133` keeps `s` alone, `Chrome.jsx:160` and `AppHub.jsx:276` are removed, `ShellLayout.jsx:437` is removed) and `HubSettingsRail.jsx` holds the one; on `localhost:5170`, `5217` and `5218`, ⌘, opens the window and ⌘, again closes it, with the cursor in a text field too; a bare `,` does nothing; each Shortcuts tab shows the ⌘ cap and the `,` cap.

### 6.2 — The books — on his word
- Changelog lines for kol-shell (the window's key, `onOpen`) and kol-workshop (its binding gone); `17-settings.md` names the key.
- BREAKING for an app that leans on the bare `,` through `AppHub`.

