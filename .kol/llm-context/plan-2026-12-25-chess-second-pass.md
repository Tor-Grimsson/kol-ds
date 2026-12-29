# Plan — chess second pass: the board's room, the games preview, the database's edges

**Raised:** 2026-12-25, his review of the pictures from plan-2026-12-25-chess-board-rail. Points verbatim: at the foot, P1 to P26.
**Status:** every phase built, 2026-12-26; published with `plan-2026-12-26-chess-phone-third-pass.md`.
**Shape:** W › phase › list.
**Laws carried:** the Chassis law (`docs/documentation/04-compositions/29-chassis.md`): ⌘K is the Chassis search, `[` and `]` are the Chassis rails, Find is an icon in a rail's head and ⌘F. No new part where one exists. A theme is values only. Nothing is deleted, it goes to `_local/retired/`.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes; motion on a recording. Pictures are taken in dark only (P24); light keeps working and the gates still cover it. Nothing from this plan or the first run is published until he has looked at this pass.
**Pictures:** before this pass's first picture is taken, every picture loose in `_local/screenshots/` moves into a numbered folder there beside `001-before-888/` and `002-chess-board-rail-run/`. Only this pass's pictures stand loose in `_local/screenshots/`, so the new ones are the ones he sees.

## Order of work

W1, W2, W3, W4, W7, W8, W9.

## W1 — The Board screen

### 1.1 — The left rail holds no games (P1, P3) — ✅ built 2026-12-26

- Board's left rail loses the Games list and its search field, and is shut by default: the icon strip alone. Games are found on Games and Database.
- A game finder opens on `G` from Board: a window in the search format, type a name or opening, Enter loads the game.
- Acceptance: on a first visit to `/a/analysis` the left rail is shut and the count of game rows in it is 0; `G` opens a window with a field; picking a row changes the board's game and closes the window.

### 1.2 — A rail's search is an icon and ⌘F (P2) — ✅ built 2026-12-26

- Any rail section that lists things carries a search icon in its head, and ⌘F opens Find in that section's place, as the Chassis law's Find row says.
- No bare search field sits on top of a list in a rail.
- Acceptance: in `apps/chess/src/screens`, 0 `Input type="search"` inside a left rail; ⌘F on a screen whose rail lists things focuses a Find field.

### 1.3 — The set fills its canvas (P4) — ✅ built 2026-12-26

- The board takes the canvas height less the two bars and 16 of air; the panel takes the width that is left, from 360 (today's) up to `--kol-rail-w-app` (380).
- Checked at 1440 by 900 and at 2576 by 1562, the two sizes he sent.
- Acceptance: at both sizes either the board's height equals the canvas height less the two bars, their gaps and the canvas's own padding, or the set's width equals the canvas's inner width; the panel is 360 to 380 wide.

### 1.4 — The transport inside the panel is not a tool rail (P5) — ✅ built 2026-12-26

- The panel's foot is a row of plain buttons the panel's full width: first, back, play, forward, last. Flip and edit sit as icon buttons on a second row.
- The floating tool rail look stays for the bottom centre of a canvas only.
- Acceptance: `[data-set-panel]` holds 0 `ToolRail`; the five buttons' summed width is the panel's inner width less gaps; no element in the panel has a shadow.

### 1.5 — The clock ends the player bar (P6) — ✅ built 2026-12-26

- On Board and Play, each player bar ends in its clock, flush with the board's right edge. Captured pieces sit under the name.
- Acceptance: the clock's right edge equals the board's right edge on both bars, within 1px; a bar with no time control shows no clock box.

### 1.6 — The panel's tabs are tabs (P7, P16) — ✅ built 2026-12-26

- Moves, Engine, Review, Explore become one `TabsRow` with the line under the lit tab, the four cells sharing the panel's width.
- Acceptance: the tabs' summed width is the panel's width; the lit tab carries `TabsRow`'s own underline; every tab's word has the same side padding `TabsRow`'s underline look gives a tab elsewhere, and more than 0; 0 `variant="track"` in `Analysis.jsx` and `Play.jsx`.

### 1.7 — New game is a tab in the panel, laid out as a game picker (P15) — ✅ built 2026-12-26

- The settings-style window goes to `_local/retired/`. New game becomes the first tab of Play's panel: New game, Moves, How it picks.
- Top to bottom: the opponent and the colour as two full-width pickers, then the time controls under their class names (Bullet, Blitz, Rapid, Classical, three across, Unlimited last), then one Start game button the panel's full width.
- The opponent's tuning (Era, Rating band, Against opponents rated, Time class) folds under a More row, shut by default.
- Acceptance: 0 `ModalDialog` in `NewGameDialog`'s place; the tab holds 4 class headings and 12 tiles; Start game's width is the panel's inner width; with More shut, the four tuning rows are not in the page.

### 1.8 — A rail's rows start on their heading's line (P17, P10) — ✅ built 2026-12-26

- In every rail (Play's Opponents, Database, Statistics' Sections) a row's first glyph or letter sits on the same x as the section's heading. The lit row's fill runs out into the gutter, the text does not move in.
- Acceptance: on `/a/play`, `/a/database` and `/a/stats` the left edge of each row's first glyph equals its heading's left edge, within 1px.

## W2 — Games (P8, P20)

### 2.1 — The hover board is the shared popover, beside the row — ✅ built 2026-12-26

- The board on hover stops being a hand-placed box in `Games.jsx` and uses the shared `Popover`. `Popover.jsx` draws no arrow today, so the arrow in his reference is not in this phase.
- It stands to the side of the row and never covers the row's own text. Its width stays today's 280 until he says otherwise.
- Acceptance: 0 `fixed` box in `Games.jsx`; the board's box and the pointed row's text boxes do not intersect.

### 2.2 — Win is green, draw yellow, loss orange (P20) — ✅ built 2026-12-26

- The results bar and every result mark in chess take green for a win, yellow for a draw, orange for a loss. Red stays for errors.
- Acceptance: `GameFields.jsx` reads `--kol-palette-green`, `--kol-palette-yellow`, `--kol-palette-orange`; 0 `--kol-palette-red` in `apps/chess/src` (today: `GameFields.jsx` and `stats/StatsPage.jsx`, neither an error).

## W3 — The database wears the Chassis

The viewer was built in a command-line look. That look is for a terminal product; inside the Chassis it follows the Chassis and the Mac database apps (P18, P25). The product's home is `docs/documentation/10-products/01-database/`: `02-references.md` holds the references, `03-look.md` the rule this W builds to, `_assets/references/` the pictures. Postico is the nearest reference, to learn from and not to copy: it has its own faults.

### 3.0 — The terminal look is kept, not thrown (P25) — ✅ built 2026-12-26

- Runs first, before any other phase of W3 changes these files. Only the Chassis version is built in this plan; standalone and terminal come later. Today's mono build moves whole to `_local/retired/` with an INDEX row naming it the start of the terminal version. The doc's Versions table lists Chassis, standalone and terminal.
- Acceptance: the retired folder holds today's `packages/database/src` and its CSS; the doc's Versions table has three rows.

### 3.1 — ⌘K is the Chassis's, the query search is `Q` (P9) — ✅ built 2026-12-26

- ⌘K on Database opens the app search like every screen. The viewer's search window moves to `Q`, outside the editor, in the search format.
- Settings on Database show a Database section; the help window and key bar name `Q`.
- Acceptance: ⌘K on `/a/database` opens the same window as on `/a/games`; `Q` outside the editor opens the query search; `Q` inside the editor types a q.

### 3.2 — One chevron, in the gutter (P10) — ✅ built 2026-12-26

- `TreeRow` draws its chevron one way, one ink. In a rail the chevron hangs in the gutter so a branch's icon sits on the same line as a leaf's.
- Acceptance: on the Database rail the left edge of the folder icon, the table icon and the lesson's book icon is the same x, within 1px; every chevron has the same computed colour and opacity.

### 3.3 — Tabs in a small size (P11) — ✅ built 2026-12-26

- `TabsDocument` gains `size="sm"` at the height of a control (the Run button); the database uses it everywhere but a full-window host.
- Acceptance: in the showcase's database the tab's height equals the Run button's height; fxr's strip is still 40.

### 3.4 — The callable database is a window, on Blocks (P12) — ✅ built 2026-12-26

- `DatabaseRail` at 1120 goes; the callable form is `DatabaseWindow` on `ModalDialog`. The Rail law gets a max width, `--kol-rail-w-app` (380). Before the gate goes in, every rail wider than that is listed for him; the gate follows his word on them.
- The showcase's Database moves from the Rail page to Blocks, shown whole with the breakpoints.
- The pages that name `DatabaseRail` are rewritten for the window: `docs/documentation/04-compositions/32-database-system.md`, `docs/documentation/00-overview/01-package-topology.md`, `docs/documentation/10-products/01-database/01-overview.md`, `packages/database/README.md`.
- Acceptance: 0 `DatabaseRail` in `packages`, `apps` and `docs/documentation`; `/blocks/database` renders the viewer with no button press; 0 `Rail` wider than 380 in `packages` and `apps`; the Rail page lists no Database.

### 3.5 — The complete list (P13, P23) — ✅ built 2026-12-26

- The list opens by itself after a comma or a space following SELECT, FROM, WHERE, BY. It is the Chassis's menu surface: an edge, a shadow, whole rows, above the Run row.
- Acceptance: typing `SELECT a, ` opens the list with no key; the list has a 1px border; the last visible row's bottom is inside the list's box.

### 3.6 — Chassis type, Chassis rows, a field you can see (P18) — ✅ built 2026-12-26

- Mono stays in the query editor and nowhere else. The result grid, its heads, the lesson, the status line and the tabs read in the Chassis's face, with tabular figures in the grid.
- The grid's rows are striped and take the rail row's height (`--kol-rail-row-h`, 28), a value the design system already has, with the column's type small beside its name. The editor is a field with the field's ground and line, so it reads as an input.
- A lesson is a plain text block with its heading above it, not a boxed legend. The schema's types take one quiet ink, not a colour per type.
- Acceptance: on `/a/database` the only mono `font-family` is inside `.cm-content` and the complete list; a grid row's height reads `--kol-rail-row-h` and every second row has a ground; the editor's ground differs from the canvas by the same step as `Input`; the type labels share one computed colour.

### 3.7 — Help, search and every window are the Chassis's (P19) — ✅ built 2026-12-26

- `DatabaseHelp` and the viewer's search stop drawing their own windows. Both open in `ModalDialog` or `CommandOverlay`, with the Chassis's one scrim.
- The key bar at the foot leaves; the keys live in Help.
- Acceptance: with Help, the query search and the app search open in turn, the window's radius, ground and the scrim's colour are equal across the three; 0 window markup of its own in `packages/database/src`.

## W4 — What the last run left

### 4.1 — Chart labels follow the pointer and open on a tap — ✅ built 2026-12-26

- A chart's label stands at the pointer, not the mark's middle, and opens on a tap.
- Acceptance: on the donut the label's distance from the pointer is the same on every slice and equals the heat map's (18 measured); a tap on a bar opens its label.

### 4.2 — The rook's and bishop's inner lines — ✅ built 2026-12-26

- The rook's inner line and the bishop's cross are redrawn at the outline's weight.
- Acceptance: `_local/trash/514-chess-read-run/measure.py` reads 2.9 to 3.1 on every white line.

## W7 — The written pages are docs (P21)

### 7.1 — Bot and Insights sit in the docs frame, with the index rail — ✅ built 2026-12-26

- The Bot, Insights and any other written page are one group in the docs frame (kol-shell's `DocsSite` with `DocsRail`, around the `ReaderPage` they already use): the left rail lists the pages, the right rail is the index of the open page.
- The index stops being loose text on the canvas and becomes the Chassis's right rail, hidden and shown on `]`.
- Acceptance: on `/a/bot` and `/a/insights` a left rail lists both pages; the index is inside the right rail's element; `]` hides it and the text column stays 760.

## W8 — Statistics follows Metric (P22)

### 8.1 — One series colour, Metric's tiles — ✅ built 2026-12-26

- Statistics takes its head tiles, chart and cards from the parts `apps/metric` uses, with Metric's values, read from `apps/metric/src` before building: its line colour on its tint, the lit tile underlined in that colour, a delta beside the figure where one exists.
- The yellow line on a brown fill goes. A tile's dot takes Metric's palette order.
- Acceptance: the chart's stroke on `/a/stats` equals the stroke on Metric's first chart; the lit tile's underline equals that stroke; 0 chart fill whose hue differs from its stroke's.

### 8.2 — The Records card goes — ✅ built 2026-12-26

- The Records card, added unasked in the first run, comes off Statistics. Its code goes to `_local/retired/`.
- Acceptance: `/a/stats` has no card titled Records; the doc `06-statistics.md` does not name it.

## W9 — Products get a home in the docs (P26)

### 9.1 — Database — ✅ built 2026-12-26

- `docs/documentation/10-products/` holds a folder per product with its own `_assets/`. Database is `01-database/`: overview, references, look, and the twelve pictures.
- Acceptance, read and true: the chapters, links, headings and tags gates are clean on it.

### 9.2 — Chassis, Media, Metric, Chess, Terminal, Pulse — ✅ built 2026-12-26

- Each gets its folder in `10-products/` (the name stays) with what it is, its look and its references. Its pages in `09-apps` and `04-compositions` are linked from it; nothing moves.
- Acceptance: `10-products/INDEX.md` lists seven products under Here and none under To come.

## Rails wider than 380 (3.4), ruled 2026-12-26

His word: a rail opens at 380 at most, and anything that needs more room is a window. Built the same day: the terminal (`TerminalRail` side and wide) is a centred window, the table's record view (`CollectionTable`) is `ModalDialog`, the code rail token is `--kol-rail-w-app`, and `pnpm validate:rail-width` (gate 57) fails on a rail width token or a `<Rail width>` over 380. A rail the user drags wider stays. The files as they were: `_local/retired/364-terminal-edge-rail/`.

## Values I guessed, now put right

Written into this plan without a source, then replaced by a value the design system or the build already has: the grid row (28), the panel's width (520), the set's fill (0.9, 48), the tab's padding (12) and line (2px), the hover board's width (240) and its arrow, the donut label's distance (16), the Rail's max. Ruled 2026-12-26: `G` for the game finder; Postico a reference, not a model; the hover board has no arrow; New game's window is retired for the tab.

## His points

- P1 "Do we need the left rail to hold the games?"
- P2 "the search seems off? if we look at fxr you have a search icon and command F but you just put it on top of a bunch of games?"
- P3 "why do I need all the games there? ... the games should just be in the games and database tabs, and maybe you could recall game query game search on shortcut"
- P4 "can we please use the space better ... you didnt really do responsive scaling"
- P5 "is a toolbar? and we usually put them bottom center? why is it in the container? ... I love this as a toolbarrail, but as part of the container, no"
- P6 "this is where the clock goes"
- P7 "weird, not weird. I mean we just had a conversation about tabs right?"
- P8 "this is game preview? what component is it? is it new? ... dont we already have something that does this.. also its not correct shows below"
- P9 "command k keeps its global function like chassis sets ... it should have its own shortcut and settings? I would say q for query"
- P10 "alignment in the sidepart is wrong ... chevrons outside of the rail ... why are there 2 chevrons in the same tree with different looks/opacity?"
- P11 "tabs ... is it just one size? ... this just feels a bit big for a modal"
- P12 "why isnt it in Blocks ... not sure i see this as a rail ... Rail surely has max width?"
- P13 the autocomplete picture from vi-sql
- P14 the Blocks toolbar: moved to `plan-2026-12-26-blocks-toolbar.md`.
- P15 "not good, this is a setting window. you just forced time controls in it. when i sent you a reference and its also sometimes in the tab"
- P16 "this doesnt even allow the word to have padding"
- P17 "the alignment in the rail is off"
- P18 "schemas alignment is off color is off, tabs is off, this select input is off, its almost invisible? why is everything mono? and why are the rows so tight? I love the cli look, but for a cli product, this is in chassis? why are we breaking chassis norms?"
- P19 "what help is this and why is it inventing itself here instead of using chassis modals?? ... I also have seen 3 overlays ... why?"
- P20 "why use yellow for win? use green obviously draw can be yellow? and id go orange for losses. red is so 'error'?"
- P21 "why dont we have the right rail? bot and insight and anything else written would be grouped together in docs? right? so why skip the index rail?"
- P22 "statistics has clashing colors. do you not see the references?"
- P23 the two autocomplete pictures: "broken", "broken"
- P24 "I only reviewed the dark, and in general I dont need dark and light mode"
- P25 "we can of course make many versions, chassis, standalone, cli etc. but here I think we should follow mac principles, save and log these references using _assets folder in docs/ where we give this dashboard project a home ... mono is definitely a choice ... but chassis maybe not?"
- P26 "when I give you references and tell you to give something a home then I mean its own folder and its assets folder ... docs/documentation/npm-packages or /products ... same I would say about chassis, media, metric, chess, terminal, and this cli tool pulse"
