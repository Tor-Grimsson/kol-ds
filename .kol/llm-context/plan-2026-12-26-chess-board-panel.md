# Plan — chess third pass: the board's set follows his reference

**Raised:** 2026-12-26, his review of `_local/trash/_media/screenshots/916-board-dark.png`, the first picture of the second pass. Points verbatim: at the foot, P1 to P17.
**Status:** BUILT and closed 2026-12-26. Followed by `plan-2026-12-26-chess-fourth-pass.md`.
**Shape:** W › phase › list.
**Laws carried:** one component set, a theme is values only (ARCHITECTURE §8). The DS owns the UI (§10). A rail opens at 380 at most. Nothing is deleted, it goes to `_local/retired/`. Gates and wide checks last, on his yes (§11). The board's set is not the Chassis itself, so the Chassis's strict rules do not bind it (P6).
**How a phase closes:** on its measurable acceptance line. The browser look happens once, when the plan closes, in dark, as an overlay of each screen on his reference. Nothing is published until he has looked.
**Pictures:** his four are in `_local/trash/_media/523-chess-panel-references/` (`2.png` chess.com watch, `3.png` our tabs, `4.png` chess.com's tabs, `5.png` chess.com analysis, `6.png` his view of 918 beside 916). Phase 1.1 gives them their home.

## The causes

1. The reference was never kept. `docs/documentation/10-products/05-chess/02-references.md` says "Its pictures are not in the docs", so each pass was built from a sentence about the picture, not the picture.
2. The second pass's phases closed on lines that could be true while the screen was wrong: 1.6 said "one `TabsRow` with the line under the lit tab" and dropped the two tabs he named; 1.5 said "no time control, no clock".
3. `ChessBoardSet`'s grid is `"top ." "board panel" "bottom ."`: the panel is as tall as the board, so it lines up with neither player bar.
4. The Moves tab is four stacked sections (Game, Board, Material, Moves), so the move list gets three rows and the settings take the panel.

5. Board and Play each lay out the same set on their own: Play keeps its left rail open with a list of opponents, Board has it shut, so the canvas differs and the board, the panel and the margins come out at different sizes (board 756 and panel 380 on 916, board 727 and panel 360 on 918).

6. The second pass's 2.2 kept P20's three words (green, yellow, orange) and mapped them to the nearest `--kol-palette-*` values, which draw olive, amber and orange. No picture was read for it. The only chess.com results picture kept is `_local/trash/_media/screenshots/001-before-888/851-chesscom-database-results.png`.

7. `DatabaseScreen` draws the viewer in `EditorShell`'s canvas, so it sits on `--kol-ui-canvas`, the ground an editor's artboard lies on, while Games sits on the page ground. And `DatabaseEditor.jsx:59` adds `border border-ui-line` to `CodeCell` by hand, from a row I wrote into `10-products/01-database/03-look.md` ("Editor: a field: the field's ground and line") off Postico. No KOL field has a line.

8. The second pass's 3.2 lined the tree's icons up with the section heading by hanging the arrow into the rail's gutter (`TreeRow.jsx:64`, `in-[.kol-section--rail]:-left-2.5`). The gutter is narrower than the arrow plus a gap, so the arrow touches the icon.

9. The second pass's 8.1 read "one series colour" as blue for every tile's line: it added an `accent` to `StatTiles` and Statistics passes the same blue on all four (`apps/chess/src/stats/StatsPage.jsx:167` to `170`). So the picked tile has an orange dot, a blue line under it and a blue chart. In his Metric reference (`_local/trash/_media/screenshots/001-before-888/839-metric-reference.png`) the picked tile's dot, its line and its chart are one colour, the tile's own.

10. The second pass's W7 put Bot and Insights in a docs frame of its own (`apps/chess/src/screens/DocsFrame.jsx`): `EditorShell`'s canvas ground under the text, `DocsRail` with its own Filter field at the left, a separate right `Rail`, no breadcrumb. Four bands on three grounds. Folio's document page was not read; it is the same `ReaderPage`, called with `ground={false}` and `variant="article"`, and it already sits in the Chassis.

11. The second pass's 2.1 moved the hover board onto the shared popover and kept its size: about 280 wide over rows 48 high, so it covers six rows. In his reference (`_local/trash/_media/523-chess-panel-references/17.png`, chess.com at 2x) the board is 128 wide with 16 squares beside rows 70 high: under two rows tall, beside the row, never over the list.

## Ruled 2026-12-26

His word on the ten calls put to him: they stand as proposed.

1. The docs rail's Filter field is fixed in the part, for every screen that draws it (10.3).
2. Board's second row is Moves, Info, Openings; Explore stays a tier 1 cell (3.2).
3. Tier 1's icons come from the KOL icon set (3.1).
4. An archived game's clock shows the control's start time, and the time left per move where the record has it (2.2).
5. Play's opponents are a list in the New game cell (2.0).
6. Piece set and board theme are on the gear beside the board and stay in Settings (2.3).
7. Replaced by P16: a rail tree's arrow is at the row's right end, so its icons stand on the section heading's line (8.1).
8. The hover board is 128 wide with no arrow (11.1).
9. Pictures are taken in dark only.
10. The `/b` screens and `NewGameDialog.jsx` are not touched.
11. The folding row is one new component in kol-component, named `NavGroup`; the docs rail and the Schemas list both use it (8.1).

## Order of work

W0 first, by its own agent, published and closed. Then W1, W2, W3, W4, W5, W6, W7, W8, W9, W10, W11.

## W0 — The queued ticket, `CoreLacksAppAndUiType` (P17)

### 0.1 — `kol-theme/core` imports the app and UI type classes, published, ticket closed — ✅ built 2026-12-26

- A separate agent does it before any phase of this plan touches `packages/theme`. The entry: `lobby/inbox/CoreLacksAppAndUiType.md`.
- `packages/theme/kol-core.css` gains the two imports after `kol-type-roles.css`. A check (`pnpm validate:core-imports`) fails when a file `kol-theme.css` imports is in neither `kol-core.css` nor a named list of packs.
- What is published is kol-theme 0.306.2 as it stands on npm plus those two lines, as 0.306.3. The tree's kol-theme differs from npm in ten files of the two chess runs he has not passed; none of that goes out with the ticket.
- The version is returned to kol-monitor and the ticket is closed by the lobby's lifecycle (`~/.dotfiles/docs/operations/systems/lobby/02-lifecycle.md`).
- Acceptance: `npm view @kolkrabbi/kol-theme version` reads 0.306.3; the published `kol-core.css` holds both imports and the published tarball differs from 0.306.2 in `kol-core.css` and `package.json` alone; the check passes on the tree and fails with one import taken out; `lobby/inbox/` no longer holds the entry.

## W1 — The reference has a home and is measured

### 1.1 — His pictures in the chess product folder (P2, P7)

- The four reference pictures move to `docs/documentation/10-products/05-chess/_assets/references/`, named for what they show. `02-references.md` shows each one.
- `03-look.md` gets a section "What is where": the set read off `5.png` region by region (player bar, clock, gear, panel tier 1, tier 2, list, actions, transport, foot), each with the KOL part that draws it.
- Acceptance: the folder holds 4 pictures; `02-references.md` embeds 4; "What is where" has one row per region, 9 rows, each naming a part.

## W2 — The set's alignment (cause 3)

### 2.0 — Board and Play are one set at one size (P8)

- Play's left rail is shut and holds no opponents, as Board's is since the second pass. The opponent is picked in the New game cell, as a list of rows in place of the Opponent dropdown; ⌘F finds in that list.
- One screen part, `apps/chess/src/screens/BoardSet.jsx`, lays the set out for both: the same padding, bars, board and panel. `Analysis.jsx` and `Play.jsx` pass what goes in it and set no size of their own.
- Acceptance: at 1440 by 900, the board's x, y and side, the panel's x and width, and both bars' y are equal on `/a/analysis` and `/a/play`, within 1px; the count of opponent rows in Play's left rail is 0; 0 size or padding class on the set in `Analysis.jsx` and `Play.jsx`.

### 2.1 — The panel is as tall as the set (P2)

- `ChessBoardSet`'s grid becomes `"top panel" "board panel" "bottom panel"`. The panel's top is the top bar's top, its bottom the bottom bar's bottom.
- Board and Play both get it, since both draw the set.
- Acceptance: on `/a/analysis` and `/a/play`, panel top equals top bar top and panel bottom equals bottom bar bottom, within 1px.

### 2.2 — The clock is a box that ends the bar (P2)

- `ChessClock` is a box of one fixed width, right-aligned figures, its right edge on the board's right edge, on both bars. The side to move has the lit box, the other the quiet one.
- A game with a time control always shows both boxes, a viewed game from the archive included: the control's start time, and at each move the time left where the game's record carries clock times. Only an unlimited game has none.
- A status ("In book", "Your move") sits left of the box and never moves it.
- Acceptance: on `/a/analysis` with a blitz game, 2 clock boxes; both boxes' widths are equal; each right edge equals the board's right edge within 1px; with the status present the box's x does not change.

### 2.3 — The gear beside the board holds the board's settings (P5)

- A gear button stands right of the top clock, in the gap before the panel, as in `5.png`. It opens a `Menu` with Piece set and Board theme.
- The two dropdowns leave the panel. Both settings stay in Settings as well.
- Acceptance: 0 `MenuDropdown` for piece set or board theme in `Analysis.jsx`'s panel; the gear's menu lists both and changing one changes the board.

## W3 — The panel's tabs (cause 2)

### 3.1 — Tier 1: icon over word, filled cells (P3, P4)

- Moves, Engine, Review, Explore (Board) and New game, Moves, How it picks (Play) become cells: icon over word, each cell filled, the lit cell on the panel's own ground with no line. The cells share the panel's width.
- Icons from the KOL icon set, by name, none drawn: a list for Moves, a chip for Engine, a star for Review, a compass for Explore; a plus for New game, the same list for Moves, an info mark for How it picks. A name the set lacks is taken from the nearest in the set and listed in the phase's log.
- Built on the look he named: the dashboard's picked tile (`StatTiles`) and fxr's document strip (`TabsDocument`). `TabsRow` gains `variant="cell"` carrying that drawing, with the icon over the word; no new component.
- Acceptance: on both screens tier 1's cells each hold 1 icon above 1 word; the lit cell's ground equals the panel's ground; the others' ground differs from it; the lit cell has no underline; summed cell width equals the panel's width.

### 3.2 — Tier 2: the underline row under it (P3)

- Under tier 1 on Board's Moves cell: `TabsRow fill` underline with Moves, Info, Openings. This is the row 916 drew as the only row.
- Info holds the game's facts (players, result, time control, date, termination) and the game picker. Openings holds the opening strip. Explore stays a tier 1 cell.
- Acceptance: with Moves lit, tier 2 has 3 tabs sharing the width with a line under the lit one; the Game section's facts count 0 on the Moves tab and 5 on Info.

## W4 — The Moves tab is the move list (cause 4)

### 4.1 — What the tab holds, top to bottom (P5)

- Read off `5.png`: a one-line engine row, the position's name, the move list taking all the height left, then the foot.
- The list is zebra rows at the rail's row height: number, white's move, black's move.
- Material leaves the tab; taken pieces are already under each name in the bars.
- Acceptance: at 1440 by 900 the list shows 12 or more move rows without scrolling (916 shows 3); 0 `MaterialSummary` in the panel; every second row has a ground.

### 4.2 — The foot (P5)

- Fixed at the panel's foot: the five transport buttons in one row, then one row of small actions with flip and setup at the right end and the move count gone from it.
- Acceptance: the transport's 5 buttons share the panel's inner width; the foot is 2 rows; the foot's bottom equals the panel's bottom less its padding.

## W5 — Dropdowns are primary (P4)

### 5.1 — No outline dropdown in the chess app

- Every `MenuDropdown` in `apps/chess/src` takes `variant="primary"`: the game picker on Info and Play's You play (Opponent is a list since 2.0).
- Acceptance: 0 `MenuDropdown` in `apps/chess/src` without `variant="primary"`; on the page 0 dropdown trigger with a border and no fill.

## W6 — The result colours come from his picture (cause 6)

### 6.1 — Win, draw, loss, read off `18.png` (P9, P15)

- `18.png` (his close-up of `17.png`) shows them: one thick bar, win white, draw mid grey, loss dark, each part holding its percent and word ("77% Win", "12% Draw", "11% Loss"). 851 in `001-before-888/` shows the same bar. This replaces the green, yellow and orange of the second pass.
- The picture goes in the chess product's `_assets/references/`, its three colours are sampled, and they become three chess tokens (`--chess-result-win`, `-draw`, `-loss`) in `kol-components-chess.css`. `GameFields.jsx` and Statistics read those, never `--kol-palette-*`.
- Sampled 2026-12-26 from `chesscom-result-bars.png`, the most frequent pixel in each part: win `#f4f4f4`, draw `#5d5c5a`, loss `#3c3b39`; the text on them `#302e2b`, `#ffffff`, `#f8f8f8`; the line over the bar, label `#c3c2c2`, count `#ffffff`.
- The bar takes the reference's form as well as its colours, on Games and on Statistics: as tall as a control, the percent and word inside each part (win at the left in dark ink, draw centred, loss at the right), and over it a line with the label quiet and the count bright ("Total Games 377"). The line of text under today's thin bar goes.
- Statistics' By colour card draws the same bar twice, As White and As Black, as the reference stacks them.
- Acceptance: the three tokens' values equal the sampled colours exactly; 0 `--kol-palette-` in `apps/chess/src` for a result; the bar on `/a/games` and the Results card on `/a/stats` compute the same three colours; each part of a bar holds its own percent and word; the bar's height equals a control's height.

## W7 — The database sits on the page and its editor is a KOL field (cause 7)

### 7.1 — The page ground (P10)

- The viewer's area takes the ground Games has, in the app and in `DatabaseWindow`. The canvas ground stays for screens that hold an artboard (Board, Play).
- Acceptance: on `/a/database` the computed ground behind the grid equals the computed ground behind the list on `/a/games`; 0 `--kol-ui-canvas` in `packages/database/src` and `kol-components-database.css`.

### 7.2 — The query editor is drawn as `Input` is (P10)

- The hand-added border leaves `DatabaseEditor.jsx`. The editor takes the field's fill and radius from the same tokens `Input` reads, no line.
- The look doc's Editor row is rewritten to say so, and its Postico source is struck for that row.
- Acceptance: the editor's computed border width is 0; its ground and radius equal those of the Filter field beside it; 0 `border` class on `CodeCell` in `packages/database/src`.

## W8 — A rail tree opens from the row's right end (cause 8)

References: `_local/trash/_media/523-chess-panel-references/19.png` (shadcn's file tree: about 8 between arrow and icon, ours 0) and `20.png` (shadcn's sidebar: icon and name at the left, the arrow at the right end, children indented under a guide line).

### 8.1 — `NavGroup`, a new component: the arrow at the row's right end (P11, P16)

- Not a variant of `TreeRow`: it is `NavRow`'s job, which `DocsRail` already does by hand (`packages/shell/src/DocsRail.jsx:71` to `79`: a `NavRow` with the arrow as `trailing`, its children in a list under it). That row and its folding children are lifted into one part in kol-component, `NavGroup`, with the 1px guide line; `DocsRail` and `DatabaseSchema.jsx` both call it. No new prop on `TreeRow`, no second look.
- The rule goes in `docs/documentation/03-components/02-placement.md` and both parts' pages: `NavGroup` for a rail's groups that fold, at most two levels; `TreeRow` for a tree of any depth, where the arrow before the icon shows the level.
- The hang into the gutter (`TreeRow.jsx:64`, `-left-2.5`) goes to `_local/retired/`.
- The icon stands on the section heading's line, branch and leaf alike. A branch's children are indented one step under a 1px guide line, as in `20.png`.
- A leaf's trailing word (a column's type) stays at the right end, where a branch has its arrow.
- A tree that nests many levels with the arrow before the icon (fxr's layers) keeps `TreeRow` as it is, with 8 between arrow and icon, the value read off `19.png`.
- Acceptance: on `/a/database` each branch row's arrow's right edge is within the row's right padding and its icon's left edge equals the "Schemas" heading's left edge, within 1px; branch and leaf icons share one x; a branch's children start one step in with a 1px line at their left; 0 `-left-2.5` in `TreeRow.jsx`; in `TreeRow` the space between arrow and icon is 8; `DocsRail.jsx` and `DatabaseSchema.jsx` each import `NavGroup` and neither builds a folding row of its own; the placement doc has the rule's row.

## W9 — A picked tile, its line and its chart are one colour (cause 9)

### 9.1 — Statistics' tiles as Metric draws them (P12)

- The `accent` added to `StatTiles` in the second pass comes out, with its doc line; the line under a picked tile is the tile's own dot colour, as before that pass.
- The chart under the tiles takes the picked tile's colour for its line and its tint, as `apps/metric/src/demo7/TopStats.jsx` does. Read that file first and call the parts the way it does.
- Acceptance: for each of the four tiles when picked, the dot's colour, the underline's colour and the chart line's stroke are equal; 0 `accent` in `StatTiles.jsx` and `StatsPage.jsx`.

## W10 — The written pages are drawn as Folio draws a document (cause 10)

Reference: his picture of `record.kolkrabbi.io` (`_local/trash/_media/523-chess-panel-references/15.png`) and `packages/folio/src/FolioDocument.jsx:341`. `13.png` (the showcase) is the look he would aim at otherwise; Folio is the one built here.

### 10.1 — One ground, Folio's regions (P13)

- `DocsFrame.jsx` is rebuilt on the parts `FolioDocument` calls: `ReaderPage ground={false} variant="article"`, so the text stands on the page ground, the same as the rails, with a hairline between regions and no band of its own colour.
- Left rail, as Folio's: a back row to Chess's home, the written pages (The bot, Insights) as rows, then "In this article" with the page's headings numbered 01, 02. `DocsRail` and its Filter field go from these pages.
- Top bar: `Breadcrumb` reading Chess / Docs / the page, with the page's one action at the right (Play the bot).
- Right: `ReaderPage`'s own `aside` holding the brief (the page's lede and its figures), not a second `Rail`.
- Acceptance: on `/a/bot` and `/a/insights` the computed ground behind the text, the left rail and the aside is one value; 0 `DocsRail`, 0 `Rail` and 0 Filter field in `DocsFrame.jsx`; 1 breadcrumb with 3 steps; the left rail's heading rows equal the page's h2 count.

### 10.2 — The article's own text (P13)

- The page body takes `ReaderPage`'s article text style, as Folio's document does: its headline, lede, byline line and body. The tags row and the facts table keep their parts.
- Acceptance: the h1's and the body paragraph's computed font size, line height and family on `/a/bot` equal those on a Folio document in `apps/folio`.

## W11 — The hover board is small and beside its row (cause 11)

### 11.1 — Size and place from the reference (P14)

- The board on hover is 128 wide, 16 a square, as in `17.png`. It stands beside the row at the row's right end, centred on the row's height, and does not cover the list's text. No arrow (ruled 2026-12-26).
- In a window too narrow for that it stands under the row at the same 128.
- Acceptance: the hover board's computed width is 128 at 1440 and at 1024; at 1440 its vertical centre equals the hovered row's within 1px; its height is under 3 rows of the list.

### 10.3 — The docs rail's Filter field conforms, in the part (P13)

- `DocsRail` (kol-shell) loses its bare Filter field. Finding in it is the rail's search icon in its head and ⌘F, as the Chassis law's Find row says and as the second pass's 1.2 did for the chess rails.
- It is fixed in the part, so every screen that draws `DocsRail` gets it; the part's doc page and its showcase example change in the same phase.
- Acceptance: 0 search or filter `Input` at the top of `DocsRail.jsx`; its head holds 1 search icon; ⌘F on a page with `DocsRail` focuses a Find field in the rail.

## When the plan closes

- One look in dark: `/a/analysis` and `/a/play` laid over each other, then each over `5.png` at the same board size, the differences listed against P1 to P8 before he is shown anything.
- Pictures in dark only. The `/b` screens and `apps/chess/src/play/NewGameDialog.jsx` are not touched.

## Closing look, 2026-12-26

Dark, 1440 by 900, on his running server. Pictures `_local/trash/_media/screenshots/927` to `938`; `937` is Board over Play, `938` is Board over `chesscom-analysis.png` scaled to the same board.

- Board and Play: board 161,72 at 756; panel 949 to 1329, 24 to 876; bars at 24 and 836; clock 781 to 917. Equal on both, 0px apart.
- Against chess.com (P2, P5): bars, clock box, gear, panel's left edge, cells, underline row, engine row, move rows and transport land on the reference's.
- Left different on purpose: the panel is 380 wide (the rail's max) where theirs reaches 28 further right.
- Not built: the two icons at the end of the position's name row, the time spent per move at the end of each move row, and the review count with its button above the transport (Review is a cell here).
- P9, P15: draw part shows its percent without its word, as his picture does; a 3 to 5% draw is drawn 26 wide so the number fits.
- P11, P16: a branch inside a branch stands one step in, so its icon is not on the heading's line.
- P13: the headline is Inter, where Folio's own page sets a condensed face.
- P14: the hover board covers the cog of the row it stands beside.
- Doc pictures now out of date: `board.png`, `play.png`, `games.png`, `statistics.png`, `database.png`, `bot.png`, `insights.png`, and the chess clock and notation family pictures.
- No gate, build or light-mode look was run.

## His points, verbatim

- P1 (on 916) "this is so disapointing."
- P2 (on the chess.com watch page) "how many times have i sent this reference? look at the clock, look at the alignment... whats so hard to understand? do I need to make red alignment guides?"
- P3 (on our tab row) "and what the fuck is this. i asked for tabs, I specifically mentioned the tabs we had in dashboard, and the tabs tauri app uses in fxr.. but you just ignored that?"
- P4 (on chess.com's tabs) "you see this right? whats the fucking issue? why cant you just try to do what im asking? and why are you using outline dropdowns when you know that we use primary!!!"
- P5 (on chess.com analysis) "jsut look. look at what is where."
- P6 "and because this is not directly chassis, youdont have to follow chassis strict rules."
- P7 "this is literally the first thing i viewed, do i really have to review all of them?? are they all gonna have the same issues?"
- P8 (on 918 beside 916) "same view but all of a sudden ur using the rail.. sigh... and here new sizes.. what is the logic?? do you use your fucking head? or do you just oppose consistency?"
- P9 (on 921) "I literally told you about the colors.. I sent you chess.com colors on the win loss.. a fuckign screenshot!! did you just decide against it???"
- P10 (on 922) "why does database have this background? and why this code input with the border, what is that? thats not DS standard?"
- P11 (on the Schemas tree) "i dont liek this... you smooshed icon and chevron..."
- P12 (on 923, the picked tile) "this again I already literally explained this before whats with the fucking colors. do you not see the fucking issue?!?!! what the literal fuck is wwrong when i have to repeat every goddamn thign million times ????"
- P13 (on 924, the Bot page) "this is not good, can we rather maybe take aim from ui showcase? i guess my main issue is with the color bg and 4 vertical sections. this filter input that doesnt conform and no breadcrumb? this needs a solution. either we properly put this on docs viewer. or we do something like folio. why didnt we think of folio? its already chassis compliant.. lets see how that would work?"
- P14 (on the Games hover board, beside chess.com's) "I mean you kept the size so big! did you not even look at the reference??? look at the size 'relative size to the ui'"
- P15 (the close-up of chess.com's Win, Draw, Loss bars) "do you see this"
- P16 (shadcn's file tree, then its sidebar) "look at the distance between icon and chevron here. is it greater or smaller then ours. then this might be a better way to expand collapse the files?"
- P17 "wait add to the plan to do the ticket first, it can be a seperate agent work and publish and close the ticket"
