# Plan — Checks that see what renders, then the chess Database built under them

**Raised:** 2026-12-13, his words: *"I dont trust this fully, I asked you to rad everythign and diff against what conforms to OUR SYSTEM and you did and NOTHIGN turned up. then the FIRST image I view is illegal? how is that possible? your checks are broken?"*
**Status:** BUILT 2026-12-13 (kol-component 0.446.1, kol-shell 0.165.1, kol-folio 0.8.2, kol-chess 0.17.1, kol-hardware 0.13.4, kol-dashboards 0.23.3; `validate:render` clean first, 328 page views, 493 allowed). Open: the ALLOWED rows in `scripts/validate-render.mjs` are the off-system backlog. Was DRAFT — Open: W1 to W8. Approved 2026-12-13 to run end to end, his words: *"Im gonna approve this /g go on entire plan , I just dont want you to stop until this plan is done, and you just tell me what decisions were made, and docs updated"*. Checks first (W1 to W4), so the Database (W5 to W8) is measured by them.
**Merged:** plan-2026-12-13-chess-database, on his word 2026-12-13: *"can we not include the database views in the plan?"*
**Shape:** W › phase › list.
**Laws carried:** never delete; scripts get no comments but the header JSDoc; ports are task-scoped (the check starts and kills its own servers); every gate has its doc.
**How a phase closes:** the gate fails on the fault that got through (a planted copy of it), then passes once the fault is fixed; `pnpm validate` green.

Why they missed it, 2026-12-13:
- The 50 gates read source text. A class that exists, a tone that exists and a third-party theme prop all pass, whatever the page then draws.
- `validate:render` reads the page, but has no chess routes, runs Default only, and does not check faces, colours or tones. It is "required before a publish" and was not run before the four publishes this session.
- The W6 picture script never proved its Style: the app ignored the stored Style, the log printed an empty variant, and 40 Kolbox pictures were Default.
- `tone="grey"` is `primary` under another name (71 uses in 41 files), so a row of grey and primary buttons reads as a choice in source and draws as one.

## W1 — Pictures prove their Style — ✅ built 2026-12-13

### 1.1 — Read back or fail — ✅ built 2026-12-13
- Every capture script sets the Style on `<html>` and reads `data-theme-variant` and `data-theme` back before each shot; a mismatch fails the run, it never saves.
- One shared helper under `scripts/` that W6-type checks import, not a copy per task.
- **Acceptance:** run against an app that ignores the stored Style, the capture fails with the route named; 0 pictures written.

## W2 — The render check covers every app in both Styles — ✅ built 2026-12-13

### 2.1 — Routes and Styles — ✅ built 2026-12-13
- `validate:render` gains chess (`/a/*` and `/b/*`) and runs each route in Default and Kolbox, light and dark.
- **Acceptance:** chess appears in the run; R0 to R3 reported per Style and mode.

### 2.2 — R4 faces — ✅ built 2026-12-13
- Every text node's computed face is one the active Style's type set names (Default: its mono and sans; Kolbox: Inter and its mono for code); code blocks allowed mono in both.
- **Acceptance:** a planted Default-only face in Kolbox fails R4 with the element and route.

### 2.3 — R5 surfaces and ink — ✅ built 2026-12-13
- Every painted background, border and text colour resolves to a value the active Style's tokens give; a third-party theme (CodeMirror's navy) fails.
- **Acceptance:** today's Database page fails R5 on the editor; after the editor takes KOL's surfaces it passes.

### 2.4 — Run before publish — ✅ built 2026-12-13
- `pnpm publish` steps in `docs/operations/01-release/` run `validate:render` first, and the release doc says so in its steps.
- **Acceptance:** the release playbook's steps name it; one publish run shows it green first.

## W3 — Aliases that hide a choice — ✅ built 2026-12-13

### 3.1 — `grey` and `faint` — ✅ built 2026-12-13
- Move the 71 `tone="grey"` and `faint` uses to the tone they draw (`primary`), retire both names through the ledger (R3, 30 days), and a gate refuses a new use.
- **Acceptance:** 0 `tone="grey"`/`"faint"` in the tree; the gate fails on a planted one.

## W4 — The docs — ✅ built 2026-12-13

### 4.1 — What each check sees — ✅ built 2026-12-13
- `docs/documentation/00-overview/` gets one page: which gates read source, which read the page, and what neither sees.
- **Acceptance:** the page lists every gate with "source" or "page"; linked from the validate doc.

The Database page, where it stands: three tabs. Query (CodeMirror SQL, canned and saved queries, a history of 5, results in a `Table`), Browse (the games on read-only `CollectionTable`) and Learn (lessons as cards with SQL and a Try button). They are three tools side by side; nothing ties them, and nothing shows what a query is made of.

## W5 — The Database reference — decided, shown after — ✅ built 2026-12-13

His ruling 2026-12-13: *"re your reerences, are you being serious.. that discusting, not the function the look is gross.."* and *"sure use your reference for the logic and the base structure, but lets try to find nice looking frames that fit kol?"*

### 5.0 — His ruling 2026-12-13
- *"we dont have to talk , you just make a choice and show me after. just fix something that works with kolbox at least partly. I thind record manager f.e. collection manager could be a good start because CMS is  a database and framer has this view for their cms sets"*.
- Decided: the Database page starts from `CollectionTable` (alias RecordManager), the Framer-CMS-like collection view KOL already has, in Kolbox first; the references in 5.1 and 5.2 shape what it grows (schema Rail, column summaries, clicks that write SQL, the SQL editor on KOL surfaces).
- 5.3's board is made and shown with the result, not ruled before the build.

### 5.1 — Logic and structure (kept)
- DuckDB's UI for the structure: tables and columns in a left Rail, the query, the results, a summary per column. Pictures `_local/trash/_media/screenshots/001-before-888/287` and `288`.
- Datasette for the logic: a click filters and writes its SQL into the editor. Pictures `289` to `291`.
- Neither is a reference for the look.

### 5.2 — The look (his references)
- dbvis.com: the SQL in mono with the keywords in one colour; results that switch Text, Grid and Chart; the column picker listing `NAME [TYPE]`.
- drawDB and the Figma community file "SQL Database | Redesign" (`k71HAX7qTSByxySUKJPgJj`, node 187-1059): tables drawn as cards, a header and one row per column with its type in colour, lines joining keys.
- Basedash (Figma `d4nSjtaOed58aglAyk5dpo`, nodes 0-1 and 2002-6): real app screens; a left Rail of pages, a toolbar with search on ⌘ + K, a count with a chart over the table. His word: *"the last one has real desings … and looks like it fits workbox nicely"*.

### 5.3 — Frames that fit KOL — ✅ built 2026-12-13
- Pull the Basedash and SQL Redesign frames from Figma, pick the ones that read as KOL (Kolbox first, Default second), lay them on one board beside the KOL parts that would draw each region.
- **Acceptance:** one board in `_local/screenshots/` he can read without opening anything; every region named with the KOL part that draws it, or "new part".
- He rules the board.
- Built: `_local/trash/_media/screenshots/001-before-888/293-database-board.png` (eight regions from Basedash 4:414 and SQL Redesign 5424:18688 beside the KOL part; three new parts: RailSchema, TableColumnSummary, CodeCell).

## W6 — The Database, one screen, not three tabs — after W5 — ✅ built 2026-12-13

### 6.1 — The frame — ✅ built 2026-12-13
- Left Rail: the tables and their columns with types; clicking a column puts its name in the editor.
- Middle: the SQL editor on top, the results grid below.
- Right Rail: saved queries, history and lessons in one list.
- **Acceptance:** one route, no tabs; a fixture query runs and fills the grid; clicking a column in the left Rail inserts it at the cursor.

### 6.2 — Results that explain themselves — ✅ built 2026-12-13
- Each result column heads with its type and a summary (distinct count, a small histogram or top values).
- **Acceptance:** every result column shows its type and a summary; a 10-row fixture result shows the right distinct counts.

### 6.3 — Clicks write SQL — ✅ built 2026-12-13
- Clicking a value adds `WHERE column = value` to the query, a column header sorts with `ORDER BY`, a facet groups with `GROUP BY`; the SQL changes visibly in the editor and runs.
- **Acceptance:** three clicks (filter, sort, group) each change the editor's SQL to a valid query that returns what the grid shows.

### 6.4 — Lessons in the same place — ✅ built 2026-12-13
- A lesson loads its SQL into the editor with a line on what it does; Try runs it; the next lesson builds on it.
- **Acceptance:** every lesson runs with 0 errors on the fixture data and on live DuckDB.
- Measured 2026-12-13: 22 lessons and 4 suggestions, 0 errors on DuckDB-WASM over the fixture games (the fixture twin now runs the same engine; it returned every row whatever the SQL before). Filter, sort and group each wrote valid SQL whose row count and columns match the grid, A and B; distinct counts match `count(DISTINCT)` on all 12 columns; a column press inserted `opponent` at the cursor. Pictures 294 to 301, Style read back before each; Kolbox text Inter, code JetBrains Mono.

## W7 — Faults in the Database console today — ✅ built 2026-12-13

### 7.0 — Seen 2026-12-13
- His word: *"aha kolbox dark THIS SI MONO!!! breaks … wrong buttons wrong text"* on `274-chess-query-console-kolbox-dark.png`.
- Cause: the W6 pictures of app parts never switched Style; the app ignored the stored Style, the log showed an empty variant, and the check passed it. 40 app pictures retaken with the Style set and read back; live Kolbox reads Inter.
- Every console button wore the same grey (`grey` is `primary`'s alias); Run query now takes `accent`. ✅ 2026-12-13.
- Open: the editor draws CodeMirror's own dark theme (navy), not KOL's surfaces; the canned queries are buttons where they are suggestions. Both go with W6. ✅ 2026-12-13: the editor is `CodeCell` on KOL's tokens (no CodeMirror theme), the canned queries are the right Rail's Suggestions.

## W8 — The Database parts shipped

### 8.1 — The parts — ✅ built 2026-12-13
- The query view's parts are KOL parts: the schema Rail, the editor cell and the explained results grid go to kol-component as general parts (they are not chess); chess composes them.
- **Acceptance:** the parts are exported with previews; `apps/chess` draws them; both Styles pictured.
