# Plan — Chess held to fxr: every screen, the Database first, and a check that a page keeps its screen

**Raised:** 2026-12-14, his words on `_local/trash/_media/screenshots/001-before-888/299-database-b-kolbox-dark.png` and `295-database-a-kolbox-dark.png`: *"this breaks all kolbox editor rules. its neither [fxr Home] or [fxr Editor] so ho wdo you figure this SQL dadabase reader/board is correct?? … this is just blatant, trying to force a rail that has nothing to do with kolbox into the view?? hello are we ok ?? … did you forget to reference fxr!? how did you make this bullshit?/"*. He sent fxr's Home (`fxr.kolkrabbi.io`, Recents list) and fxr's Editor (`fxr.kolkrabbi.io/#/editor`) as the two screens.
**Status:** BUILT — 2026-12-14. W1 to W6 built (kol-component 0.447.0); W7 built 2026-12-14, no checks and no pictures on his word.
**His word on the reference, 2026-12-14:** *"are you absolutely shure you are following fxr, because it really is the single best reference, you know why? at least for the kolbox version I said, please use the fxr folio layouts. now would you say that what i saw in the screenshots was fxr or folio kolbox layout? I dont think so.."* The answer is no: the screenshots were neither. The reference is the Folio layouts fxr runs on (kol-folio, mounted by fxr), because they are KOL's own Kolbox screens: drawn from KOL parts, so matching them means using the same parts, not copying a look.
**His correction, 2026-12-14:** *"fxr is best because it is the beginning, the original folio came after, and since we have som many children ... im finding it werid how hard this is for you? … try to alwasy think 'how is fxr dealing with it'"* fxr is the origin and the first reference; Folio is one of its children, read second; chess is another child. The standing question for every region, part and choice in this plan: how is fxr dealing with it?
**And on chess as a whole:** *"what can we do about the apps/chess? do we audit again?"* Yes, but against fxr, not against the token gates: the last audit compared chess to KOL's values and passed a layout fxr never draws. W5 holds every chess screen to its fxr screen.
**Shape:** W › phase › list.
**Laws carried:**
- The reference for every Kolbox screen is fxr (`~/dev/projects/kol-fxr/src/editor/pages/`): `Home.jsx` on `CatalogHome` with `HomeRail` and `FileTable`, `Editor.jsx` on `EditorShell`. Folio (`packages/folio`) is fxr's child and is read second, as the same screens in KOL's packages: the library is `Browser.jsx` on `CatalogPage` (kol-shell) with `Rail`, `NavRow`, `Breadcrumb` and `FolioShelf` (`CatalogGrid`, `Table`); the editor is `Writer.jsx` on `EditorShell` with `EditorChrome.jsx` (`Rail`, `LabeledControlSection`, `TreeRow`); `Chrome.jsx` carries the tabs, `CommandOverlay` and `HubSettingsRail`. A screen is one of the two and uses only its regions and parts.
- Rail content is `LabeledControlSection` windows and their rows (the name stays LabeledControlSection, his word 2026-12-13); never prose blocks.
- RAIL, never panel, sheet or drawer. KOL, never DS. Tailwind first. No comments in code but licence, public-API JSDoc, formatter switches, gate markers. No middot.
- Never delete: what leaves goes to `_local/retired/NNN-<what>/` with its INDEX row. Never run git.
- User-facing copy moves verbatim; every change is reported. Names he states are binding.
- Decide and show after, his ruling 2026-12-13: *"we dont have to talk , you just make a choice and show me after"*. No TALK phases unless a ruling is genuinely his.
- `apps/chess/src/mode.js` stays `LIVE = false`.

**How a phase closes:** the measurable acceptance line; `pnpm validate` (51 gates) and `pnpm validate:render` green; Playwright against his words, with the Style set and read back through `scripts/lib/style.mjs` before every shot; pictures in Kolbox light and dark beside the fxr screen they copy.

## Where it stands, 2026-12-14

How it got here:
- plan-2026-12-13-chess-ui-match built chess A (`/a`, true to kol-chess, AppShell) and chess B (`/b`, Workbox look, `EditorShell` frame like fxr's editor, ⌘ + K Command). Its 8.1 holds the fxr Editor region table.
- plan-2026-12-13-checks-that-see (built) rebuilt the Database as one screen (W5 to W7) and published it: kol-component 0.446.1, kol-chess 0.17.1. That build is the one he rejected.
- His Database rulings so far: start from `CollectionTable` (alias RecordManager), *"because CMS is a database and framer has this view for their cms sets"*; Kolbox first; he is learning to query and search, so every action shows the SQL it made. DuckDB's UI and Datasette are for logic and structure only, never the look (*"not the function the look is gross"*). His look references: dbvis, drawDB, the Figma "SQL Database | Redesign" file and Basedash; their pictures are `_local/trash/_media/screenshots/001-before-888/287` to `292` and the board `293`.

What exists and is kept (the logic is right, the layout is wrong):
- `apps/chess/src/database/sqlClicks.js` (filter, sort, group write SQL; wraps `FROM (…) AS q` when needed) with `sqlClicks.test.js`.
- `apps/chess/src/database/lessons.js` (22 lessons and Find games, strings verbatim) and the 4 suggestions.
- `brains/duck.fixture.js` runs real SQL on DuckDB-WASM over the 10 fixture games; `duck.live.js` reports SQL type names.
- kol-component parts: `CodeCell` (CodeMirror on KOL tokens), `TableColumnSummary` with `summarizeColumn`, `RailSchema`.

What is wrong:
- A (`295`): an AppShell page with a home-made three-column body; the right Rail is a stack of headed lists and paragraphs (Suggestions, Lessons, Find games, Openings prose). No fxr screen has that.
- B (`299`): `main.jsx` stopped wrapping the Database in B's frame (`b/Frame.jsx`), so it has no tool strip, no `RightRailTop`, no window tabs, no floating dock.
- The result grid carries a checkbox column and tall summary headers; fxr's list (`FileTable`) has neither.

Why it got through:
- The W5 to W7 brief named the references and "the app's existing frames"; it never named fxr's Home or Editor. The board mapped references to parts, not to fxr's regions, and I passed it unread against fxr.
- Nothing checks structure: the 51 gates read source; `validate:render` reads paint, faces, rows and overlap (R0 to R5). On-theme colours in a layout no KOL screen has pass.

## W1 — The two screens, read

### 1.1 — fxr's Home and Editor, region by region, then Folio — ✅ built 2026-12-14
- fxr first: `Home.jsx` and `Editor.jsx` and the parts they draw; then Folio's `Browser.jsx`, `FolioShelf.jsx`, `Writer.jsx`, `EditorChrome.jsx` and `Chrome.jsx` as the child's version; where Folio differs from fxr, fxr wins and the difference is written down.
- Home (`kol-fxr/src/editor/pages/Home.jsx`): `CatalogHome` (kol-shell: `sidebar`, `topBar`, `filters`, `view` grid or list, `list`), `HomeRail` (Search, the places list, Starred), the top row of kind buttons (Design, Motion, Document…), the filter `Dropdown`s and the grid/list toggle, the list as `FileTable` (fxr's `layout/Table.jsx`), the file Rail `RailFile` opened by a row's cog.
- Editor (`kol-fxr/src/editor/pages/Editor.jsx:378`): plan-2026-12-13-chess-ui-match 8.1's table, plus what his picture shows: the icon strip, LeftRail with the file title, Pages (`+`) and Layers; the canvas with rulers; the right Rail with `RightRailTop` (avatar, play, Export), Design/Prototype tabs and zoom, then windows whose headers carry `+` (Page, Styles, Export); the floating tool dock at the bottom.
- **Acceptance:** two tables here, every region with its KOL part and where it sits in Folio's and fxr's source; 0 regions without a part; Folio-vs-fxr differences listed.

Read for this, 2026-12-14: fxr `docs/documentation/INDEX.md`, `00-overview` (3), `01-frame` (8), `02-home-and-library` (4), `04-editor` 01 to 04 whole and 05 to 09 by heading (vector, paint and boolean internals, no region in them), `03-files-and-accounts/05-settings-and-theme` (the window), `17-phone` by heading; source `src/editor/pages/Home.jsx`, `Editor.jsx`, `layout/Table.jsx`, `home/RailFile.jsx`, `home/BrowserTopBar.jsx`, `ui/LeftRail.jsx`, `ui/RightRail.jsx`, `shell/tools/ToolDockEditor.jsx`, `shell/Properties.jsx` (its hint line); the KOL parts they draw here (`CatalogHome`, `CatalogPage browser`, `HomeRail`, `FileTable`, `Table variant="list"`, `RailFile`, `EditorShell`, `LeftRail`, `EditorRightRail`, `RightRailTop`, `ToolRail variant="dock"`); Folio `Browser.jsx`, `FolioShelf.jsx`, `Writer.jsx` (the shell and rail top), `EditorChrome.jsx`, `Chrome.jsx`.

**Table 1, fxr Home** (`kol-fxr/src/editor/pages/Home.jsx:483`, fxr docs `02-home-and-library/01-home`). Marker is what R6 reads.

| Region | Where | KOL part | fxr source | Folio's version | Marker |
|---|---|---|---|---|---|
| Page | the whole window, no switcher | `CatalogHome` (kol-shell) on `CatalogPage browser` | `Home.jsx:483` | `CatalogPage browser` in `Browser.jsx:83` | `[data-browser]` |
| Rail | left, 240 | `HomeRail` (kol-component): head as `Menu` + `MenuTrigger` + `Avatar` (`homeMenu`), `headAction` icon button, search `Input` with `SearchPopover` (`recent`), place rows `NavRow` (`items`, one lit), Starred group, `AccountMenu` foot | `Home.jsx:487` | its own `Rail` + `Head` (`Menu`, `MenuTrigger`) + `NavRow` rows, no Starred, no account foot | `aside[data-rail=left]` inside `[data-browser]` |
| Top bar | main column top, 49 high | fxr's own `BrowserTopBar`: `Breadcrumb size="lg"`, Back and Forward `Button size="sm"`, actions at the right | `home/BrowserTopBar.jsx` | its own `TopBar` (Breadcrumb, actions), no Back and Forward | `[data-browser-top-bar]` |
| Create pills | top bar, right | `Button size="lg" radius="full"` with the kind's `IconFrame`, then More with a `Menu` | `Home.jsx:509` | none | in the top bar |
| List row | 24 high, 20 under the bar | `CatalogHome listTop`: `lead` left (Trash's `TabsRow variant="chip"`), `filters` right: `Dropdown fused={false} size="xs"` (Tags, Type, Sort), `ButtonGroup layout="joined" variant="icons"` (grid, list) | `Home.jsx:468`, `551` | `Dropdown` and `ButtonGroup` in `FolioShelf.jsx` | `[data-browser-list-row]` |
| Title row | in place of the list row, in a folder | `SectionText pageHeader` (glyph, menu, actions) | `Home.jsx:555` | none | |
| Listing | the rest | grid: `ContentCard` / `FolderCard` on `CatalogGrid`; list: `FileTable` through `layout/Table.jsx` | `Home.jsx:575`, `577` | grid `CatalogGrid` + `ContentCard`; list `Table variant="list"` with its own columns | `[data-file-box]` |
| File rail | right, over a dim, from a row's cog or Settings | `RailFile` | `Home.jsx:588` | none (Folio has no file rail) | `[data-kolbox-overlay=rail]` |
| Menus and search | over the page | `Menu` (right click), fxr's `ModalSearchHost` on `CommandOverlay` | `Home.jsx:602`, `628` | `SearchOverlay` on `CommandOverlay` (`Chrome.jsx:115`) | |

**Table 2, fxr Editor** (`kol-fxr/src/editor/pages/Editor.jsx:378`, fxr docs `04-editor/01-the-screen`, `01-frame/02-rails`, `03-dock-and-timeline`).

| Region | Where | KOL part | fxr source | Folio's version | Marker |
|---|---|---|---|---|---|
| Switcher | far left, 49 | `RailSwitcher` (mark, File, Home, the screen's tools, Settings) | `KolboxView.jsx` | none: the rail head's `Menu` is the way out | `nav[data-rail-switcher]` (R6, on every B route; Home draws none) |
| Shell | the window | `EditorShell docked` (`left`, canvas `children`, `right`, `toolbar`, `canvasFooter`) | `Editor.jsx:378` | `EditorShell docked` (`Writer.jsx:733`) | `[data-shell]` |
| Left rail | left, 240, resizable | `RailResize` + `LeftRail variant="editor"`: `RailHeader size="sm"` (file name as `ButtonSplit variant="joined" tone="ghost"`, the place line, Minimize UI), Pages (`LabeledControlSection` with search and `+`, `NavRow size="xs"` rows), Layers (`LabeledControlSection`, `TreeRow` rows) | `Editor.jsx:342` | its own `Rail` + `RailLibrary` (`EditorChrome.jsx:24`: `LabeledControlSection` with `TreeRow`) | `aside[data-rail=left]` |
| Canvas | centre | `main[data-canvas]` on `--kol-kolbox-canvas`, the engine's `CanvasArea` with rulers | `Editor.jsx:402` | the document surface, a `ToolRow` over it, `StatusBar` under it | `main[data-canvas]` |
| Dock | canvas foot, centre, floating | `ToolRail variant="dock"` (kol-shell): slots, folds with `Menu` "Tool variants", rules, one-shots | `shell/tools/ToolDockEditor.jsx` | none: a `ToolRow` across the canvas top | `[data-kol-dock]` |
| Right rail top | top of the right rail | `RightRailTop` through `RailTop.Provider`: row one account chip, play split, Export; row two Design and Prototype with the zoom field, or the screen's own `row` | `Editor.jsx:388`, `ui/RightRail.jsx` | its own copy in `Writer.jsx` (`railTop`: same rows, `TabsRow` of formats as the second row) | `[data-rail-top]` |
| Right rail | right, 240, resizable | `EditorRightRail variant="editor"` (title row, optional `tabs`), sections `LabeledControlSection variant="editor"` with `end` actions (`+`), rows `LabeledControl`; an empty state is one `text-help` line (`Properties.jsx:131`) | `shell/Properties.jsx` | its own `Rail` with `DocumentSections`, `PageSection` (`LabeledControlSection`) | `aside[data-rail=right]` |
| Timeline | canvas foot | `TimelineDock layers`, `AppFloatNav variant="toolbar"` over it | `Editor.jsx:105` | none | `[data-timeline]` |
| Windows and menus | over the screen | `Menu`, the window registry, `CommandOverlay` | `Editor.jsx:425` to `430` | `CommandOverlay`, `HubSettingsRail frame="window"` (`Chrome.jsx:152`) | |

Regions with no part: 0 (the top bar is fxr's own 24 lines over KOL's `Breadcrumb` and `Button`; Folio has its own copy too).

**Where Folio differs from fxr (fxr wins):**
- Home's rail: Folio draws `Rail` + `NavRow` itself; fxr uses KOL's `HomeRail` (head menu, search with its popover, Starred, account foot). Chess takes `HomeRail`.
- Home's page: Folio uses `CatalogPage browser` bare; fxr uses `CatalogHome` (list row, title row, selection, band, keys). Chess takes `CatalogHome`.
- Home's top bar: Folio's has no Back and Forward; fxr's has both. Chess takes fxr's.
- The list: fxr's file list is `FileTable` (fixed file columns); Folio's shelf list is `Table variant="list"` with its own columns and header sort. A query's rows have their own columns, so chess takes Folio's part, which is FileTable's look (`.kol-table--list`): one header row, no checkbox column.
- The editor's left rail: Folio's `RailLibrary` is its own `Rail`; fxr's is KOL's `LeftRail`. Chess takes `LeftRail`.
- The rail top: Folio copies `RightRailTop`'s markup into `Writer.jsx`; fxr draws KOL's `RightRailTop` and passes its own second `row` (Write, Type and the Tuner do). Chess takes `RightRailTop` with `row`.
- The dock: Folio has a `ToolRow` across the canvas top; fxr floats `ToolRail variant="dock"` at the canvas foot. Chess takes the dock.
- Settings: both use `HubSettingsRail frame="window"`, opened by ⌘, over the screen.

## W2 — A: the Database as fxr Home

### 2.1 — The list screen — ✅ built 2026-12-14
- `/a/database` draws `CatalogHome` inside A's AppShell: `HomeRail` places are Games, Saved queries, Lessons, Find games (each a list); the kind buttons are the 4 suggestions; the filter `Dropdown`s are the facets (colour, result, time class, month), each choice writing its `WHERE` through `sqlClicks.js`; list view only, the list is `FileTable` (or CollectionTable drawn to FileTable's look: no checkbox column, one header row) of the query's rows.
- The SQL the screen ran shows in one line above the list (`CodeCell`, one line); editing it reruns. A header press sorts through `sqlClicks.js`.
- A row's cog opens the file Rail (`RailFile`'s anatomy): the game's fields as rows and Load on board. Lessons open as a list whose row loads the lesson's SQL; its one line shows under the SQL line, never as a paragraph in a Rail.
- **Acceptance:** the screen's regions are exactly W1's Home table; a facet choice and a header press each change the SQL line to valid SQL whose rows equal the list; 22 lessons and 4 suggestions run with 0 errors; pictures beside fxr Home in Kolbox light and dark.
- Built 2026-12-14: `apps/chess/src/database/DatabaseHome.jsx` (`CatalogHome` + `HomeRail` + fxr's `BrowserTopBar` ported to `apps/chess/src/lib/BrowserTopBar.jsx` + `Table variant="list"` + `RailFile`), the engine and stores in `database/useDatabase.jsx`. Read 2026-12-14: color facet gives `SELECT * FROM games WHERE color = 'white'`, engine 5 rows, list 5; the opponent header gives `… ORDER BY opponent`, the first row matches; 22 lessons (8 Lessons, 8 Find games, 6 Openings) and 4 suggestions run, 0 errors. Pictures 302 (fxr Home light), 304 (dark), 306 to 309 (Kolbox and Default, light and dark).
- Decided for review: the places are Games, History, Lessons, Find games and Openings, and Saved queries is the rail's Starred group (fxr's own pinned list), so nothing of the old screen is dropped; the suggestions are fxr's create pills without a kind tile (a query has no kind); the list is `Table variant="list"` (FileTable's look, the caller's columns), since FileTable's columns are fixed to files; a game row's cog opens `RailFile` titled Game with the row's fields and Load on board.
- Question for him: `BrowserTopBar` is fxr's own and now copied into chess; it belongs in kol-shell beside `CatalogHome`. Lift it?
- Question for him: fxr's Home has a grid view; a query's rows have no cover, so A draws the list only (as this phase says).

## W3 — B: the Database as fxr Editor

### 3.1 — The query screen — ✅ built 2026-12-14
- `/b/database` inside B's frame (`b/Frame.jsx`, EditorShell, Kolbox): LeftRail Pages becomes Queries (saved queries, lessons and Find games as pages, `+` makes a new one), Layers becomes Tables with their columns and types (`RailSchema` drawn as layers); the canvas is the results grid (FileTable look); the floating tool dock holds Run, Save and Paste game.
- Right Rail: `RightRailTop`, tabs Query and Column. Query: windows Filter `+`, Sort `+`, Group `+` (a `+` adds a row, the row writes its clause through `sqlClicks.js`), then SQL (`CodeCell`). Column: the selected column's `TableColumnSummary`.
- **Acceptance:** the screen's regions are exactly W1's Editor table; one Filter, one Sort and one Group row each write valid SQL whose rows equal the grid; pictures beside fxr Editor in Kolbox light and dark.
- Built 2026-12-14: `apps/chess/src/b/Database.jsx` (`EditorShell docked`, `LeftRail` with `pagesLabel="Queries"` and Tables as `RailSchema`, `RightRailTop` with Query and Column as its row, `ToolRail variant="dock"` with Run, Save and `GamePaste`). Read 2026-12-14: Filter color black gives `… WHERE color = 'black' LIMIT 10`, engine 5, grid 5; Sort adds `ORDER BY played_at`, 5 and 5; Group gives `SELECT played_at, count(*) AS n … GROUP BY played_at ORDER BY played_at`, 5 and 5; the three rows stay after each write. Pictures 303 and 305 (fxr Editor), 338 and 339.
- Decided for review: the lesson's line sits in the Query tab as its own window, two lines at most (fxr's rail hint); the count line sits at the canvas top; Export downloads the rows as CSV; double click on a game row loads it on the board.

### 3.2 — What leaves — ✅ built 2026-12-14
- The current `DatabasePage.jsx` and any layout-only pieces go to `_local/retired/NNN-database-own-layout/`; `CodeCell`, `TableColumnSummary`, `sqlClicks.js` and `lessons.js` stay. `RailSchema` stays only if 3.1 draws it; otherwise it is retired through the ledger.
- **Acceptance:** 0 imports of retired files; `pnpm validate` green.
- Done 2026-12-14: `DatabasePage.jsx` to `_local/retired/216-database-own-layout/` with its INDEX row; `RailSchema` is drawn by 3.1 and stays. The footer credit (games pulled monthly by kol-scrape) left with it: fxr's colophon sits in Settings › About. Question for him: carry that line into About, or let it go?
- Ticked 2026-12-14: the two red gates were the mono work's (`useMono` classified, FoundationsMono on kol-mono classes); `pnpm validate` all 51 clean.

## W4 — A check that a page keeps its screen

### 4.1 — R6 template regions — ✅ built 2026-12-14
- Each app route in `scripts/validate-render.mjs` declares its screen (`home`, `editor` or `page`); R6 checks the page's top-level regions against that screen's as fxr draws it (by the shells' region markers) and that Rail children are `LabeledControlSection` windows or the screen's list parts, never text blocks over two lines.
- **Acceptance:** the retired Database layouts fail R6 (planted copies under `_local/tmp/`); after W2 and W3 they pass; fxr's own Home and Editor pass when pointed at.
- Built 2026-12-14 in `scripts/validate-render.mjs`: `screen` on each chess route, R6 at desktop, and `--url <url> --screen <kind>` to point it at any page. Read: the retired layout planted under `_local/trash/254-database-on-fxr/planted/` fails on both routes (A: no browser, an editor's shell, a 10-line text block in the right Rail; B: no rail top, no dock, the same block); the new screens pass; fxr served locally passes as `home` (`#/home`) and `editor` (`#/editor`) in light and dark.

## W5 — Every chess screen held to fxr

### 5.1 — The map — ✅ built 2026-12-14
- Every chess route under `/a` and `/b` (overview, analysis, play, database, stats, insights, bot, settings) gets its fxr screen (Home, Editor, or a fxr page fxr already has: settings Rail, Command, a dialog) and the regions and parts fxr uses there; a route with no fxr counterpart is named and asked how fxr would draw it.
- **Acceptance:** one table: route, its fxr screen, every region that differs and the fix; 0 routes unmapped.

| Route | fxr screen | R6 | What differed | Fix |
|---|---|---|---|---|
| `/a` | Landing (a page) | page | nothing | none |
| `/a/analysis` | Editor, drawn in A's own frame | page | A keeps its own content and order (5.2) | none |
| `/a/play` | Editor (in a game) | page | the lobby has no fxr counterpart | question below |
| `/a/database` | Home | home | its own three-column layout | W2 |
| `/a/stats`, `/a/insights` | none | page | no fxr counterpart | question below |
| `/a/bot` | the Library's example page | page | nothing | none |
| `/a/settings` | the settings window | page | A draws AppShell's settings page | question below |
| `/b` | Landing | page | nothing | none |
| `/b/analysis` | Editor | editor | the Opening window held text blocks of 4 and 5 lines | `OpeningAutopsy clamp`: two lines in the Rail, whole on Insights |
| `/b/play` | Editor (in a game) | page | the lobby has no fxr counterpart; in a game it draws the Editor's rails | question below |
| `/b/database` | Editor | editor | its own layout, no dock, no rail top | W3 |
| `/b/stats`, `/b/insights` | none | page | no fxr counterpart | question below |
| `/b/bot` | the Library's example page | page | nothing | none |
| `/b/settings` | the settings window | page | drew the settings page in the canvas | `HubSettingsRail frame="window"` over the overview, from `b/Frame.jsx` |

- Question for him: Statistics and Insights have no fxr screen. Keep them as pages, or draw them as fxr's Home with a listing?
- Question for him: Play's lobby has no fxr screen; the nearest is the Library's example page. Keep the lobby as it is?
- Question for him: A's Settings is AppShell's page. fxr's is a window over the screen; move A to the window as B now does?

### 5.2 — The fixes — ✅ built 2026-12-14
- Each difference from 5.1 is fixed by drawing what fxr draws there (its parts, its regions); A keeps chess's own content and order, B takes fxr's screen whole.
- **Acceptance:** R6 passes on every chess route in Kolbox light and dark; pictures of each route beside its fxr screen.
- Second pass 2026-12-14, after his coordinator's check of B against 303 and 305: B's frame draws fxr's `RailSwitcher` (the mark opens a main menu of Command and the frame's actions, the seven screens, Settings at the foot; none under 768), and R6 checks it on every B route; the rail tops carry fxr's account chip (`AccountMenu compact` in a Tooltip, `b/AccountChip.jsx`); the SQL window wraps (`CodeCell wrap`); Database's head is the file name as fxr's split with its File menu (New query, Save query, Run query) and the Minimize UI toggle with `RailPill`, Analysis's too; Analysis has one dock, the transport toolbar centred at the canvas foot with Step, Flip, Setup and Paste game after it; the opening in the Rail is plain rows (its name, a two-line help line) and the Review marks are coloured dots with the word in a tooltip; `LeftRail` draws the Inserts tool only with `inserts`. Pictures 354 to 369.
- Pictures 2026-12-14: fxr 302 to 305; chess A 306 to 337 (Kolbox and Default, light and dark), B 338 to 353 (Kolbox light and dark).
- Copy that moved: B's settings now reads Settings (Display: Mode), Shortcuts (B's own list from the frame) and About (`27,200 chess.com games, analysed in the browser.`, the three links); the page's KEYBOARD rows were A's ⌥ keys and stay on A.

## W6 — Shipped

### 6.1 — Publish and docs — ✅ built 2026-12-14
- `pnpm validate:render` green first, then publish what changed (kol-component, kol-shell, kol-chess as needed) and update `docs/operations/01-release/02-shipped-packages.md`, the chess family page, `docs/documentation/00-overview/09-what-checks-see.md` (R6), the phase log and its INDEX row.
- When the plan closes, the pictures he was not pointed to leave `_local/screenshots/` for `_local/tmp/`.
- **Acceptance:** tarballs return 200; docs name R6; the phase log row exists.

## W7 — Every chess screen in fxr's two rails

His words, 2026-12-14: *"WHERE ARE THE RAILS?! one left holds the site nav and features on different pages, right one holds settings. like FXR. was that lost upon you ? … even FXRs biggest feature is the home system, but you just took the colors."* And: *"we have beein doing this for like rediculously long … whaats different now? how is the next plan better?"*

What failed in W5: the map let each route pick its fxr screen and let some have none (Statistics, Insights, the Play lobby went to his questions); my check opened 3 of 16 B pictures and passed Statistics with no rails. What is different: no route chooses, no route is exempt, and I open every picture.

### 7.0 — What the docs say, read 2026-12-14
Read in full: fxr `02-home-and-library/01-home.md`, `01-frame/01-app-strip-and-addresses.md`, `02-rails.md`, `05-search-and-shortcuts.md`, `06-windows.md`, `04-wave-mark-menus.md`; KOL `04-compositions/17-settings.md`, `19-rails.md`, `26-kolbox-system.md`, `08-chess-system.md`; code `kol-fxr/src/editor/pages/Home.jsx:483` and KOL `organisms/HomeRail.jsx`.
- Home is the file system and has no switcher: its rail starts at the window's edge. The rail (`HomeRail`) holds the title as a menu (Screens, Elsewhere, Settings…), the search field, the places, Starred, the account chip at the foot. Its last place, Settings, opens the Settings window and is never lit. The browser right of it is `CatalogHome` with fxr's top bar (Back, Forward, breadcrumb, create pills) and the list row.
- Every other screen has the switcher (49 wide): the wave mark opening the main menu (Home, Actions…, the screen's own menus, then Landing, Chromes, Media, Sign in, Settings…), File, Home, the screen's own tools, and a Settings tile at the foot.
- Each screen mounts its own left rail and right rail (rails doc, "What each screen mounts"): left holds the screen's own things (Editor: file header, Pages, Layers); right is "Properties": the rail head (account chip, Preview, Export, then a second row) and the screen's sections. Rails are 240, the panel colour, one 1 px edge line, header `md` or `sm`, sections `LabeledControlSection` with actions at the right, rows bare until hovered; only Home's rail lights the place on screen.
- Settings is a window, never a rail: tabs Settings, Shortcuts and About, opened by Cmd+,, Option+7, the switcher's Settings tile, the main menu's Settings…, Home's Settings place and `#/settings`, over the screen beneath it. It holds app preferences only (KOL `17-settings.md`).
- Search is one window per screen, Cmd+K (KOL's `CommandOverlay`), tabs Overview, Actions, Tools, Pages; S opens the shortcuts sheet.
- The dock floats at the canvas's bottom centre; the transport and timeline float at the canvas's foot.

### 7.1 — The rails on every route, A and B — ✅ built 2026-12-14
- What lives where, screen by screen, is `docs/operations/07-apps-tier/12-chess-sitemap.md`; it is the build's spec and changes with it.
- Every chess route (`/a/*` and `/b/*`: overview, analysis, play, database, stats, insights, bot) draws fxr Home's two rails, as `kol-fxr/src/editor/pages/Home.jsx` draws them.
- Read first, whole: fxr `docs/documentation/01-frame/02-rails.md` (what each screen mounts), `01-app-strip-and-addresses.md` (the switcher), `06-windows.md` (the Settings window), `02-home-and-library/01-home.md`; KOL `docs/documentation/04-compositions/17-settings.md`.
- Left: the page's own rail, as fxr's table "What each screen mounts" gives each screen one. Home is "Home" (`HomeRail`: search, the places, Starred, the account chip in its foot) and its places are the chess screens (Overview, Board, Play, Database, Statistics, Insights, The bot, then Settings), never views over games: results, colour and time class are the browser's filter Dropdowns; every other screen's left rail holds that screen's own things, as the Editor's holds Pages and Layers: saved queries and tables on Database, the moves and the game list on Board, openings on Insights.
- Right: the screen's "Properties", as fxr's: the rail head (account chip, Preview, Export) and the screen's sections, `LabeledControlSection` with `+` where a list grows: Statistics' time class and date range, Board's engine and review, Play's bot and clock, Database's Filter, Sort and Group.
- Settings stays where fxr keeps it: the Settings window (`HubSettingsRail frame="window"`, tabs Settings, Shortcuts, About), opened by the switcher's Settings tile, Cmd+, and the main menu, over the screen beneath it. App preferences only (KOL `17-settings.md` § What goes in the rail); a screen's own controls are its right rail, never the window. The kol-scrape credit goes to its About.
- **Done when:** every chess route is built from fxr's docs, region by region: what fxr's rails doc mounts for that kind of screen, and nothing fxr does not draw.

### 7.2 — No checks
- His words, 2026-12-14: *"no checks, the only constant i can find is that you are doing chekcs and they fail every time, so stop doing checks"*.
- No new check, no R6 change, no tables, no picture rounds. The work is the build: each screen read from fxr's docs and built from them. One picture per route at the end, for him to look at.
- Built 2026-12-14 (no checks, no pictures, his word: *"no checks just publish and then do the plan"*): A and B are one frame, `apps/chess/src/screens/Frame.jsx` (`base`, B `style="kolbox"`, A follows the saved Style), and one set of screens in `apps/chess/src/screens/` (the old `b/` folder). Home screens (Overview on both, A's Database) draw no switcher; every other screen draws `RailSwitcher` with the main menu (Home, Actions…, the screen's own File and View or Query menus, About, Settings…). Overview is `screens/Home.jsx` on `CatalogHome` and `HomeRail` (the chess screens as places, Settings last opening the window, starred games, the Game rail from a row's cog, Result, Colour, Time class and Month filters, list and grid). Board, Play, Database (B), Statistics, Insights and The bot each draw `LeftRail` with their own things and `EditorRightRail` under `RightRailTop`. Settings is the window everywhere (Board: piece set, board colours; Engine: depth), opened by the switcher tile, Cmd+, the main menu, Home's place and `/a/settings`, `/b/settings`; About holds the landing's words and the kol-scrape credit. Keys: Cmd+K, S, Cmd+, and `\`.
- KOL for it: kol-component 0.448.0 `LeftRail sections`, kol-chess 0.18.0 `BOARD_THEMES` exported, kol-dashboards 0.24.0 `GridCard id`, all three published 2026-12-14. kol-theme 0.286.0 published (FontClassesIgnoreSwitches).
- Left out: the board's coordinates setting (ChessBoard has no switch for it); Play's dock has Takeback where the sitemap said Offer draw (the bot has no draw logic). Overview and the grid show the newest 500 games of a filter, with the count line saying so.
- Retired: `_local/retired/218-chess-pages-before-rails/` (A's Board, Shell, Landing and Settings pages, PlayLobby and Play's page parts).

