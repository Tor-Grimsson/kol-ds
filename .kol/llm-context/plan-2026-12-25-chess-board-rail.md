# Plan — Chess on the Chassis: size, the Board's rail, the Bot page, and the docs frame it should sit on

**Raised:** 2026-12-25, him, looking at `apps/chess` `/a/analysis` beside fxr's editor. Points verbatim: P1 "why does it look like this? if you look at fxr it has different size on the button, do they not both follow the chassis? are these things not in sync?" P2 (on the size and on the Controls tab's older parts) "yes both need fixing". P3 "clearing the board literally takes the pieces off thats a bit strange." P4 "I'm missing the dividers and the convention that fxr uses." P5 "add audit to scan other screens". P6 "bot page is fucked. Its also hard to scroll, pointer seems to get stuck on the codeblocks?" P7 "I'd say just use inter instead of tg-rot, its hard to get a good understanding on when tg rot and when inter, so for now id just use inter like fxr does, right?" P8 "if bot is mainly text, dont we have something like docs though its also has its own problems, like the tg rot issue, color bg, vertical scrollbar bug, text size." P9 "insight as well, similar issues." P10 "statistics is using old metrics right? spacing is very off, also has vertical scrollbar (recurring issue) it should be using same as metric in website". P11 "database is also off and trows errors." P12 "database seems to get its own chrome, all pages are weird.. f.e. lessons is supposed to teach you something about the database right? but it doesnt, if I press 02 SELECT it just opens". P13 "new game is full window? should be a modal window? and I pressed time control but there is no clock or anything to know time". P14 "you should still have some references right? this is f.e. chess.com database view … results … game loaded … this is their explorer which I think in some parts makes more sense in the main content rather then only relying on the rails of the chassis." P15 "I also already designed something to that effect which seems a shame at least not fitting it? … dunno maybe theres a medium between? we shoudl for sure use the chassis, but maybe for the board to aim for something more like chess.com or lichess". P16 "re time, I pressed this which has highlighted 3+0 'start game' then opened and changed the time control, I selected 3+0 and got [the clocks] but these clocks are not good.. you also cant pick up the pieces? or make arrows? chess has these in settings … just fyi". P17 "right drag yes, but when track pad can we set hold control or command? I like your suggestions, but the '/b panel I made needs tlc, we shouldnt take it as is. we should look at lichess and chess.com, Clear board only is needed it you are setting a custom position, yes. Statistics you mean no chassis? not even the left rail?" Ruled in P17: every suggestion stands except as changed there. P18 "something is not fully right about the pieces either. compare [chess.com's] to [ours] its like the strokes are uneven? worth a check". Pictures `867-chesscom-pieces.png`, `868-chess-pieces-strokes.png`. P19 "and the size in view, we will look at that as well right? and board rounding, it has none, but we usuually round at least to 4px right?". Pictures `869-chesscom-board-size.png`, `870-chess-board-size.png`. P20 "I didnt say database gave me errors, I said it was badly designed, and it doesnt show lessons and other stuff I asked for. … i found this image online reference https://vi-sql.com/ somethin glike this I was talking about, has f1 help and that row, its has the sidebar Shemas, search overlay etc. … scrollbars, we just dont want them at all in most cases. Inter, ues just swap it for TG Rot for now in docs and the chess app". Pictures `871-visql-table-view.png`, `872-visql-query-editor.png`. P21 "the scroll on codeblocks, and also I noticed on containers? even if they didnt have code". P22 "the database also should IMO ship as a package that chess takes, so other repos can use it". P23 "sure and does it get a showcase? and does is ship in chassis?" P24 "its like the terminal from website it has multiple views right? wouldnt we want chassis to be modular? to also be callable in a way terminal is?" P25 "I noticed chassis doesnt use [ ] shortcuts for left right rail ? at least not where I looked, is that only set in the writer? … right so lets fix that." P26 "its more about fxr, but worth noting it somewhere, settings arent really aware of the view or feature they are in … I get modular dot toggle in all settings." P27 "in charts, the tooltip or whatever the label on hover is called is way off the pointer." P28 "why does 'heat map' import { Heatmap }? how are you supposed to know whats in heatmap if heatmap imports it as a wrapper? wouldnt it be more helpful to see the more relevant code? or at least give it as an option?" Pictures `873-heatmap-hover-label-off.png`, `874-showcase-heatmap-code.png`. P29 "I think [] are just for the chassis, no reason to dilude that with the chess board panel". P30 "so we have Dashtooltip and tooltip? dont they do the same thing?" and, to one tooltip, "yes". P31 "ok then just stop before publishing, I want to also view the database screenshots and the chess dev".
**Status:** BUILT 2026-12-25, W1 to W17, not published as it stood. His corrections were `plan-2026-12-25-chess-second-pass.md`, built 2026-12-26.
**Shape:** W › phase › list.
**In one line:** the chess app is brought onto the Chassis properly (size, face, scrollbars, rail keys), its board gets a real hand, clock, pieces and panel, its reading pages and Statistics move to the parts made for them, and Database becomes a viewer that ships as its own package.
**The causes:** (1) `apps/chess/index.html` sets `data-density="comfortable"` on the root and fxr sets none, so every control's text is 14 where fxr's is 12 (`packages/theme/kol-base-tokens.css:141`, `kol-design-tokens.css:270`). (2) `apps/chess/src/screens/Analysis.jsx` drops `SetupPanel`, `GamePicker`, `MaterialSummary`, `NotationPanel` and `PlaybackControls` into the rail whole; they were cut from the old sidebar (`AlternativeControlsMock`, kol-chess 0.5.2) and carry their own uppercase `kol-helper-*` headings, spacing and buttons.
**Files:** `apps/chess/index.html`, `apps/chess/src/screens/Analysis.jsx`, `packages/chess/src/apparatus/MaterialSummary.jsx`, `docs/documentation/09-apps/02-chess/03-board.md`.
**Pictures:** his two, `_local/trash/_media/screenshots/001-before-888/830-chess-board-rail-before.png` (chess), `_local/trash/_media/screenshots/001-before-888/831-fxr-rail-reference.png` (fxr) `_local/trash/_media/screenshots/001-before-888/832-chess-clear-board.png` (after Clear board), `833-chess-bot-before.png` (the Bot page), `834-fxr-docs-home.png` and `835-fxr-docs-page.png` (fxr's docs), `836-fxr-docs-scrollbar.png` (the docs rail's scrollbar), `837-chess-insights-before.png`, `838-chess-statistics-before.png`, `839-metric-reference.png` (the website's metric), `840` to `844` (Database: Games, History, Lessons, Find games, Openings) and `845-chess-database-lesson-02.png` (lesson 02 opened), `846` to `848` (Play: New game, no clock, after a move), `849` to `855` (chess.com: database, search, results, row preview, game info, game moves, explorer), `856-chess-b-analysis.png` and `857-chess-live-analysis.png` (his own board design, `/b` and chess.kolkrabbi.io), `858` to `860` (lichess: time grid, study, puzzle), `861` to `863` (Home's Play card, New game opened on Unlimited, the clocks), `864` to `866` (chess.com settings: Engine, Interface, Board), all in `_local/screenshots/`.
**References (P14, ARCHITECTURE §12):** chess.com and lichess are read for logic, what a screen holds and where a thing sits beside the board, never for the look. The look and the frame are the Chassis's. His own board design (`/b`, pictures 856 and 857) is the third reference and the only one whose drawing may be carried.
**Laws carried:** ARCHITECTURE §12 (fxr is the origin: its rail is `LabeledControlSection variant="editor"` with `LabeledControl horizontal` rows, `kol-fxr/src/editor/shell/properties/`); §10 (no chrome built inside the app); §8 (no look by variant); §11 (gates and the browser last, on his yes); nothing deleted, removals go to `_local/retired/`; user-facing text moves verbatim unless a phase names the change.
**How a phase closes:** on its measurable acceptance line. **How the run goes (ruled P31):** it runs W1 to W17 without stopping for a yes: the closing browser look, the recordings and the gates are approved ahead, and the redrawn pieces go in with today's set kept in `_local/retired/`. **It stops once, just before publishing:** nothing is published, no version is bumped on a registry, and no ticket is filed to fxr. At the stop he gets the pictures in `_local/screenshots/` (every Database view, the board, Play, the pieces beside the old ones, each reading page, in light and dark) and looks at the chess dev server himself. Publishing and the fxr tickets are his word after that.

## Order of work (proposed, waits on his go)

1. **Ground rules, every screen changes with them:** W1 size, W5 Inter, W10 no scrollbars, W4.1 the wheel on code blocks, W16 the rail keys. Small, theme, one attribute and one hook.
2. **kol-chess parts:** 13.1 dragging, 13.2 arrows, 15.2 corners, 11.2 the clock, 2.2 Material's heading. One package bump at the end of the step.
3. **The pieces:** 14.1, redrawn and shown to him on a board before they replace anything. Runs beside step 2; nothing waits on it.
4. **The board screens:** 12.1 layout with 15.1 size, then W2 the panel's sections, 2.5 Clear board, 12.2 Explore, 13.3 settings.
5. **Play:** 11.1 New game window, 11.3 Home's Start game, the opponent's settings into the window.
6. **Reading pages:** W6 docs frame fixes first, then W4 Bot and W7 Insights on it.
7. **Statistics:** W8, on the website's dashboard.
8. **Database:** 9.3 the bigger sample, 9.5 the viewer, built as its own package (9.6). The largest single piece, so last.
9. **Games as a finder:** 12.3.
9b. **Beside chess:** 17.1 the hover label and 17.2 the showcase's Source tab any time, they wait on nothing; 17.3 with 13.3.
10. **Close:** docs (`02-chess/01` to `08`, the parts' catalog docs), one browser look in light and dark with fxr's docs up, recordings for dragging and arrows, the gates (approved ahead, P31).
11. **Stop before publishing:** the pictures laid out for him, the list of package versions that would go out, and the two fxr tickets written as drafts, not filed.

## W1 — Size

### 1.1 — Chess takes fxr's density (P1)

- Remove `data-density="comfortable"` from `<html>` in `apps/chess/index.html`. Nothing else on the root changes.
- This moves every `/a` and `/b` screen to the 12 text at once, which is the point: one size for the whole app.
- Acceptance: `grep -c data-density apps/chess/index.html` is 0, and on `/a/analysis` the computed `font-size` of the Export button and of the Controls tab is the Kolbox style's own control text, the Export button's height 32px. DONE: measured 11px and 32 (11 is `--kol-ui-text` without the density; the 12 first written here was the density's value).

## W2 — The Board's Controls tab

### 2.1 — The tab body is the Chassis's sections (P2, P4)

- Waits on 12.1: if the board's panel moves into the canvas, these sections are built there and not in the right rail. What they hold does not change.

- What P4 misses is what a section is: `LabeledControlSection variant="editor"` draws the line across the rail at its top, then its label in sentence case at the title weight, then its rows inset 16 left and 8 right. The old parts draw none of it.

- In `Analysis.jsx` the Controls tab stops rendering `SetupPanel`, `GamePicker` and `PlaybackControls`, and the wrapper `div` with its own `px-4 py-3 gap-4` goes. The body becomes `LabeledControlSection variant="editor"` sections, as the Engine and Review tabs beside it already are.
- Section Game: the game picker as one `MenuDropdown` row over the opening's name, read from `useChessControls` (`filteredGames`, `selectedGame`, `setSelectedGameId`).
- Section Board: `LabeledControl horizontal` rows Piece set and Board theme, the same options the settings window lists (`PIECE_SETS`, `BOARDS` in `Frame.jsx`, exported and read here so the two lists are one).
- Section Material: `MaterialSummary` with its heading off (2.2).
- Section Moves: `NotationPanel` as it is, without the `rounded bg-oq-04 p-3` box around it.
- Acceptance: in `Analysis.jsx`, `SetupPanel`, `GamePicker` and `PlaybackControls` are not imported; the Controls tab renders 4 `.kol-section--rail`, each with its top line (a `::before` 1px high) and a label; on the page, `.kol-helper-12` inside the Controls tab counts 0.

### 2.2 — MaterialSummary can draw without its own heading

- `packages/chess/src/apparatus/MaterialSummary.jsx` takes `heading` (default true, today's look). False drops the `MATERIAL` line, and the lead figure (`+3`) beside it sits at the right end of the bar's row; the section's label names the part.
- kol-chess takes a minor version and a changelog line; `/b`, kol-chess the repo and kol-website keep today's look with no edit.
- Acceptance: with `heading={false}` the rendered part holds no element with the text `MATERIAL`; with no prop the markup is byte-identical to today's.

### 2.3 — What the tab drops, because the frame already holds it — RULED P17: as proposed

- Play, step, jump and the move count are in the dock's `Transport`; the tab's `PlaybackControls` is a second copy. Proposed: gone from the tab.
- Flip board and Setup position are in the dock; Copy PGN is Export and the File menu; Search games is the left rail's field. Proposed: the tab's icon row goes with `SetupPanel`.
- Clear board: see 2.5.
- Game info (players, result, time control, date, termination) sits behind a star button. Proposed: plain rows under the picker in section Game, no popover, no star.
- Acceptance once ruled: every action the old tab had is reachable in one named place, listed in `03-board.md`, and none in two.

### 2.4 — The Board's doc says what the rail holds

- `docs/documentation/09-apps/02-chess/03-board.md`: the Right rail row of Regions names the four sections, and Parts names `LabeledControlSection` and `LabeledControl` in place of the old parts.
- Acceptance: the doc's Regions table lists Game, Board, Material and Moves, and `SetupPanel` does not appear in it.

### 2.5 — Clear board is a setup step, and today it runs outside setup (P3) — RULED P17: only when setting a custom position

- The cause: `loadEmptyPosition` (`packages/chess/src/context/ChessControlsContext.jsx:352`) empties the board and drops the game, but does not enter setup mode, and nothing else is told. So the board is empty with no way to place a piece, Material counts all 32 pieces as captured (+39 each side, since captures are the start set minus what stands on the board), and the left rail and the picker still name the game that was dropped.
- Proposed: Clear board exists only in setup mode, as a button beside the piece palette. Out of setup mode it is not drawn.
- Proposed: in setup mode the Material section is not drawn, since a set-up position has no captures.
- Proposed: a position with no game shows no game's name. The words in its place are his to give.
- Acceptance once ruled: out of setup mode the page holds no Clear board control; after Clear board, `isEditMode` is true, the piece palette is drawn, no `+39` is on the page, and the left rail's title is not the dropped game's.

## W3 — The other screens (P5)

### 3.1 — Audit: every `/a` screen read for parts that are not the Chassis's

- Read `Home.jsx`, `Games.jsx` and `Play.jsx` with what each mounts (Bot, Insights, Statistics and Database have their own W below), against fxr's `Home.jsx` and `Editor.jsx` and `docs/documentation/04-compositions/29-chassis.md`. Read only, nothing changed.
- For each region of each screen (left rail, canvas, right rail, dock, top), record: the part drawn, whether it is a Chassis part, and if not, the part that should stand there. Also every control repeated between a rail and the dock or the menus, and every action that leaves the page in a state it cannot explain, as Clear board does.
- The findings are written into this plan as section Audit, one table per screen, and each real defect becomes a phase under W3 for his ruling. Nothing is built from the audit without it.
- Acceptance: the plan holds an Audit section with 3 tables, one per screen named above, every region a row, and every row marked Chassis or naming its replacement.

## W4 — The Bot page (P6, P8)

### 4.1 — No box holds the wheel: code blocks and plain containers alike (P6, P21)

- The cause: `apps/chess/src/index.css:11` sets `overscroll-behavior: none` on every element (`:where(*)`). Any box with its own overflow then keeps a wheel turn it cannot use and never hands it to the page: a code block (its body scrolls sideways), and equally a card or container with no code in it, which is what he saw (P21).
- This is read from the rule, not seen in a browser; 4.1 opens by listing, on Bot and Insights, every box under the pointer path that has an overflow of its own, so the list of what held the wheel is written before the fix.
- The rule moves to `html, body` only, as `apps/folio` has it and as fxr has it on its root.
- Acceptance: on `/a/bot` and `/a/insights`, with the pointer over each box in that list in turn (the first code block and the first plain container among them), one wheel turn of 300 moves the page's `scrollTop` by 300; `grep -c ':where(\*)' apps/chess/src/index.css` is 0.

### 4.2 — The Bot page is a reading page, on the docs frame (P6, P8)

- The cause of the look: `Bot.jsx` puts a text page in the editor's canvas (`EditorShell`) with a hand-set column, and `BotPage.jsx` sets its own type with `SectionText`, uppercase labels and `kol-mono-12` paragraphs. The DS already has the page fxr's docs are made of: `ReaderPage` (kol-shell), which draws the head, the 760 reading column and On this page.
- `Bot.jsx` renders `ReaderPage variant="docs"` in the frame's main, with `title`, `lede`, `toc` from `BOT_BLOCKS`, and the page's blocks as `children` (they hold live figures, so they stay JSX, not markdown). `EditorShell` and both rails leave this screen.
- `BotPage.jsx`: each block's heading becomes the docs style's h2, its paragraphs the docs style's body text; `SectionText`, the uppercase labels and `kol-mono-12` go. `CodeBlock`, `SpecList` and `Badge` stay.
- Acceptance: `Bot.jsx` imports `ReaderPage` and not `EditorShell`; the page's text column is 760 wide at 1440; On this page lists 9 entries; `.kol-mono-12` and `.kol-helper-12` inside the page count 0.

### 4.3 — What the Bot screen loses with its rails — RULED P17: as proposed

- The left rail's Sections list is On this page now. Proposed: gone.
- The right rail holds Era, Rating band and Engine strength, which are Play's settings shown beside a text page. Proposed: gone from Bot; they stay on Play.
- The rail top's New game and Export (opens the repo). Proposed: one link at the page's head, "Play the bot", and the repo link in the text.
- Acceptance once ruled: every control the Bot screen had is listed in `08-the-bot.md` with where it is now.

## W5 — Inter where the Chassis is (P7)

### 5.1 — Headings read Inter in the Kolbox style

- The cause: the heading classes and the markdown styles take `--kol-font-family-sans-set`, which is TG Rot (`packages/theme/kol-typography.css:134`, `kol-markdown.css`), while every control and label in the Kolbox style takes `--kol-font-family-sans`, Inter. So one screen shows two faces with no rule a reader can see.
- Under the Kolbox style, `--kol-font-family-sans-set` and its width siblings (condensed to expanded) hold Inter: a theme value, no component edit (ARCHITECTURE §8). TG Rot stays the value in the styles that are not Kolbox.
- Read (F6): the apps on the Kolbox style are chess and media (no style named), showcase (named) and fxr; their headings all change with this. layouts, folio, tools and metric are on classic and keep TG Rot. The Kolbox rule today also matches a root with no style set (`kol-base-tokens.css:141`), so the list says whether that is kept for this variable.
- kol-chess's own rules that name `--kol-font-family-sans-semicondensed` (`kol-components-chess.css`, six places) follow from the same variable; they are not edited.
- Acceptance: on `/a/bot` and on fxr's docs page, the computed `font-family` of the h1 and of every h2 starts with Inter; on a page whose root is not Kolbox it starts with TG Rot.

## W6 — The docs frame's own defects (P8)

### 6.1 — Read and measure, before anything is fixed

- The frame is kol-shell's `ReaderPage`, `DocsRail`, `DocsTopRail` and `DocsHome`, with `MarkdownBody` (kol-framework) and the `docs` set in `kol-markdown.css`; fxr's `src/docs/DocsPage.jsx` only hands them content. The law is `docs/documentation/04-compositions/27-docs-set.md`.
- Ground colour: record the computed ground of the top rail, the left rail, the page and the right rail in dark and light, beside fxr's editor's rail and canvas, so "color bg" is a table of values.
- Scrollbar: his picture shows the left rail's scrollbar with a light track in dark. Find which element scrolls and why it is not on the dark scheme or the theme's scrollbar rule.
- Text size: record the size and line height of the lede, body, rail rows, On this page and the cards, beside the `docs` set's written values and the 12 the Chassis uses for rows.
- Acceptance: this plan holds a Docs frame section with those three tables, each row naming the element, its value and the rule that sets it.

### Docs frame

Read from the code and the stylesheets on 2026-12-25, not from a browser. Kolbox style; ground as light / dark.

**Ground.**

| Element | Value before | Rule |
|---|---|---|
| Top rail | #ffffff / #212121 | `bg-surface-primary`, `DocsSite.jsx` |
| Left rail | #ffffff / #282828 | `.kol-rail--docked`, `kol-components-organisms.css` (`--kol-surface-secondary`) |
| Page | none of its own; fxr's #ffffff / #212121 shows through | fxr's `DocsPage.jsx`, `bg-surface-primary` |
| On this page rail | #ffffff / #282828 | as the left rail |
| On this page bar, under 1024 | #ffffff / #212121 | `ReaderPage.jsx`, `--kol-surface-primary` |
| fxr's editor: its rails | #ffffff / #282828 | `--kol-surface-secondary` |
| fxr's editor: its canvas | #f2f2f2 / #393939 | `--kol-ui-canvas`, `kol-color.css` |

**Scrollbar.**

| Element that scrolls | Its rule | Why it was white |
|---|---|---|
| Rails, `[data-rail-body]` | `overflow-y-auto`, `Rail.jsx` | the theme set no `color-scheme` and no scrollbar rule for it |
| The text, `[data-reader-text]` | `overflow-y-auto`, `ReaderPage.jsx` | the same |
| On this page bar's list | `overflow-y-auto`, `ReaderPage.jsx` | the same |

**Text size,** size / line. The Chassis's rows are `--kol-ui-text`, 11 / 16 (12 only at the comfortable density).

| Element | Value | Rule |
|---|---|---|
| Lede | 18 / 27 | `--kol-md-lede-size`, the `docs` set in `kol-markdown.css` |
| Body, list | 16 / 24 | `--kol-md-body-size` |
| Table cell | 14 / 20 | `--kol-md-td-size` |
| Code block | 14 / 20 | `--kol-md-pre-size` |
| Card title, card line | 18 / 27, 14 / 20 | `--kol-md-card-title-size`, `--kol-md-card-line-size` |
| Rail rows | 11 / 16 | `.kol-nav-row`, `--kol-ui-text` |
| On this page | 11 / 16 | `.kol-reader-page .shell-nav-item`, `--kol-ui-text` |
| Rail labels | 11 / 15 | `kol-ui-help` |

### 6.2 — The fixes — TALK

- Each defect 6.1 finds becomes a phase here, with the value it should hold. His ruling on ground colour and text size comes first, since both are a look and not a bug.
- The scrollbar is a bug and needs no ruling: its phase is written from 6.1's cause.
- Built 2026-12-25, for his review. **Ground:** the Chassis's two. The page and the On this page bar stand on `--kol-ui-canvas`; the top rail joins the other rails on `--kol-surface-secondary`. Cards, fields and code blocks on the page take the rails' ground, since their own tone is the canvas's in one mode or the other. It is `ReaderPage`'s `ground`, on for `docs`; `article` and Folio's paper stay as they were.
- **Text size:** no change. Rail rows and On this page already are the Chassis's control text, 11 / 16. The law's size table was out of date and is now the stylesheet's.
- **Bug fixed:** the top rail's name and the docs home's title named their face with `font-[var()]`, which Tailwind reads as a weight, so the face never applied.
- **Bug fixed:** under 1024 a press on a heading put it under the On this page bar.
- **Scrollbar:** 10.1.

## W7 — Insights (P9)

### 7.1 — Insights is a reading page of findings

- The cause is Bot's (4.2): `Insights.jsx` puts a page of text and small tables in the editor's canvas, and `InsightsPage.jsx` draws each finding as a `GridCard` in a `DashboardGrid`, a dashboard card around two lines of text and a Measure and Value table, with the kind (WEAKNESS, STRENGTH, NOTE) as an uppercase footer.
- `Insights.jsx` renders `ReaderPage variant="docs"`: the title, the opening paragraph as the `lede`, each finding a section (its icon and heading, its line, its table), then Opening autopsy, What I already do that works and Engine sample as sections. `toc` is the findings and those three.
- A finding's kind is a `Badge` beside its heading, in sentence case. The `GridCard`s and the footers go.
- Acceptance: `Insights.jsx` imports `ReaderPage` and not `EditorShell`; `InsightsPage.jsx` imports nothing from kol-dashboards' `DashboardGrid` or `GridCard`; On this page lists every finding plus 3; uppercase footers count 0.

### 7.2 — Where the filters go — RULED P17: as proposed

- Time class, Date range and Colour change what the findings say, so they cannot go as Bot's rail controls can. Proposed: one filter row under the lede, the same row Statistics gets in 8.2, and the right rail leaves.
- Acceptance once ruled: the three filters are on the page once, and changing one changes the findings count in the lede.

## W8 — Statistics (P10)

### 8.1 — The page is built from the parts metric uses

- The model is the website's page, `kol-website/apps/metric/src/dashboard/Dashboard.jsx` (with `TopStats`, `AppsCard`, `Recap` beside it), which is the page in picture 839; it is read in full before the first edit.
- The cause: `apps/chess/src/stats/StatsPage.jsx` is on the first card family (`DashboardGrid layout="4-col"`, `GridCard span`, `DashMetricCard`, `DashChartCard`, `DashStackedBarCard`), a fixed grid of cells where each card sizes itself, which is the uneven first row and the holes in his picture. The website's metric (copy: `apps/metric/src/MetricsDashboard.jsx`) is on the second: `TopStats`, `TrendChart`, `Card`, `RankedList`, `StatTiles`, `ProportionBar`, `CalendarHeatmap`, `Legend`.
- Head row: `TopStats` with Games played, Win rate, Peak rating and Best win as its tiles, the chosen tile driving the `TrendChart` under it (rating over time first).
- Results, By colour, Time classes and How games end: `Card` with `ProportionBar` and `Legend`. Activity: `Card` with `CalendarHeatmap`. Openings as White, Openings as Black and Most frequent opponents: `Card` with `RankedList`.
- `apps/chess/src/stats/aggregate.js` is not touched; only what draws its output changes.
- Acceptance: `StatsPage.jsx` imports none of `DashboardGrid`, `GridCard`, `DashMetricCard`, `DashChartCard`, `DashStackedBarCard`; the four head tiles share one top and one height; every card in a row shares its row's height; every section in `STAT_SECTIONS` still has an element with its id.

### 8.2 — The frame around it is metric's, not the editor's — RULED P17: as proposed

- Metric has no rails: a title, one row with Filter and the date range at its right, then the page. Chess wraps the same kind of page in the editor's two rails. Proposed (changed after P17): Statistics stays in the Chassis with its switcher and its left rail, which keeps the Sections list; only the right rail goes, and Time class, Date range, Colour and Rated only become metric's Filter and date range in the head row.
- Proposed: the title is "Statistics" in Inter (W5), not metric's condensed display face.
- Acceptance once ruled: `Stats.jsx` imports no `EditorRightRail`, the left rail lists the page's sections and a press scrolls to one, and the four filters are reachable from the head row.

### 8.3 — When the old card family has no user left

- After 8.1, check who still imports `DashMetricCard`, `DashChartCard`, `DashStackedBarCard`, `DashboardGrid` and `GridCard` across the estate (`usage-index.json` and the consumer roots). Write the list here; retiring them is his ruling and its own phase.
- Acceptance: the plan holds that list, one row per part with its importers.

Read 2026-12-25 by grep, after 8.1 and 7.1. This corrects F6: the family still has live users outside this repo.

| Part | Imported by |
|---|---|
| `DashMetricCard` | `apps/metric/src/MetricsDashboard.jsx` (not rendered), the showcase, `kol-website/apps/record/src/components/DashboardMetrics.jsx`, `kol-chess/src/stats/StatsPage.jsx` |
| `DashChartCard` | the four above and `kol-chess/src/insights/InsightsPage.jsx` |
| `DashStackedBarCard` | `apps/metric/src/MetricsDashboard.jsx` (not rendered), the showcase, `kol-chess/src/stats/StatsPage.jsx` |
| `DashboardGrid` | the showcase, `kol-chess/src/stats/StatsPage.jsx`, `kol-chess/src/insights/InsightsPage.jsx` |
| `GridCard` | the same three as `DashboardGrid` |

The first three also have Code Connect files in `figma/`.

## W9 — Database (P11, P12)

### 9.3 — The sample is too small to show anything

- Read: all 26 queries run with no error, and 9 return nothing, because the table holds 10 games of one day, all blitz. `eco` holds a chess.com link to the opening's page, not a code, and is drawn as a raw URL beside `url`.
- The sample grows to a few hundred games across years, time classes and openings; `eco` is drawn as the opening's name.
- Acceptance: every entry of Lessons, Find games, Openings and the four suggested queries returns at least 1 row; no column draws a raw URL as its text.

### 9.5 — Database is a database viewer, after vi-sql (P11, P12, P20)

- What was wrong was never an error (F2: all 26 queries run). It is the design: a catalog home with pills, where he asked for a viewer, and lessons that show one clipped line.
- Reference, for what it holds and where, not its look: vi-sql (pictures 871, 872). It stays inside the Chassis: the switcher, and the Chassis's left rail as the viewer's rail.
- Left rail, top to bottom: Schemas (each table, opening to its columns with their types), then Lessons, Find games, Openings, Saved queries and History as groups in the same rail. The four suggested queries are rows under Saved queries.
- Top of the canvas: a tab per open table or query, a plus for a new query, and at the right the engine's state and the last run's time.
- A query tab: the editor (line numbers, colours, and a column list with types that completes as he types), a status line (source, rows, time), then the result.
- The result grid: a row-number column, a type mark in each header, one cell lit as the cursor, arrow keys move it, Enter opens the row as a list of column and value.
- A lesson tab: the lesson's whole text, then its query in the editor ready to run and change, the result under it, and previous and next. This is what "teach you something" means here.
- The foot: one row of the keys that work where the cursor is (F1 Help, / Filter, Enter Peek row, the run key), and F1 opens a help window listing every key. Search is the Chassis's ⌘K, over tables, columns, lessons and saved queries.
- The cause of today's look: `DatabaseHome.jsx` is built on `CatalogHome` with its own `HomeRail`, and `main.jsx` lists `database` among `homes`, so the switcher is hidden and the screen has its own chrome. `database` leaves `homes`.
- Acceptance: `DatabaseHome.jsx` imports no `CatalogHome` and no `HomeRail` of its own; the rail lists `games` with all 12 of its columns and types; lesson 02 shows its whole body (no `truncate`) with its query and a result; the key row is on the page and F1 opens the help window; every one of the 26 entries returns at least one row.

### 9.6 — The viewer ships as a package, and chess takes it (P22)

- The viewer of 9.5 is built as a package of this repo, not inside `apps/chess`, so another repo can open its own data in it.
- The split follows ARCHITECTURE §10: the package owns the screen (rail, tabs, editor, grid, key row, help window) and knows no chess; the app owns its engine. The package is handed a `runQuery(sql)`, a schema (tables, columns, types), and optional groups of entries (chess gives Lessons, Find games, Openings, Suggested).
- DuckDB stays a dependency of `apps/chess` only (it is today, and of nothing else); the package never imports it, so a repo with another engine can use the viewer.
- Name, ruled P23 ("sure"): `@kolkrabbi/kol-database`, folder `packages/database`.
- Shape, after kol-terminal (P24): three layers. A core with no React (the query model, the schema, the key map, the tab list), usable alone as `@kolkrabbi/kol-database/core`. Views over it (the schema rail, the editor, the grid, the key row, the help list), each usable on its own. Frames that arrange the views.
- Frames: a full screen for a Chassis place (rail content and canvas as two parts, which is what chess uses), and a callable one mounted once and opened from anywhere, as kol-terminal has `TerminalRail` with `toggleTerminal()` and `runInTerminal()`: here `openDatabase()` and `runInDatabase(sql)` on a Rail.
- So the Chassis is one host of the viewer, not a condition of it: a page with no Chassis can mount the callable frame or the views alone.
- Before building, read kol-terminal's `tui.jsx` (`Tabs`, `KeyBar`, `TuiTable`, `Box`): the viewer needs a tab row, a key row and a grid, and it takes those parts or says in the plan why not. No second key row is drawn.
- It gets a showcase page: `apps/showcase` opens the viewer on a small table of its own, which is also the proof it runs with no chess file.
- A new package is the largest size of check: its catalog doc in `docs/documentation/`, the package README, the publish list, and the repo's full validate at the close.
- Acceptance: `apps/chess/src/database/` holds only chess's own content (`lessons.js`, the engine hookup) and one import of the viewer; the package's source has 0 matches for `chess` and for `duckdb`; a second caller in `apps/showcase` opens the viewer on a table of its own with no chess file imported.

## W10 — Scrollbars (P8, P10: "recurring issue")

### 10.1 — A scrolling region shows no scrollbar (ruled P20)

- The cause: each screen makes its own scrolling `div` with no rule for its bar, and the theme never sets `color-scheme` (0 uses in `packages/theme`), so the browser's light bar shows on a dark page. The theme hides bars by hand in seven separate places.
- One theme rule: a scrolling region of the Chassis (canvas, rails, reader text, windows) shows no bar and still scrolls by wheel, keys and touch.
- The few that keep a bar (a code block's sideways scroll, a text field) take `THIN_SCROLL` (`packages/component/src/molecules/Steps.jsx:4`), and `color-scheme` follows the mode so those are never white.
- The rule is written in `docs/documentation/` first; no doc holds one today.
- Acceptance: on every `/a` screen and fxr's docs, in light and dark, every element whose `scrollHeight` exceeds its `clientHeight` has a scrollbar width of 0 unless it is in the kept list, and each still moves on a wheel turn.

## W11 — Play (P13)

### 11.1 — New game is a window over the board, not a page

- The cause: `apps/chess/src/play/NewGameDialog.jsx` is built on `FullscreenOverlay`, which covers the whole app, with its own uppercase labels, a loose close mark over the title and a 12-row time list. The Chassis law (`29-chassis.md`, Windows) is that work over a live canvas is a window, never a page.
- New game becomes a modal window on the DS's window part (read `29-chassis.md` Windows and `WindowSignIn` for which part; no new one is built). The board stays visible behind it.
- Inside: Opponent and You play as `LabeledControl` rows in sentence case; Time control as a grid of tiles, three across, each the control over its class (1+0 over Bullet), with Unlimited as a tile, as lichess lays its pairing grid out (picture 858); Start game and Cancel in the window's foot.
- Acceptance: `NewGameDialog.jsx` imports no `FullscreenOverlay`; with the window open the board's element is still in the page and visible outside the window's box; the window is under 560 wide and under 640 high at 1440 by 900; uppercase label classes inside it count 0.

### 11.2 — The time is always shown, and beside the board

- The cause: a clock is drawn only when the control has a base time (`PlayPage.jsx:302`, `clock !== null`), so an unlimited game draws nothing at all, under a section still called Clock; and the clocks sit in the right rail, away from the board, where both references put them on the board's top and bottom edges with the player's name.
- His report is explained (P16): the first game was Unlimited because Home's choice was dropped (11.3), and a timed game does draw clocks (picture 863).
- The clock itself is poor: `ChessClock` is a 14 mono figure in a hairline box, grey on grey, and the running side is told apart by a slightly lighter border only. It becomes a large tabular figure, the running side on a filled ground, and under 20 seconds it takes the warning colour.
- Each player's bar (name, clock, captured pieces) sits over and under the board, the opponent on top. An unlimited game shows the unlimited mark where the clock stands, never nothing. The running side's clock is marked.
- The rail's Clock section goes; its status badges (Your move, In book) move to the player bars.
- Acceptance: in a 5+0 game two clocks are on the page reading 5:00 before the first move, each within 16 of the board's top or bottom edge, and after one move exactly one is marked running; in an Unlimited game two unlimited marks stand in the same places.

### 11.3 — Home's time choice is carried, and Start game starts

- The cause: Home sends `{ act: 'new', control }` (`Home.jsx:107`) and Play reads only `act` (`Play.jsx:74`), so the control is dropped and the New game window opens on the default, Unlimited (picture 862).
- Start game on Home starts the game at the chosen control against the last opponent and colour, with no window between. New game (the pill and Play's own button) is what opens the window, and it opens on the control last used.
- Acceptance: with 3+0 lit on Home, one press on Start game lands on Play with two clocks reading 3:00 and no window open; the same with 10+0 reads 10:00.

## W12 — The board screens: the Chassis around, the board and its panel in the middle (P14, P15)

### 12.1 — The layout of Board and Play — RULED P17: as proposed

- What he said: for sure the Chassis; for the board, something nearer chess.com and lichess, where the board's panel is in the main content beside the board, not only in the frame's rails; and his own design already does this (`ChessBoardWithSidebar` in `/b`, picture 856).
- Proposed, one layout for Board and Play: the Chassis keeps the switcher, the left rail (Board: the games; Play: the opponents) and the dock. The canvas holds one set, centred: the board with a player bar over and under it, and a panel beside it as tall as the board.
- Ruled P17: the `/b` panel is not carried as it is. It is redrawn: first a table of what lichess's and chess.com's panels hold and in what order (pictures 853 to 855, 859, 860) against what `/b` holds, then the panel is laid out from that table on the Chassis's sections.
- The panel has tabs at its top. Board: Moves, Engine, Review, Explore. Play: Moves, How it picks. The move list is always in the panel, with the opening's name over it as chess.com has it (picture 854).
- Proposed, the right rail: gone from Board and Play. Piece set and Board theme are already in the settings window; the opponent's settings (Era, Rating band, Against opponents rated, Time class, Sharpness, Engine strength) go into the New game window, where an opponent is chosen.
- Proposed, the part: the set is one kol-chess part (`ChessBoardWithSidebar` reworked, not a second one), so the chess repo and kol-website get the same board when they bump.
- Under 1024 the panel goes under the board; under 768 the Chassis's phone rules hold.
- Acceptance once ruled: on Board and Play at 1440 the panel's left edge is within 24 of the board's right edge and its height equals the board's; `EditorRightRail` is not imported by `Analysis.jsx` or `Play.jsx`; the set is one component imported by both.

- BUILT 2026-12-25, measured at 1440 by 900 on Board and Play: board 727 (0.81 of the canvas), panel 360 wide, 16 from the board, the same height. The move controls are the panel's foot, so no dock covers the board.
- Changed from the plan: the set is a new layout part, `ChessBoardSet`, with `ChessPlayerBar`; `ChessBoardWithSidebar` is untouched because `/b`, the chess repo and kol-website draw it. The account chip left these two screens with the right rail.
- Not built from 13.3: coordinates outside the board, piece animation, move classification on the board. Not built from 12.2: the list of games that reached the position.

### 12.2 — Explore: what was played from this position — RULED P17: as proposed

- chess.com's explorer (picture 855) lists, for the position on the board, each move played with its count and a white, draw, black bar. The app already has the figures for his own 27,200 games: Play's "What they play here" reads them from the opening book (`bookHere`: move, count, score).
- Proposed: an Explore tab in the board's panel. One row per move from the current position (move, games, score, and a `ProportionBar` of win, draw, loss), a press plays the move on the board, and under the rows the games that reached the position, each opening on the board.
- Acceptance once ruled: from the start position the tab lists at least 3 moves whose counts sum to no more than the games in the record, and a press on a row advances the board by one ply.

### 12.3 — Games and Database as a finder, by chess.com's database — RULED P17: as proposed

- chess.com's database (pictures 849 to 853) is a search by opening and by two players, a result with one win, draw, loss bar over it, rows of two lines (the players with ratings; result, moves, year; the first moves and the opening's name), and the final position shown when a row is pointed at.
- Proposed for Games (`Games.jsx`): fields for opening and opponent beside today's filters; one `ProportionBar` over the result; rows in that two-line shape; the final position in a small board on hover. A press opens the game on Board.
- Database (W9) stays the SQL place and takes the same row shape for a result that has games in it.
- Acceptance once ruled: a search for an opening's name returns only games whose opening holds it; the bar's three parts sum to 100; a row holds both players, the result, the move count, the year and the opening.

## W13 — The board's hand: dragging and marking (P16)

### 13.1 — A dragged piece follows the pointer

- The cause: `ChessBoard.jsx` captures the pointer and commits the move on release (lines 124 to 146), but nothing is drawn while dragging, so the piece stays on its square and it reads as if it cannot be picked up.
- While a piece is held it is drawn under the pointer at the board's piece size, its own square shows it faint, and the square under the pointer is marked. A release off the board or on an illegal square puts it back.
- kol-chess part, so a minor bump; `03-board.md` and the part's catalog doc take the change.
- Acceptance: during a drag from e2 an element holding the white pawn is within 4 of the pointer on every move event; released on e4 the pawn is on e4; released off the board it is on e2. Closes on a recording.

### 13.2 — Arrows and marked squares

- The cause: the board has no marking at all; there is no arrow code in kol-chess.
- On a trackpad the same gestures work with Control held and the primary button (P17): Control is the Mac's own secondary press, so one code path serves both and Command stays free for the browser. Acceptance adds: Control held, a primary drag e2 to e4 adds one arrow and moves no piece.
- A right-button drag from one square to another draws an arrow, a right press on one square marks it, the same gesture again removes it, and any left press on the board clears all marks. The marks are the board's own state, drawn in one SVG layer over the squares, in the accent colour.
- The same layer draws the engine's suggested move when the setting is on (13.3), so there is one arrow drawing, not two.
- Acceptance: a right drag e2 to e4 adds one arrow whose ends are within 4 of the two squares' centres; repeating it leaves none; a left press leaves none; the browser's own menu does not open on the board.

### 13.3 — What the settings window holds for chess — RULED P17: as proposed

- Today: Piece set, Board colours and Depth. chess.com's window (pictures 864 to 866) is the reference for what a player expects to set, read for its list only.
- Proposed, Board: Piece set, Board colours, Coordinates (inside, outside, off), Highlight last move, Show legal moves, Piece animation (off, fast, medium).
- Proposed, Analysis: Depth, Number of lines (1 to 5), Suggestion arrow, Show move classification on the board.
- Proposed, left out: sounds (the app has none, and it is its own job), threads and engine choice (one engine ships), piece notation, cloud.
- Every row is a `LabeledControl` in the settings window's own sections and writes through `setPref`; no setting gets a second home in a rail.
- Acceptance once ruled: each row changes the board within one frame without a reload and survives a reload; turning Show legal moves off leaves 0 target dots on a selected piece.

## W14 — The pieces (P18)

### 14.1 — The default set has no order of heights, no common foot, and one uneven outline

- Measured (F1), on a 96 square: bishop 86.4 high, queen 89.6, pawn 90.2, rook 91.0, knight 92.4, king 92.6. The pawn is as tall as the rook and taller than the bishop.
- Feet: pawn, rook and bishop stand on the square's edge; king and knight float 2.2 over it, the queen 3.3. The black bishop is 6% bigger than the white (boxes of 95 and 88).
- Outline: the same middle weight on all six (3.0), so the pieces match each other. The fault is inside a piece: the knight's back is 4.6 against 2.6 at its thin end, king and rook swell to 3.4, the bishop thins to 2.5.
- The board draws every piece at 75% of its square, so a pawn stands 70% of the square and a king 72%; chess.com's stand about 60% and 85%.
- Fix: all 12 on one 96 box and one foot line; heights in order (pawn lowest, then rook, knight, bishop, queen, king); the two bishops from one drawing; the outline redrawn as a real stroke of one weight.
- Sets 1 to 3: set-1 already has an order of heights and passes; set-3's two colours differ by about 10% and it is fixed or leaves the Piece set list.
- The drawing is his: the redrawn 12 go to `_local/screenshots/` on a board beside today's and they replace the files without waiting (P31); today's files go to `_local/retired/`, so the old set is one move away if he prefers it at the stop.
- Acceptance: all 12 files carry `viewBox="0 0 96 96"`; every piece's foot is on one line within 0.5; the heights are strictly in the order above with the pawn no more than 0.72 of the king; each white piece and its black twin are equal in height within 0.5; the outline's thickest point is no more than 1.15 times its thinnest on every piece.

- BUILT 2026-12-25. Measured on the 96 box: heights pawn 64, rook 72, knight 78, bishop 82, queen 86, king 92 (pawn 0.70 of the king), every foot 2.0 over the box's edge, each black twin equal to its white within 0.2.
- The white six carry one stroke of 6 (3 a side, mitred, sharp corners bevelled); measured weight 2.9 to 3.0 on pawn, knight, queen and king. Not met: the rook's thinnest inner line is 2.6 and the bishop's inner cross 2.2, both his details, left as drawn.
- The black six are his own drawings, sized and set on the foot line; they have no outline to even.
- Set 3: the taller colour is sized to its twin (the six `-1` files). Old files: `_local/retired/329-chess-default-pieces/` and `330-chess-set-3-large-twins/`. Picture: `_local/trash/_media/screenshots/002-chess-board-rail-run/875-pieces-old-above-new.png`.

## W15 — The board in its canvas: size and corners (P19)

### 15.1 — The board takes the canvas's height

- The cause: on Board and Play the board stands in a box padded 64 on three sides and 96 under (`p-16 pb-24`, `Play.jsx:164`, `Analysis.jsx:170`), kept clear of the floating dock. In his pictures at the same window the board is 1024 of 1316 high (78%) where chess.com's is 1114 (85%), with two player bars as well.
- Decided with 12.1, since the player bars and the panel share the space: the set (bars, board, panel) is as tall as the canvas less 24 over and under, the board takes what the two bars leave, and the dock stops costing the board height (it sits over the canvas's foot margin or beside the set, settled in 12.1).
- A piece's size on its square is checked in 14.1's table: the pawn's height over the square's, against 0.6 on chess.com.
- Acceptance: at 1440 by 900 on Board and Play the board's side is at least 0.8 of the canvas's height, and no part of the board is under the dock.

### 15.2 — The board's corners are rounded

- The cause: `ChessBoard.jsx` draws 64 square cells and nothing clips them, so the board is the one square-cornered surface on a screen of rounded ones.
- The board's frame clips to the theme's small radius (4, by token, not a number), in kol-chess, so every board everywhere gets it: Home's small board, the hover preview, the archive.
- The coordinates in the corner squares (8 at top left, H at bottom right) stay clear of the curve.
- Acceptance: the board's computed `border-radius` is 4px with `overflow` clipping on every `ChessBoard` in the app, and the corner coordinates' boxes sit at least 4 inside the board's edge.

## W16 — The rail keys belong to the Chassis (P25)

### 16.1 — `[` and `]` are the editor frame's own

- The cause: the keys belong to nobody. They are written by hand in Folio's Writer (`packages/folio/src/Writer.jsx:236`), in the older layout (`packages/shell/src/ShellLayout.jsx:344`) and in four fxr screens (FX, Type, Morfx, Deck), and `EditorShell` (`packages/component/src/utilities/EditorShell.jsx`) has no key and no hidden state: a caller hides a rail by not passing it. Chess binds nothing.
- The shared hook `useRailKeys` (`packages/component/src/hooks/useRailKeys.js`) knows only `\` and Shift+`\`. It gains `left` and `right` (`[` and `]`), with its own rules kept: ignored while typing, on key repeat and with a modifier held, matched on the physical key.
- `EditorShell` calls it and owns the two hidden states, remembered per app. A caller may still pass its own state and setters (fxr's menus tick Left rail and Right rail), and `railKeys={false}` turns the keys off.
- Ruled P29: `[` and `]` are the Chassis's rails and nothing else. On a screen with no right rail `]` does nothing; the board's panel takes no key from them.
- The Chassis's shortcuts list shows the two rows by itself, so no app writes them into its own list.
- BUILT, with one change: `ShellLayout` takes the hook and lost its copy. Folio's Writer keeps its own, because its keys also work with Option held while the caret is in the text, which the shared hook refuses by rule; the frame yields to a caller that answers the key itself (it waits one task and does nothing if the rail came or went), so nothing toggles twice and fxr keeps working before it drops its copies. The acceptance's count for `Writer.jsx` is therefore not 0.
- Was: fxr's four copies are fxr's to remove: a ticket to fxr once the package is published, not an edit from here.
- Law: `29-chassis.md` gets the rule (which key, what it hides, what happens with no rail); `04-workshop-system.md:181` already states it for the older layout and points there.
- Acceptance: on every `/a` screen of chess with a left rail, `[` removes the rail from the layout and `[` again restores it at its width, and the same for `]`; with the caret in a text field neither key hides anything; after a reload a hidden rail is still hidden; `grep -c "BracketLeft" packages/folio/src/Writer.jsx packages/shell/src/ShellLayout.jsx` is 0 in both.

## W17 — Found beside chess: the chart's hover label, the showcase's code, settings and their screen (P26 to P28)

### 17.1 — One tooltip: charts use the design system's, and the chart's own goes (P27, P30)

- Today there are two. `Tooltip` (`packages/component/src/utilities/Popover.jsx:291`) is the design system's: tied to an element, drawn over the page so nothing cuts it off, kept on screen. `DashTooltip` with `useChartTooltip` (`packages/dashboards/src/shared/`) is the charts' own: the same look (it borrows the `kol-tooltip` class) with its own placing, by hand-written pointer offsets.
- The cause of picture 873: the charts' own placing needs the chart's box to be the positioned one, and `Heatmap.jsx:26`, `LineChart.jsx:62` and `Histogram.jsx:42` do not make it so; the label is placed from the page.
- Ruled P30: `DashTooltip` and `useChartTooltip` go; every chart's mark carries `Tooltip` instead. Their users are five files: Heatmap (both charts in it), LineChart, Histogram, DonutChart, ScatterPlot. The two retired files go to `_local/retired/`, and they leave `packages/dashboards/src/index.js`, which is a breaking change for kol-dashboards.
- Read: `Tooltip` already has what a chart needs but one thing unproven. It has `asChild` (no wrapper, hangs on its one child), `delay` (a chart wants 0) and a `label` that takes more than text. Unproven: `asChild` on an SVG mark (LineChart, DonutChart, ScatterPlot draw in SVG). That is tried first; if it fails, `Tooltip` is extended to take it, and no second part is made.
- The label stands at the mark, not at the moving pointer: over a heat map cell it sits over that cell.
- Acceptance: `grep -rc "DashTooltip\|useChartTooltip" packages apps` is 0 outside `_local`; on the showcase page of each of the six charts, with the pointer on a mark, a `kol-tooltip` is within 12 of that mark's box, inside the window, and opens with no wait.

### 17.2 — The showcase shows the part's own code as well as its use (P28)

- The cause: a showcase page draws its example file, which is how to call the part (`import { Heatmap } …`), and nothing of what is inside it (`apps/showcase/src/ComponentPage.jsx:99`). The names he would use to point at a thing (`DashTooltip`, `useChartTooltip`) are in the part's source, which the page never shows.
- The code box gets two tabs: Usage (today's) and Source, the part's own file from its package, with the file's path over it and the parts it imports listed as links to their pages.
- Acceptance: the Heat map page's Source tab shows `packages/dashboards/src/charts/Heatmap.jsx` whole, the text `DashTooltip` is in it, and it links to nothing that has no page; every showcase page with an example has both tabs.

### 17.3 — A setting shows only on the screen it acts on (P26) — fxr's, noted here

- Read: in `kol-fxr/src/editor/shell/windows/WindowSettings.jsx` the row Modulation dots is in the hub's Defaults (line 98), which every screen shows, and again in the editor's (line 120). It acts in Labs only, so elsewhere it is a switch with no visible effect and no word saying where it belongs.
- The rule, for the Chassis law (`29-chassis.md`, Settings): the settings window lists what holds everywhere first, then one section named for the screen he is on with that screen's own rows; a row that acts on another screen is not listed.
- In this repo: `HubSettingsRail` takes a `sections` list from the app and has no notion of the current screen. It gains one, so an app marks a section with its screen and the window does the filtering and the naming. Chess's own rows (13.3) are marked this way from the start.
- fxr's rows are fxr's to mark: a ticket to fxr with this finding once the package is published.
- Acceptance: in chess, the Board section of settings shows on Board and Play and not on Statistics; `29-chassis.md` states the rule; the fxr ticket exists.

## Stopped before publishing — 2026-12-25

Nothing is published, no version is bumped, no ticket is filed.

- Built and seen in a browser at 1440 by 900, light and dark: W1 to W17. Pictures: `_local/trash/_media/screenshots/002-chess-board-rail-run/875` (pieces, old above new), `876` (drag and arrows, a recording), `887` (Database on the showcase), `888` to `911` (every screen, dark then light).
- Gates: `pnpm validate` fails 2 of 56. One is Figma's, which is not this plan's and waits on his word. The other, comments: `scripts/lib/consumer-roots.mjs:20`, not touched by this run. Chess tests: 103 pass. The new package's check passes.
- To publish, in this order: kol-theme (0.306.2), kol-component (0.465.0), kol-dashboards (0.28.1, breaking), kol-shell (0.181.0), kol-folio (0.19.0), kol-chess (0.20.0), kol-database (new, 0.1.0). Each changelog holds an Unreleased entry to be given its number.
- fxr tickets, drafted and not filed: `_local/retired/413-notes-and-plan-drafts/519-fxr-ticket-drafts/`.
- His chess dev server must be restarted once: it was running when the new package was linked and does not see it.
- Not built, each noted where it belongs above: coordinates outside the board, piece animation, move classification on the board, Explore's list of games, the phone layout. The rook's inner line (2.6) and the bishop's cross (2.2) are under the outline's 3.0. A donut slice's label stands at the slice's middle, up to 50 from the pointer. A chart's label no longer opens on a tap.

## PARKED

- **The phone.** Not in this run. His references are `~/Downloads/25desmobile/chess-mobile` (8 pictures, 2026-12-25): the board edge to edge, a player row with its clock over and under it, the moves as one strip on top, a bar of actions at the foot, Explorer as a list under the board, the time control as a full window. This plan only moves the panel under the board below 1024. Groundwork that exists: the Chassis law's Phone row (`29-chassis.md`), `PhoneNav` in kol-shell (from fxr's `app/PhoneNav.jsx`) and `EditorShell`'s stacking under 768; the law's table marks chess as partly there (no bottom bar).

## Facts — the read run of 2026-12-25 (no file changed but this one)

How it was read: code by reading; the pieces by drawing each SVG at 480 with `rsvg-convert` and measuring the picture; Database by running every query in the page at localhost:5219. No gate, no test, no build was run.

### F1 — The pieces (corrects 14.1)

- Default set, outline weight on a 96 square (thin end, middle, thick end): bishop 2.5, 2.9, 3.0; king 2.6, 3.0, 3.4; knight 2.6, 3.0, 4.6; pawn 2.9, 3.0, 3.0; queen 2.6, 3.0, 3.0; rook 3.0, 3.0, 3.4.
- So the middle weight is the same on all six (3.0). The unevenness is inside a piece: the knight's back is 1.8 times its thin end, the king and rook swell to 3.4, the bishop thins to 2.5.
- Heights on a 96 square: bishop 86.4, queen 89.6, pawn 90.2, rook 91.0, knight 92.4, king 92.6. The pawn is as tall as the rook and taller than the bishop: the set has no order of heights at all.
- Feet: pawn, rook and bishop stand on the square's edge (gap 0); king and knight float 2.2 over it, queen 3.3.
- The black bishop is 91.6 high and the white one 86.4: the two files have different boxes (95 and 88), so the black bishops are drawn 6% bigger than the white.
- The board draws every piece at 75% of its square (`ChessBoard.jsx:41`), so on the board a pawn is 70% of the square's height and a king 72%. chess.com's pawn is about 60% and its king about 85%.
- Other sets: set-1 has an order of heights (pawn 68, rook 67, knight 71, bishop 74, king 75, queen 75 to 77); set-2 runs 80 to 88; set-3's two colours differ by about 10% in size on every piece (king 93.4 against 85.2).

### F2 — Database (9.3)

- All 26 queries run with no error: lessons 01 to 08, the Find games list F1 to F8, the Openings list O1 to O6 and the four suggested ones.
- 10 of the 26 return no rows: F4, F5, F6, F7, F8, O2, O3, O4, O6. The table holds 10 games, all from 2017-02-20, all blitz 600.
- Opening every place (Games, History, Lessons, Find games, Openings) shows no error line and logs no console error.
- Eight cell presses and three header presses gave no error either (a header press sorts; a cell press changed nothing). P20: there never was an error report; the fault is the design (9.5).
- The `eco` column and the `url` column both hold a chess.com link (picture 840): `eco` is the opening's page, not a code.

### F3 — Home, Games, Play (3.1)

- Home and Games stand on the Chassis's Home (`CatalogFrame`, `ChessHomeRail`, `BrowserTopBar`), with `kol-ui-*` text and no uppercase label and no old part. Nothing to fix but Home's Start game (11.3).
- Play has 7 uppercase labels (lines 15, 23, 26, 48, 128, 131, 141) on stacked `LabeledControl`s; fxr's rows are `LabeledControl horizontal` in sentence case.
- Database is the one screen on `CatalogHome` with its own `HomeRail`, which is why it alone has its own chrome (9.5).

### F4 — The docs frame (6.1)

- Faces in `kol-markdown.css`: title and h1 in TG Rot SemiCondensed 48; h2 32, h3 24, h4 20 and the lede 24 in TG Rot; body and lists in Inter 16 on 24, weight 300; tables Inter 14; code mono 12 to 14.
- The page title and h1 are in a third face, TG Rot SemiCondensed. Ruled P20: Inter takes TG Rot's place in the docs frame and the chess app for now, so 5.1 covers `sans-set`, `sans-semicondensed` and their width siblings.
- fxr does not swap anything: it has no rule of its own for these faces, its editor is in Inter because the `kol-ui-*` text uses `sans`, and its docs are in TG Rot, which is the mix he pointed at there.
- Ground, from the code: the docs page paints everything `surface-primary` (`kol-fxr/src/docs/DocsPage.jsx:59`), rail and text alike, where the Chassis's editor has a canvas and rails of two tones. That is the colour difference; the fix in 6.2 is the docs frame taking the Chassis's two grounds.
- Scrolling: the text column is a plain `overflow-y-auto` div (`ReaderPage.jsx:84`) with no scrollbar rule.
- The sizes above are the stylesheet's own values, so a live page can only confirm them. No docs page runs in this repo's apps and fxr's server is not up, so that confirming look is the one thing left, and it belongs to the closing look.

### F5 — Scrollbars (10.1)

- The theme never sets `color-scheme` (0 uses in `packages/theme`), so the browser draws its light scrollbar on a dark page. That is the white bar in his pictures, on every screen.
- A thin scrollbar already exists as a class string, `THIN_SCROLL` (`packages/component/src/molecules/Steps.jsx:4`: 6 wide, clear track, round thumb in the line colour), used by `Steps` and `WindowFrame` only. No doc states a law for it.
- Ruled P20: no scrollbar at all in most cases. 10.1 becomes: a scrolling region in the Chassis (canvas, rails, reader text, windows) shows no scrollbar and still scrolls by wheel, keys and touch; the theme already does this in seven places by hand (`scrollbar-width: none`), so it becomes one rule. The few that keep one (a long code block's sideways scroll, a text field) use `THIN_SCROLL`, and `color-scheme` is set with the mode so those are never white.

### F6 — Who uses what

- Kolbox style: chess and media (no style named, so they fall to Kolbox) and showcase (named). layouts, folio, tools and metric are on the classic style. 5.1 touches those three apps and fxr.
- The old card family is imported by chess (`StatsPage.jsx`, `InsightsPage.jsx`) and by `apps/metric/src/MetricsDashboard.jsx`, which `apps/metric`'s `App.jsx` no longer renders.
- The page he showed (picture 839) is the website's: `kol-website/apps/metric/src/dashboard/Dashboard.jsx`, with `TopStats`, `AppsCard` and `Recap` beside it. That file is 8.1's model. This repo's `apps/metric` shows a demo page (`demo7/`) on the same kol-dashboards parts; it is not the model and nothing in it is for him to look at.
- Once chess moves, the old family has no live user (8.3).

### F7 — The board's panel: what the references hold (12.1)

- chess.com, a game (pictures 853, 854): player bar over and under the board with captured pieces; panel tabs Moves and Info; the opening's name over the moves; moves in two columns; four playback keys at the foot.
- chess.com, explorer (855): eval bar at the board's left; tabs Analysis, Games, Explore; engine on or off with depth and name; three lines; opening name; the current move with back and forward; the move table (move, eval, share, games, white, draw, black); playback keys; New, Save, Review.
- lichess, study (859): chapters at the left; at the right engine on or off with the eval, lines, then moves, playback under them; tools in tabs under the board.
- lichess, puzzle (860): info cards at the left, at the right the moves and one line saying whose turn it is.
- His `/b` panel (`ChessSidebar.jsx`): Setup position, the piece palette, the game picker with a settings button, a divider, Material, Notation, playback.
- Common to all three references and missing from `/b`: player bars on the board, the opening's name, the engine's lines in the same panel as the moves, tabs. In `/b` and in no reference: setup and the piece palette always in view, a game picker in the panel.
- So the panel, top to bottom: tabs; the opening's name; engine line with its switch (Board only); the moves, taking the height that is left; playback keys at the foot. Setup and the palette show only in setup mode; the game picker stays in the left rail.
