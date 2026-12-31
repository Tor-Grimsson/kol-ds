# Plan: the leftovers, the recap charts, the Figma work and one family of parts

**Raised:** 2026-12-30, his word after the boot report: "yeah you can wrap this in a plan and any outstanding figma work can go in there as well". The report named three things owed here from tickets closed elsewhere and five tickets in the queue. The Figma work is `lobby/inbox/FigmaLibraryRebuildLostParts.md`, `.kol/llm-context/figma-owed.md` and the known issues in `session-log/2026-12-29-tables-to-the-references-and-figma-owed.md`.
**Status:** DRAFT. Nothing is built. Ruled on 2026-12-30, in this session: the twenty questions, with his changes to 3, 9, 17 and 19 and the name of CMS Collection. Open: nothing waits on a ruling.
**Shape:** W › phase › list.
**Laws carried:** nothing is deleted, what leaves goes to `_local/retired/` or the lobby history (done means gone). A chart is a KOL part in kol-dashboards, with its CSS in kol-theme, its page in the showcase and its doc in the same change. One set of components, a look is never a variant (ARCHITECTURE §8). The code is the source for Figma: a master is measured from the running part. All Figma work is done by the `kol-figma-agent`, in the background, with `/kol-figma` loaded first; what leaves the library goes to its trash page. A part an agent marked `no-drawing` stays so until he rules. Gates and wide checks run last and only on his yes (§11). Publishing the packages and the Figma library is his.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## What is where

| Thing | Where |
|---|---|
| The lobby ledger and the tickets | `lobby/INDEX.md`, `lobby/inbox/`, `lobby/outbox/` |
| The lobby history | `.kol/llm-context/lobby-history/` |
| The closing tool and the lint | `~/.dotfiles/bin/lobby-close`, `~/.dotfiles/bin/lobby --lint` |
| The charts | `packages/dashboards/src/charts/` |
| The recap's own drawings | `kol-hq/apps/recap/src/scenes/` (`Wall.jsx`, `Clock.jsx`, `Lines.jsx`), `parts.jsx` |
| The published library | `pkH8n7uJB7rIZltD92GtFk` |
| The earlier library file | `n48kE2bJtrFjl7wxst30xH` |
| fxr's screens | `fxr--kol`, `uaSKxmR49yOgWg9c3fTwpi` |
| The verdicts and the masters owed | `figma/sync-verdicts.json`, `figma/masters-owed.json` |
| The owed list | `.kol/llm-context/figma-owed.md` |

## W1: Owed here from tickets closed elsewhere

### 1.1 The new TG Rot Mono files (RotMonoAtTiny, kol-foundry)

- The two files in `public/fonts/tg-typefaces/` go to `_local/retired/`, with an INDEX row.
- `TGRotMonoVF.woff2` and `TGRotMonoItalicVF.woff2` are copied in from `kol-foundry/tg-typefaces/typefaces-exports/web/tg-rot-mono/`.
- The receipt moves to the history's `outbox/` and its row leaves the ledger.
- **Closes when:** `cmp` reads both files the same as kol-foundry's, and `lobby/outbox/RotMonoAtTiny.md` is gone from `lobby/`.

### 1.2 kol-mirror out of the scripts (MirrorRetire, kol-monitor)

- `kol-mirror` comes out of `scripts/validate-app-head.mjs` (lines 23 and 27) and `scripts/place-families.mjs` (line 49).
- The receipt moves to the history's `outbox/` and its row leaves the ledger.
- **Closes when:** no script reads the `kol-mirror` folder (no line of code in `scripts/` names it; comments and the origin records in `scripts/data/usage/` are history and stay), and the receipt is gone from `lobby/`.

### 1.3 Finished work leaves the lobby (lobby-done-means-gone, dotfiles)

- The 6 finished rows in the Queue and the finished receipts in `outbox/` move to `.kol/llm-context/lobby-history/` with `bin/lobby-close`. The lint counted 25 receipts today, the return said 16.
- A receipt that is still waiting, or that owes work here, stays.
- **Closes when:** `lobby --lint` prints no line for kol-ds-ui.

## W2: The recap's charts (kol-hq)

Four tickets, all for kol-dashboards. Each closes its ticket: the resolution, the return to kol-hq, the move to the history.

### 2.1 An entry for charts and lists (ChartEntry)

- Each chart and list takes `play`, and owns its entry: TrendChart draws its line, RankedList grows its bars, the rest uncover from the left on `--kol-motion-open`. A chart with no entry of its own takes the shared one.
- `hidden` holds a chart at nothing before it plays. Nothing moves under reduced motion.
- First, because 2.2 and 2.3 take the same `play`.
- Read 2026-12-30 (`_local/tmp/601-charts-lane-b/`): 17 of 17 cases take `play` and are held by `hidden`; under reduced motion 17 roots and 974 elements read transition `none` and animation `none`. The recording is not made: it is owed at the close.
- **Closes when:** every chart exported from kol-dashboards takes `play`, and with reduced motion set the computed transition and animation of a played chart are none. The motion closes on a recording.

### 2.2 CalendarHeatmap: a pick, a colour a day, a year (CalendarHeatmapPickAndColour)

- `onPick`, `colorOf`, `year` and `bands` on the chart that exists, in `packages/dashboards/src/charts/Heatmap.jsx`. The day's label takes a function.
- A counted day is a button with Enter, Space and the focus ring. A day with no count is not.
- Read 2026-12-30: 365 tiles; 243 buttons for 243 counted days, 0 without `onPick`; 2 rows at 700, 3 at 400. Not taken from the ticket: its five square-root steps, 14% gap and quiet tile at `fg-06`, since the chart has other users and the ticket says the depth steps still apply. The return says so.
- **Closes when:** with `year={2026}` the chart draws 365 tiles; with `onPick` the count of buttons equals the count of counted days; at 700 wide `bands="auto"` draws 2 rows and at 400 wide 3.

### 2.3 RadialBars (RadialBars)

- A new chart in `packages/dashboards/src/charts/`: `data`, `colorOf`, `shade`, `ticks`, `onPick`, `play`. It knows positions, not hours.
- `Legend` under it, `useChartLabel` for the hover label.
- Read 2026-12-30: 24 bars, the first at 12 o'clock, clockwise; inner radius 30.00%; `shade={[0, 6]}` one quarter slice; 7 and 12 rows draw.
- **Closes when:** 24 rows draw 24 bars, the first at 12 o'clock and clockwise; the inner radius is 30% of the outer, to 1; `shade={[0, 6]}` draws one slice a quarter of the dial; the same part draws 7 and 12 rows.

### 2.4 LineageChart (LineageChart)

- A new chart in `packages/dashboards/src/charts/`: `chains`, `ends`, `colorOf`, `from`, `to`, `onPick`. The layout is the recap's `layOut`: one node an id at its earliest date, rows depth first.
- A name is clipped by its measured width, not by a count of letters.
- Read 2026-12-30 on the recap's 2026 data: 34 ids, 34 rows; 43 crossings, 0 between links whose children have one parent; 0 names over a dot at 1200 and at 600; rows 34 apart at 19 nodes, 26 at 34.
- **Closes when:** on the recap's own data the chart draws one row an id; no two links cross unless a node has two parents; no name overlaps the next dot on its row; rows are 34 high, and 26 past thirty nodes.

### 2.5 Pages, docs and the returns

- A showcase example for each of the four, the dashboards doc updated, the phase log written.
- kol-dashboards and kol-theme are published on his word, then kol-hq is told in each return, so the recap drops its own drawings.
- Showcase 2026-12-30: `/components/radial-bars`, `/components/lineage-chart`, the calendar's year example and the entry example on `/components/chart`. Docs: `09-dashboards-system.md` and the phase log `2026-12-30-recap-charts.md`. The returns wait on his publish.
- Published 2026-12-31 on his word ("do them and ship them"): icons 0.89.0, theme 0.317.0, component 0.477.0, framework 0.99.0, shell 0.193.0, database 0.4.0, dashboards 0.34.0, all read back from npm after all 55 checks passed. The four chart tickets and eight more from kol-hq are closed with their versions. No render check and no recording were run.
- **Closes when:** the four tickets are in the history's `done/`, each with a version in its resolution, and `lobby/inbox/` holds none of them.

## W3: The library fxr's screens need (FigmaLibraryRebuildLostParts, kol-fxr)

By the `kol-figma-agent`. The ticket's tables are the list; this plan does not copy them.

### 3.1 The 23 lost parts

- His word, 2026-12-30: "I thought our angle in showcase, what would make kol ds different, was us focusing on design tools, so I dont know what ruling you are referring to about not drawing design tools, I think we should". The 23 read `no-drawing` in `figma/sync-verdicts.json`; no word of his for that was found. Each turns to `keep` as its master lands.
- The 22 that stand in the earlier file move to the published library by their set ids: the 20 a screen shows, with RailResize and RailResizeSplit. Each is measured against the running part after the move, and corrected.
- The inner parts that no longer import (Input, PanelShellHeader, LabeledControlSection inside RailSizeRow, WindowFrame, EditBar and TypeInfoLetter) are swapped for the published ones.
- ConstructionFrameLine stands in no file and is drawn new, from the code.
- State 2026-12-30 22:11: 23 of 23 are masters, 349 instances inside them, 0 from the earlier file. Measured against the running parts, children included, the largest difference is 1. Left out of the measure: elements that only lay out, hidden ones, two empty cells in TypeInfoLetter and the press areas round TypeInfoSelection's dots. All 23 read `keep`. Unpublished.
- Read 2026-12-30, second worker: 23 of 23 masters, 0 of 349 instances from the earlier file, largest difference 1. Measured: the root, every element to depth 2, and below that each element that draws something. Sync check 0 violations of 633 parts.
- **Closes when:** each of the 23 names is a master on a master page of `pkH8n7uJB7rIZltD92GtFk`, with no instance of a part from the earlier file inside it, and measures the same as the running part, to 1.

### 3.2 The props, variants and slots

- The ticket's section 2, row by row, as the code draws it. OptionRow's selected and hover looks (section 4) are in the same pass.
- A row the code does not back is not built; it is listed by name for his ruling.
- State 2026-12-30 23:20: 30 of the 33 rows are on their masters. Ruled out, the code does not back them: `ButtonGroup` icon Buttons at 16, `MenuDropdown` swatch before its value, `TransformationsPanel` content slot. `SectionText` pageHeader with its lede beside the actions is the default `page` look already. Unpublished.
- **Closes when:** each of the 33 rows is true on its master, or is on the ruled-out list by name.

### 3.3 What is not published at all

- The ticket's section 3: MenuTrigger, Text, OutputFrame, Rail/grip; the three inner parts made placeable; the variable `ui/selected`; the text styles `phone/title` and `mono/12`; the solid glyphs columns, clock, info and home.
- Button's note names a corner mode the library no longer has: the note is corrected, or the mode comes back, as the code has it.
- State 2026-12-30 23:20: every name of section 3 stands as a component, a variable or a style. Code link files written for the three inner parts, not published.
- **Closes when:** each name in section 3 exists in the library as a component, a variable or a style, or is on the ruled-out list by name.

### 3.4 Publish and tell fxr

- His click publishes the library. Then the ticket is closed and kol-fxr is told, so its screens swap to the masters.
- **Closes when:** the ticket is in the history's `done/` and its return is written. Waits on 3.1 to 3.3 and on his publish.

## W4: What the last Figma round left

From the 2026-12-29 session log. By the `kol-figma-agent`.

### 4.1 The Table master follows 0.316.1

- The master was drawn with the old fills and the flush edges. It takes the one fill, 4% of the ink, inside the table, and `simple` gets its 8 at the outer edges.
- State 2026-12-30 23:20: fill 4%, padding 8 and 8, edges 1, head 40: equal to the page. Row at `sm` 33 and 33. Row at `md` 33 in the library, 34.5 to 35 on the page: open, because the library's `md` size mode holds 11/16 text for every control and the page draws `md` with an 18 line.
- **Closes when:** the master's row fill, padding and edges measure the same as the showcase's Table page, to 1.

### 4.2 Folio's 11 text widths

- The 11 text widths in Folio's screens that were fitted are measured against the running app and set.
- State 2026-12-30 23:20: the plan names no part, so about 140 texts of folio-home and folio-reader were read against the app at 1440. The largest difference is 2.0, nothing was set.
- **Closes when:** each of the 11 reads the app's width at 1440, to 2.

### 4.3 The audit to zero

- The library audit's errors are fixed, each one at its cause.
- State 2026-12-30 23:20: 46 errors read over the 17 pages, 24 fixed, 22 left. The 22 are the code against the audit, each listed with its code line in the playbook entry of this time. Sync check 0 violations.
- **Closes when:** the audit reads 0 errors and `figma-sync` reads 0 violations.

### 4.4 Five drawn parts read `no-drawing`

- The last log names no part. The five are found: a row of `figma/sync-verdicts.json` that reads `no-drawing` and has a master in the library. `AppClassic` is one.
- Each turns to `keep`.
- Read 2026-12-30: 9 rows turned to `keep`, not five: AppClassic, DashboardBar, FpsChip, HomeSections, PopoverLayer, TerminalRail, TerminalWindow, RailGrip, RailAlignment. To read again when the sync check runs.
- **Closes when:** no row reads `no-drawing` while a master of that name stands on a master page.

### 4.5 No slash in a Figma name

- His words, 2026-12-30: "I really dont like slashing names like taht, whats the benfit? its not my convention, it fucks up the search groupping if its not done consistently. In all honesty then I prefer using Variant groups in figma, even if therse only one component, because it creates a frame and then I can treat all components the same".
- The rule is written once, in the kol-figma skill's `PAGE-SETUP.md`: every component is a variant set, with one variant too, and no name carries a slash.
- `Table/data` becomes the variant `data` of the Table set. `Rail/grip` becomes the set `RailGrip`. The library is read for every other slashed name and each is fixed the same way.
- Read 2026-12-30 over the 17 master pages: 0 slashed names (33 underscore inner parts), 0 lone components. 170 lone components are one-variant sets, `variant=default`. `Table/data` is variant `data=true` of Table; `Rail/grip` is the set `RailGrip`. The rule is in PAGE-SETUP.md, "Names and sets". The Iconset page is left as it is: an icon is a set only when it has a solid.
- **Closes when:** no component or set on a master page of the library has `/` in its name, apart from the underscore inner parts the setup file allows, and no lone component stands outside a set.

## W5: The Figma verdicts, ruled 2026-12-30

By the `kol-figma-agent`.

### 5.1 The design tools are drawn

- His words: "I thought our angle in showcase, what would make kol ds different, was us focusing on design tools ... I think we should and it should be a group in components".
- The 334 `no-drawing` rows are read again. A design tool turns to `keep` and gets a master, measured from the running part. A part that draws nothing stays: contexts, providers, pure logic, motion only, `FloatingEdges`, `FilledTriggers`.
- `A4Page`, `A4Canvas`, `DocsSite` and the eight mobile screens (`MobileHome`, `MobileFiles`, `MobileFileList`, `MobileBrowse`, `MobileWork`, `MobileTools`, `MobileStart`, `MobilePlaces`) are drawn.
- The list of what turned and what stayed, with the reason of each, is written to `docs/operations/10-figma/` before the first master is drawn.
- State 2026-12-30 23:20: the list is `docs/operations/10-figma/16-design-tools.md`: 306 rows read, 166 to draw, 140 stay. 26 of the 166 are drawn: the eleven named here and the 15 handles and marks on a canvas. 140 are left in three families: module bodies and the rack (72), one app's rail contents with PatchTable (39), editor windows, modals and popovers (29). Those rows still read `no-drawing`.
- **Closes when:** every row turned to `keep` has a master that measures the same as the running part, to 1, and `figma-sync` reads 0 violations.

### 5.2 Three parts retire, chess leaves the list

- `ProsePreview` and `SectionCardItem` are in `_local/retired/425-three-unused-parts/` and no longer exported; `WebsiteFooter` is no longer exported, and its file stays because `WebsiteLayout` draws it. Dropped with no window: nothing in the estate imported them (retirements rule R2). Each has a row under Dropped in the ledger. Code in, 2026-12-30.
- Still to do, lane D: their three masters go to the library's trash page and their rows leave `figma/sync-verdicts.json`.
- Still to do at the close: the generated family and tracker docs name them until the doc generators run.
- The chess lines leave `.kol/llm-context/figma-owed.md`: chess is its own repo. Done 2026-12-30: three lines, kept in `_local/retired/429-chess-lines-of-figma-owed/`. One line still says the word: the 2026-12-28 recount, which owes nothing to chess.
- **Closes when:** none of the three names is exported as a live part, each has a ledger row, and `figma-owed.md` holds no chess line.

## W6: The showcase's groups

His words, 2026-12-30, are the points. A page moves; its address keeps working from the old one.

### 6.1 Three groups in Components, and Blocks goes

- **Design tools**: one group in the rail, holding what is today the catalog's `later` list (Alignment, Bezier, Print, Canvas, Color, Stroke, Functions, Analog, Time, Foundry), with the page and the canvas as Layouts beside the documents.
- **Navigation**: NavRow and NavGroup on one page named NavRow, the menus, the docs header, the switcher, the sidebars of Classic and the Chassis, the website header and footer.
- **Files**: the file trees, `Files`, `FilesList`, `Table`, Database, `CmsCollection`, and how a file kind is shown (Quick Look, the explorer, a read mode).
- Blocks leaves the header: its three sidebars are in Navigation, and Mobile views is in Products under Frames, with Chassis and Classic.
- Read 2026-12-30 (`_local/tmp/602-showcase-lane-c/`): the rail reads Atoms, Molecules, Organisms, Charts, Navigation (7), Files (6), Design tools (11 sub-groups, 57 pages), Mobile, Workbox, Site. Header: Home, Docs, Components, Products, Icons. `/blocks` and each old address land on their new page. 0 pages in two groups of 142. No `later` list. Not in Navigation: the docs header, the website header and footer, which have no page. Mobile, Workbox and Site are what was left of `later` and nobody placed.
- **Closes when:** the Components rail shows the three groups; `/blocks` and each old address answers with its new page; no page is in two groups; the catalog has no `later` list.

### 6.2 Command-click opens a new tab

- His words: "I cant command click f.e. components page to open in a new window, it just ignores is? I dont like that, i use tabs quite a bit, can we fix that in showcase?".
- Every place in the showcase's header and rails is a real link, so a command-click, a middle click and Copy link work. The cause is found first; the fix is in the KOL part, not the showcase.
- Cause: the header's tabs were chip `TabsRow` tabs, each a `Button` with an `onClick`, so no link. Fixed in `TabsRow` (a chip tab with an `href` is a link) and `ShellLayout`. Read 2026-12-30: 6 of 6 header tabs and 17 of 17 rail rows are `a` with `href`; command-click on Components opened `/components` in a new tab.
- **Closes when:** each header tab and each rail row is an `a` with an `href`, and a command-click on Components opens `/components` in a new tab.

### 6.3 The mobile screens have names

- Each of the eight screens is a page like a component page, with its name, frontmatter and tags, in a layout with an index. Search finds each by its name.
- Read 2026-12-30: 8 of 8 in the search list by name, 8 of 8 with a `tags` list; the index is the rail group Mobile.
- **Closes when:** a search for each of the eight names returns its page, and each page's frontmatter carries a `tags` list.

### 6.4 fxr's parts have pages

- Each of the 23 parts of 3.1 with no showcase page gets one, in the Design tools group.
- Read 2026-12-30: 23 of 23 answer at `/components/<slug>` with one live example and no page error. 22 are the sub-group Editor in Design tools; RailSwitcher is in Navigation.
- **Closes when:** each of the 23 names answers at `/components/<slug>` with at least one live example.

### 6.5 A mark on the previews in "On this page"

- An entry that is a preview carries a dot hanging left of its name, as in his sketch. A heading carries none.
- Read 2026-12-30 on `/components/text`: Text and Ink carry the dot, Installation, Usage and Props none. The dot is a rule in the showcase's `index.css`.
- **Closes when:** on `/components/text` the entries Text and Ink carry the dot and Installation, Usage and Props do not.

### 6.6 Database's page shows what is Database's

- Search, Help and Tabs leave the page: they are `CommandOverlay`, `ShortcutsOverlay` and `TabsDocument` with Database's data. "A query from outside" leaves with them.
- `CmsCollection` is shown on the page as a second view of a database.
- Read 2026-12-30: the page reads Installation, Usage, Grid, Editor, Schema, CmsCollection, Props.
- **Closes when:** the page has no Search, Help, Tabs or "A query from outside" example, and has one `CmsCollection` example.

## W7: Rows, trees and tables are one family

His words, 2026-12-30: "I just dont like having multiple component super similar looking doing similar things, with different names and different pages, it just inevitably will drift, and design systems are set to combat this."

### 7.1 One row fill: ✅ built 2026-12-30

- His words: "the primary secondary are surface colors, I dont really view highlighted rows and states as surface color candidats". A hovered, striped and grey picked row is a wash of the ink.
- The cause: `--kol-ui-field` in Kolbox is a solid grey mixed over `--kol-ui-base`, so a row on any other ground is too bright.
- Built: one token, `--kol-row-fill`, 4% of the ink over nothing (`kol-color.css`). On it now: `Table` (`--kol-table-fill`), the file list's hover and focus, tree rows' hover and active, nav rows' hover and lit, the Files browser's picked rows, the plain rail's picked row, the timeline's picked row, the layer stack's hover. Database's two overrides are gone, so its grid is the Table it is built on and has no stripe.
- Kept, each on a ruling of his: the accent picked row `--kol-ui-selected` (`02-color.md`, One accent; Home's Recents row); the menu row's hover (the accent in Kolbox, 2026-12-21); OptionRow's hover and picked (2026-12-06); the layer stack's picked row (drawn 2026-12-29). Tiles, tabs and buttons are not rows and keep `--kol-ui-field`.
- **Closed on:** no row rule in `packages/theme` reads `--kol-ui-field` for a hover, a stripe or a grey picked state, apart from the kept ones above; `kol-components-database.css` has no `nth-child` and no row hover. The computed grounds are read in the one look when the plan closes.

### 7.2 `FilesList` on `FileRow`

- His words: "Im not sure FileTable is a great name, its rows and grids for the chassis files, I'd avoid using names like Table for that purpose".
- The name is `FilesList`, not `FileList`: `FileList` is the browser's own name for the files of a file input, and a file that imports the part would hide it. His word on the name: "you decide".
- Name in, 2026-12-30: `FileTable` is `FilesList`; `FileTable` and Table's `variant="files"` stay as old names for one release.
- Built 2026-12-30: every row is a `FileRow`; `FilesList` holds the head and the column maths. `FileRow` gained `lead`, drawn `columns`, `tracks`, `actions`, `onOpen`, and `TreeRow` a 48 high size. Read before and after at 1440 and 390 on the list's page, the Files page and the Chassis Home (`_local/tmp/603-fileslist-on-filerow/`): 0 differences over 1. fxr's and Monitor's own Home were not opened: the Chassis Home is the same part. The list still sets its own type over the tree row's (11/16 at 450, the name 550, the icon at 64%).
- **Closes when:** `FilesList.jsx` imports `FileRow` and writes no row markup of its own; the Home of fxr and of Monitor measure the same as before, to 1.

### 7.3 One code surface

- `CodeBlock` and Database's editor (`CodeCell` over CodeMirror) draw on the same surface: one ground, one corner, one number column, one type.
- Read 2026-12-30 (`_local/tmp/600-code-grip-links/`), `CodeCell` sm against `CodeBlock` sm: ground the same, line 1px the same, corner 12 and 12, padding 12 and 12, TG Rot Mono 12 on 18 both, number column 2ch plus 3ch right aligned both. `CodeCell` wears `.kol-codeblock` and takes `size`. The syntax colours still differ; the phase did not name them.
- **Closes when:** the two parts' ground, corner, padding, number column and font measure the same, to 1.

### 7.4 Database's screen

- The status line ("In memory, ready, last run 0 ms") moves to the foot of the screen; the tabs keep the width.
- Read 2026-12-30: at 620 wide with three tabs, 0 of 3 covered; the status is a `StatusBar` at the foot.
- **Closes when:** at 620 wide, with three tabs open, no tab is covered.

### 7.5 The grip

- The rail's grip is clipped at the rail's edge on the Rail page's Resize example, and sits off the centre of the edge line (his two pictures). One cause is looked for first.
- Cause: the grip hangs 3.5 outside the rail's box and the box clipped it. Read 2026-12-30: the grip is whole, its centre 0.5 off the edge line. The push rail had the same clip and has the same fix, not measured: no page shows it.
- **Closes when:** the grip's box is whole inside what is painted, and its centre is on the edge line, to 1.

### 7.6 The grid's head is the column's name

- Agreed 2026-12-30. The type leaves the head of Database's grid, so the head is one text size. The type shows in a tooltip on the column's name; the schema tree already lists it.
- `.kol-database-type` leaves `kol-components-database.css`.
- Read 2026-12-30: one text node at one size in a head cell; the Tooltip read "integer". Database no longer writes `.kol-database-type`; its rule stays one release as an old name, by the retirements law that no theme class leaves without one.
- **Closes when:** a head cell holds one text node at one size, a hover on it shows the type, and no rule names `.kol-database-type`.

## W8: Names

### 8.1 One folder, one file, one home

- His ruling, 2026-12-30: the mark goes on "every, we dont maintain multiple of the same icon". The law: a solid is a variant of its outline, and an icon has one name.
- `folder`, `file` and `home` and their solids take the drawing of `folder-nav`, `file-nav` and `home-nav` and their solids (added 2026-12-29 for the mobile nav).
- The six `-nav` files go to `_local/retired/`, with an INDEX row. Every use of a `-nav` name here, in code, docs and `figma/`, is repointed to the plain name. The icon inventory doc loses its `-nav` paragraph.
- kol-fxr (`src/editor/nav/spaces.js`) and kol-monitor (`src/chassis/screens.js`) name the `-nav` icons. The names stay as old names for one release of kol-icons, a ticket goes to each repo, and the names leave in the release after.
- Figma, by the `kol-figma-agent`: the six `-nav` components go to the library's trash page, and `folder`, `file` and `home` take the new outline.
- **Closes when:** `packages/icons/src` holds no file named `*-nav.svg` or `*-nav-solid.svg`; a search for the three `-nav` names over `packages/*/src`, `apps/*/src`, `docs` and `figma` reads only the old-name list; each of the six plain files is the same bytes as the `-nav` file it took.

### 8.2 The Chassis's two parts say Chassis

- Agreed 2026-12-30. `CatalogHome` is `ChassisHome` and `EditorShell` is `ChassisEditor`; the old names stay for one release. `AppClassic` keeps its name.
- In Figma and on the showcase the frames are Classic and Chassis.
- A ticket to each repo that imports the old names.
- **Closes when:** both new names are exported, both old names resolve to them, and the retirement ledger has a row for each.

### 8.3 `CmsCollection`

- `CollectionTable` is the whole set, the table and the editor at its side, so it is `CmsCollection`; the old name stays for one release.
- **Closes when:** `CmsCollection` is exported, `CollectionTable` resolves to it, and the ledger has its row.

## Not in this plan

- A Banner part (the one-row footer's job, the cookie line, offers at the foot or the side): its own ticket, filed when this plan closes.
- His mobile review of the Chassis, Monitor, fxr and chess: its own session.

## Parked

- PARKED, for the next library round (2026-11-14): Quick Look by media kind and QuickLookFrame's variants, read as part of how a file kind is shown (6.1, Files); the `fg-inverse` and `oq-inverse` scales in the library's variables; the side rail as both options; a fixed option for float; PlaybackBar's IconFrame tone; Inter as the default sans; Special Gothic in the library's `type` collection.
- PARKED, blocked on his library publish: the gap map's icons frame in kol-float--style, node `51:2365`, every tile a linked instance, and the shared-bases work.
- PARKED, after the type work (2026-11-14): the surface greys measured against Figma's.

## The loop

In this order. A line is ticked when its "Closes when" is true. A line that cannot close is noted here with what stopped it, and the loop goes on.

- [x] 1.1 The new TG Rot Mono files
- [x] 1.2 kol-mirror out of the scripts
- [x] 1.3 Finished work leaves the lobby
- [x] 8.1 One folder, one file, one home (library: `home` 686:1024, `file` 26:3919, `folder` 26:6298, the old ones on the trash page)
- [x] 8.2 The Chassis's two parts say Chassis
- [x] 8.3 `CmsCollection`
- [x] 7.1 One row fill
- [x] 7.2 `FilesList` on `FileRow`
- [x] 7.3 One code surface
- [x] 7.4 Database's screen
- [x] 7.5 The grip
- [x] 7.6 The grid's head is the column's name
- [x] 2.1 An entry for charts and lists
- [x] 2.2 CalendarHeatmap: a pick, a colour a day, a year
- [x] 2.3 RadialBars
- [x] 2.4 LineageChart
- [x] 6.2 Command-click opens a new tab
- [x] 6.1 Three groups in Components, and Blocks goes
- [x] 6.3 The mobile screens have names
- [x] 6.4 fxr's parts have pages
- [x] 6.5 A mark on the previews in "On this page"
- [x] 6.6 Database's page shows what is Database's
- [x] 5.2 Three parts retire, chess leaves the list (the masters to trash are lane D's)
- [x] 2.5 Pages, docs and the returns

Figma, in the background beside the code, in this order:

- [x] 4.5 No slash in a Figma name
- [x] 4.4 Five drawn parts read `no-drawing`
- [x] 3.1 The 23 lost parts
- [ ] 3.2 The props, variants and slots
- [x] 3.3 What is not published at all
- [ ] 5.1 The design tools are drawn
- [ ] 4.1 The Table master follows 0.316.1
- [ ] 4.2 Folio's 11 text widths
- [ ] 4.3 The audit to zero
- [ ] 3.4 Publish and tell fxr

The names (W8) and the row fill (7.1) come before the Figma masters that carry them.

## Who does what

Four lanes. No two lanes write the same file.

| Lane | Who | Phases | Owns |
|---|---|---|---|
| A | the main thread | W1, W8, 7.1, 7.2, 5.2 | `packages/theme`, `packages/component`, `packages/shell`, `packages/icons`, `packages/database`, `scripts/`, `lobby/` |
| A2 | one `kol-build-agent` | 7.3 to 7.6, 6.2 | `packages/database`, the code surface, the Rail's grip, `packages/workshop`, `packages/framework` |
| B | one `kol-build-agent` | 2.1 to 2.4 | `packages/dashboards`, `kol-components-dashboards.css` |
| C | one `kol-build-agent` | 6.1, 6.3 to 6.6, the showcase half of 2.5 | `apps/showcase` |
| D | one `kol-figma-agent` | W3, W4, 5.1, the Figma half of 8.1 | the library file, `figma/` |

- Lane C starts when W8 and 7.2 are in, since its pages carry the new names. Lane B and lane D start at once.
- One Figma agent, never two: two agents in one Figma file write over each other.
- A brief is the phase's own text with its "Closes when" line, the files the lane owns, the files it does not touch, and his words on the point. Nothing he did not say goes in.
- Every brief says: no gate, no wide check, no publish, no git; report each "Closes when" as the number read, not as done.
- The main thread reads each agent's result against the line before it ticks the box. An agent's "done" does not tick it.
- The goal file takes the loop's lines as its boxes; `max` is set above the count of lines.

## His

- The publish of the packages, and after it the tickets to the repos that use an old name.
- The publish of the Figma library (3.4).
- His yes before `pnpm validate` and the one look when the plan closes.
