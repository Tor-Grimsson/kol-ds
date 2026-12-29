# Plan — Chess A true to the repo, chess B in the Workbox look, every part matched to KOL

**Raised:** 2026-12-13, his words: *"first we see the chessboard, the pieces and all the components it already has . check if it has a match in ds. right? then after ui we talk about engine?"* … *"really not first just a big scan? just a check to see?"*
**Status:** BUILT 2026-12-13 (kol-theme 0.284.0, kol-component 0.445.0, kol-shell 0.165.0, kol-chess 0.16.0). Open: kol-fxr and five repos move off the old names (tickets `OldNamesIconMenuRow`). Was: W2 to W8, reviewed on Fable 2026-12-13, ruled by him 2026-12-13 (*"nice"* to the idea, then *"yeah it would be cool if we get it to work there, then it has a purpose … if not then we have the tables"*). Every change is for chess: chess parts land in `packages/chess`; a general part grown for chess (Avatar, SegmentedToggle, ContentCard, CollectionTable) lands in kol-component, where the other apps get it too. One scan, nothing changed; what happens to each part is talked after he reads it, and the engine after that (plan-2026-12-13-chess-into-apps).
**Shape:** W › phase › list.
**Laws carried:** names he states are binding; RAIL is the KOL word, so kol-chess's own `Rail.jsx` (the analysis column beside the board) is named for what it is in the table; the scan reads only, it moves and changes nothing; never touch kol-chess.
**How a phase closes:** measurable acceptance line first; a scan changes no file outside this plan.

Where it stands: kol-chess (`~/dev/projects/kol-chess`) draws its board with kol-chess's `ChessBoard` and `NotationPanel`, uses 33 kol-component, kol-shell and kol-dashboards parts, and writes 21 parts of its own: Rail (analysis column), Stage, BoardView, OpeningStrip, EngineTab, GameReview, EngineSample, OpeningAutopsy, Suggestions, Card (Learn), LearnTab, QueryConsole, PasteGame, PageHeader, Row and Block (Bot), TimeControlPicker, NewGameDialog, OpponentMedia, OpponentRow, plus the clock, eval and badge bits inside PlayPage and StatsPage. `packages/chess` already has 20 parts (ChessBoard, ChessPiece, NotationPanel, PlaybackControls, VariationTree, MaterialSummary, PiecePalette, SetupPanel, GamePicker, GamePaste, GameArchiveTable, ChessSidebar, ChessAnalysisLayout and the rest).

## W1 — The scan

### 1.1 — Every part, match or not — ✅ built 2026-12-13
- One list: the board, the pieces, each of the 21 own parts and the inline bits (clock, eval, result badges, opponent rows), each with a KOL match named or "none".
- The 33 KOL parts it already uses, each marked current or retired since kol-component 0.152.
- **Acceptance:** every part in the list has "match: <KOL part>" or "none", 0 blank; no file changed but this plan.

### Result (read 2026-12-13, kol-chess untouched)

Has a match (13): board, squares, coordinates and last-move mark (`ChessBoard`, already used); pieces (`ChessPiece`, already used); move list (`NotationPanel`, already used); game table (`GameArchiveTable`, already used); paste a game (`GamePaste`, in the package since 0.15.0); new game dialog (`Dialog`, it draws its own on `FullscreenOverlay`); opponent row (`ContentRow`, already used); result badges (`Badge`); Bot page blocks (`SectionText`); Insights and Stats cards and charts (`DashboardGrid`, `GridCard`, `DashTableCard`, `DashChartCard`, `DashMetricCard`, `DonutChart`, `Sparkline`, `LineChart`, `Heatmap`, already used); app frame (`AppShell`); Settings (`SettingsScaffold`, `SettingsRow`, `SettingsLinks`, `SettingsColophon`); Landing cards (`SectionCardItem`).

Near match (9), the KOL part and what differs:
- Analysis column beside the board (`Rail.jsx`): `ChessSidebar` / `ChessAnalysisLayout`; kol-chess adds Engine and Review tabs.
- Board with its column (`Stage`, `BoardView`): `ChessBoardWithSidebar`; same pairing, its own column.
- Promotion picker (inline in Play): `PiecePalette`; the package's board always promotes to a queen.
- Player bar (initials, name, clock): `Avatar` for the initials; the clock has no KOL part.
- Opponent portrait (`OpponentMedia`): `Avatar`; a photo with initials behind it.
- Time control picker: `SegmentedToggle`; kol-chess lays buttons in a column.
- Page header (`PageHeader.jsx`): `SectionText variant="page"` with `TabsRow`; kol-chess wraps the two itself.
- Learn cards (`Card`): `ContentCard`; kol-chess adds a SQL block and a Try button.
- Bot facts (`Row`, key and value): `SpecList`.

None (7):
- Eval bar and engine lines (`EngineTab`).
- Opening strip (the opening name over the board).
- Game review summary (`GameReview`, counts per move class).
- Clock.
- SQL console (`QueryConsole`, CodeMirror plus results).
- Opening autopsy move rows (`OpeningAutopsy` `Row`).
- Engine sample and suggestions (`EngineSample`, `Suggestions`).

KOL parts it uses that are old names (2): `Icon` (now `IconLoader`), `MenuDropdownItem` (now `MenuRow`). `LabeledControlSection` is the real name again (W2.1). Its own `PageHeader` shares a name with kol-component's old alias for `SectionText`.

## W2 — Names

### 2.1 — LabeledControlSection is the name — ✅ built 2026-12-13
- His words 2026-12-13: *"yeah agreed, because I only know it as LabeledControlSection"*, and 2026-11-08, in the code: *"I always called it labeledControl and LabeledControlSection… I never approved the rename"*. Today's rename to `ControlSection` (component-families 5.1) is reversed.
- `LabeledControlSection` is the component and the export; `ControlSection` becomes the alias on the ledger, dated 2026-12-13, and every use inside KOL (packages, showcase, apps) goes back to `LabeledControlSection`. Docs, the taxonomy key, the family page and `06-one-system.md` rule 16 follow.
- The label stays optional and the fold stays: only the name goes back.
- **Acceptance:** `rg "\bControlSection\b"` over packages, showcase and apps finds only the alias export and words inside `LabeledControlSection`; the ledger row reads `ControlSection` → `LabeledControlSection`; the retirement gate is clean.

### 2.2 — Icon and MenuDropdownItem out — ✅ built 2026-12-13: both stay, still imported by six repos; tickets `OldNamesIconMenuRow` filed, ledger rows name them
- Both are past the 30-day window (retired 2026-11-08 and 2026-10-31). `apps/chess` swaps `Icon` for `IconLoader`; every repo on this machine is scanned for the two names, a repo still on one gets a ticket and the alias stays until it moves.
- Repos only on the iMac are not scanned: named in the ledger row as unchecked.
- **Acceptance:** 0 imports of either name in this repo; each alias is gone to `_local/retired/` with its row closed, or its row names the repo still on it.

### 2.3 — The analysis column is not a Rail — ✅ built 2026-12-13 (`AnalysisColumn.jsx`)
- `apps/chess/src/board/Rail.jsx` is the analysis column beside the board, not an edge surface; it is renamed for what it is (`AnalysisColumn.jsx`), or leaves with 3.1 if `ChessSidebar` replaces it.
- **Acceptance:** no file or component named Rail in `apps/chess` that is not a KOL Rail.

## W3 — The near matches, one phase a part

Each closes on its own: the own part is gone from `apps/chess`, the screen draws the KOL part, the grown prop is in the part's showcase preview, 0 page errors on the route.

### 3.1 — Analysis column on ChessSidebar — ✅ built 2026-12-13
- `ChessSidebar` takes tabs (Moves, Engine, Review). **Acceptance:** the Analysis route's column is `ChessSidebar` with three tabs.

### 3.2 — Board with its column on ChessBoardWithSidebar — ✅ built 2026-12-13
- `Stage` and `BoardView` go. **Acceptance:** the Analysis route draws `ChessBoardWithSidebar`.

### 3.3 — Promotion asks — ✅ built 2026-12-13
- `ChessBoard` asks which piece on a promotion (today it always makes a queen); Play's inline picker goes. **Acceptance:** `promotion.test.js` passes against the package board; a pawn to the last rank in Playwright offers four pieces.

### 3.4 — Player bar and opponent portrait on Avatar — ✅ built 2026-12-13
- `Avatar` already takes a photo with the initials behind it: used as it is, no change to it. **Acceptance:** `OpponentMedia` and the inline initials box are gone; both draw `Avatar`.

### 3.5 — Time control on SegmentedToggle — ✅ built 2026-12-13
- `SegmentedToggle` stacks vertically (a new prop). **Acceptance:** `TimeControlPicker` is gone; the dialog draws `SegmentedToggle`.

### 3.6 — Page header and Bot facts, as they are — ✅ built 2026-12-13
- `SectionText variant="page"` with `TabsRow` replaces the local `PageHeader.jsx`; `SpecList` replaces Bot's `Row`. **Acceptance:** neither own part is left.

### 3.7 — Learn cards stay — no change
- A Learn card is already three KOL parts side by side (`ContentText`, `CodeBlock`, `Button`); a code slot on `ContentCard` would bloat a general card for one screen. It stays app composition.

## W4 — The missing, as new chess parts

### 4.1 — New in `packages/chess` — ✅ built 2026-12-13
- Eval bar with engine lines, opening strip, review summary, clock, and opening autopsy rows, each a part with a showcase preview.
- The SQL console and the engine sample with suggestions stay in the app until a second app needs them.
- **Acceptance:** 5 new exports in `packages/chess`, each with a preview and a catalogue entry; `apps/chess` draws them from the package; the two kept parts are named in the chess family doc as app-only.

## W5 — The games list on CollectionTable

### 5.1 — Read-only CollectionTable — ✅ built 2026-12-13
- His words: *"it would be cool if we get it to work there, then it has a purpose. at least we can see it. if not then we have the tables"*. Drag and edit are already optional (`onReorder`, `onChange`); what is missing is the Rail showing fields without inputs when there is no `onChange`.
- The Database page's games list draws it: one game per record, the Rail shows players, result, opening and moves.
- If the Rail cannot go read-only without bending the part, the games list stays on `GameArchiveTable` and this phase says why.
- **Acceptance:** on the Database route the games list is a `CollectionTable` with 10 fixture games; clicking a row opens the Rail with the four fields; no field is editable; or, the fallback, the reason is written here and `GameArchiveTable` stays.

## W6 — Both Styles, part by part

### 6.1 — The CSS check — ✅ built 2026-12-13
- Every chess part, old and new, pictured in Default and Kolbox, light and dark; anything that reads a colour, shadow or face outside the theme is moved onto it.
- **Acceptance:** one picture per part per Style and mode in `_local/screenshots/`; `validate:shadows`, `validate:consumption` and `scan-theme-unused` clean over `packages/chess` and `apps/chess`; `pnpm validate` all clean.
- Read 2026-12-13: 140 pictures, `_local/trash/_media/screenshots/001-before-888/147` to `286` (23 package parts and 10 app parts in Default and Kolbox, light and dark; B's three Rails and playback in Kolbox, light and dark, B being Kolbox only). `validate:consumption` now reads `packages/chess/src` too. All 50 gates clean.

## W8 — Chess B, the Workbox look

His words 2026-12-13: *"can we say this is /a trying to stay true to chess repo. then we also make a /b that is workbox themed, and looks like fxr? using the rails those layouts?"*

A is W2 to W6: the app as kol-chess has it, on KOL parts. B is the same screens, parts and brains laid out the way kol-fxr is, in the Kolbox Style. One app, two routes: `/a/...` and `/b/...`, `/` opens A.

### 8.1 — The read of fxr's layout — ✅ built 2026-12-13
- kol-fxr's editor screen is read for what sits where: the tool Rail on the left, the properties Rail on the right with its windows, the bottom Rail, the top bar, and which KOL parts draw each. Read 2026-12-13: fxr's editor sits in kol-component's `EditorShell` (5 imports), with kol-shell's `ToolRail` on the left and `AppFloatNav` for the nav; it does not use `AppShell`.
- **Acceptance:** a table here: each fxr region, the KOL part that draws it, and the chess content that goes in it; 0 regions without a part.


Read 2026-12-13 (`kol-fxr/src/editor/pages/Editor.jsx:378`), each fxr region, the KOL part that draws it, and what chess puts there:

| fxr region | KOL part | Chess B puts there |
|---|---|---|
| Frame | `EditorShell docked` (kol-component) | the whole B screen |
| Left Rail | `LeftRail variant="editor"` with `RailResize`; file title and menu on top, layers below | the game: title and Games menu on top, the move list (`NotationPanel`) below |
| Canvas | `EditorShell` children, `data-theme="dark"` canvas | the board (`ChessBoard`), centred |
| Floating tool dock | `toolbar` slot (fxr's own `ToolDockEditor`; KOL has no ToolDock part) | flip, setup, paste a game, as `Button`s in a floating `kol-float` row; no new part |
| Right Rail | `right` slot with `RailResize` and `RightRailTop` (kol-shell) on top, the properties windows below | `RightRailTop` on top, then windows: Engine (eval bar and lines), Review, Opening (opening strip and autopsy rows); on Play: the two player bars with clocks |
| Bottom | `canvasFooter`: the timeline with `AppFloatNav variant="toolbar"` as transport | playback (`PlaybackControls`) as an `AppFloatNav variant="toolbar"` row |
| Nav | no app nav in the editor; Command and the menu reach everything | Command (8.4) |

### 8.2 — `/a` and `/b` — ✅ built 2026-12-13
- Routes split: every screen reachable under `/a` and `/b`; A keeps `Shell.jsx` on `AppShell` as it is; B's frame is `EditorShell` with `LeftRail`, `RightRailTop` and `AppFloatNav`, the parts fxr's editor uses (8.1), and sets `data-theme-variant="kolbox"` while on `/b`, whatever Settings says.
- **Acceptance:** all 8 screens load under both prefixes with 0 page errors; on `/b` `<html>` carries the Kolbox variant and on `/a` it follows Settings.

### 8.3 — B's board screen — ✅ built 2026-12-13
- The board is the canvas in the middle; moves, engine and review are windows in the right Rail; playback is the bottom Rail; board tools (flip, setup, paste a game) are the left tool Rail. Play uses the same frame with the clocks and opponent in the right Rail.
- No new parts: B draws the parts A draws (W3, W4), only placed in fxr's regions.
- **Acceptance:** on `/b/analysis` and `/b/play` the board, move list, eval bar and playback are each inside the region the 8.1 table names; `rg` finds no part defined under B's folder except its frame and screens; a live game plays on `/b/play`.

### 8.4 — B runs on Command — ✅ built 2026-12-13
- His words: *"b can use command , for settins and search and all that"*. On `/b`, ⌘ + K opens KOL's `CommandOverlay`: go to any screen, open Settings, search games and openings, new game, flip the board, paste a game, switch mode. ⌘ + , still opens Settings and `ShortcutsOverlay` lists the keys.
- B's `EditorShell` frame carries no Settings or search buttons of its own: Command is the way in. A keeps its `AppShell` nav as it is.
- **Acceptance:** on `/b`, ⌘ + K opens the overlay; typing a screen's name and Enter lands on that route for all 8 screens; "settings" opens Settings; a fixture opponent's name finds their games; 0 Settings or search buttons in B's frame.

### 8.5 — B's other screens — ✅ built 2026-12-13
- Database, Stats, Insights, Bot and Settings take B's `EditorShell` frame and the Kolbox Style; their content is A's.
- **Acceptance:** each pictured beside its A twin in `_local/screenshots/`; 0 page errors.

## W7 — Out the door

### 7.1 — Publish and docs — ✅ built 2026-12-13
- kol-component, kol-chess and any other touched package bumped with changelog lines and published; `02-shipped-packages.md`, the chess family page, the tracker and the phase log updated.
- A ticket to kol-fxr: 24 of its files import `ControlSection` (read 2026-12-13); they keep working on the alias and move back to `LabeledControlSection` before it drops.
- **Acceptance:** every published tarball answers 200; `pnpm validate` all clean; the phase log has this plan's row.
