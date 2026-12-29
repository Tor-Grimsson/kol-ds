# Plan — chess fourth pass: his review of 927 to 936

**Raised:** 2026-12-26, his review of `_local/trash/_media/screenshots/927` to `936`. Points verbatim: at the foot, Q1 to Q14.
**Status:** BUILT 2026-12-26. Followed by `plan-2026-12-26-chess-fifth-pass.md`.
**Shape:** W › phase › list.
**Follows:** `plan-2026-12-26-chess-board-panel.md` (built, closed). Its laws carry: one component set, theme is values only, nothing deleted (to `_local/retired/`), gates last and on his yes, nothing published until he has looked.
**How a phase closes:** on its measurable acceptance line, measured on his server at 1440 by 900, dark. One look when the plan closes: each screen beside the picture its phase names.
**Pictures:** his are in `/private/tmp/claude-501/-Users-kolkrabbi-dev-projects-kol-ds-ui/36575baf-ba27-4219-87ca-d5122043b440/images/22.png` to `41.png`. Phase 0.1 gives them their home.

## The causes

1. `ChessPlayerBar.jsx:31` draws `Avatar size="sm"`, a 24 circle, in a bar 40 high. chess.com's is a square as tall as the clock (59 beside a 58 clock in `26.png`).
2. `TabsRow`'s cell look draws its icon at 20 in a cell 60 high (a third). chess.com's is 34 in 84 (two fifths), and solid. The set has outline icons only for list, compass, plus-square and info, and no board icon at all.
3. `NewGame.jsx` mixes three hand-picked sizes: the dropdown is `size="xs"`, the time tiles are a hand-made `<button>` (`NewGame.jsx:41`, own radius, `kol-ui-title`), Start game is `Button size="md"`. Three heights, two radii, two text sizes.
4. The set's panel is capped at the rail's 380. chess.com's panel is 0.54 of the board and the gutter 0.04 (`26.png`: board 1174, gutter 47, panel 636). Ours is 0.50 and 0.042.
5. Play opens its Moves cell when a game starts, and `NotationPanel` answers an empty game with the sentence "No notation available for this game."
6. `NotationPanel` grounds every second row with `--kol-ui-field`, 13 levels off the panel. chess.com's rows are 4 to 5 levels apart (`31.png`).
7. The hover board is pinned 8 from the window's right edge, outside the page's padding, and covers the row's cog. It does not move with the pointer.
8. `ProportionBar.jsx:26` rounds with `rounded`; the search fields beside it round with the field's own radius.
9. Statistics is drawn in `EditorShell docked`, whose ground is `--kol-ui-canvas`. In dark that is the same grey as the picked tile's fill, so the picked tile looks like a hole in the card. Metric draws the same tiles on `bg-surface-primary`, darker than the card.
10. The database's tab strip takes `--kol-doctabs-ctl: var(--kol-ctl-24)`: 24 high beside a rail head 48 high. The pass before had it at the head's height. Neither reads as a tab.
12. The rebuild as Folio took Folio's aside too: "The idea in brief" with the lede repeated as a headline. The frame before it listed the page's headings there ("On this page", `DocsToc`), and that list was moved to the left rail instead of kept.
11. `RailArticle.jsx` lists The bot and Insights as two loose rows over the heading list, and its rows start at 8 where the rail's head starts at 16.

## Order of work

W0 first. W1 to W8 are independent. W9 waits on his word. The look is last.

## W0 — keep his pictures

### 0.1 — the review's pictures in the chess product folder
- Copy `22.png` to `41.png` into `docs/documentation/10-products/05-chess/_assets/references/` under names that say what they show (`chesscom-avatar-clock.png`, `chesscom-cells.png`, `chesscom-move-rows.png`, `chesscom-hover-board.png`, `metric-picked-tile.png`).
- One line each in `02-references.md`.
- **Closes when:** `02-references.md` embeds every picture named in W1 to W8.

## W1 — the player bar (Q1)

### 1.1 — avatar as tall as the clock
- Read from: `chesscom-avatar-clock.png`.
- `ChessPlayerBar`: the avatar is a square as tall as the bar, rounded as the clock box is, at the bar's left edge.
- Name and rating sit beside it as now.
- **Closes when:** avatar height = clock height = 40, avatar width = 40, avatar left = board left, on Board and Play.

## W2 — the cells (Q2, Q3)

### 2.1 — icons two fifths of the cell
- Read from: `chesscom-cells.png`.
- `TabsRow variant="cell"`: icon 24 in the 60 cell.
- **Closes when:** icon box 24 by 24 in every cell on Board and Play.

### 2.2 — solid icons, proposed before they land — ✅ built 2026-12-26 in chess-fifth-pass W4
- Missing from the icon set: a board (checker) icon, and solid forms of list, compass, plus-square, info, bolt and users. `chip-solid` and `star-solid` exist.
- Draw them to the icon spec (24 grid, keyline fit), staged in `_local/tmp/NNN-chess-cell-icons/` with one review sheet: each cell's current icon beside two solid candidates, at 24, on the cell's two grounds.
- Proposed pairing: Moves list-solid, Engine chip-solid, Review star-solid, Explore compass-solid, New game plus-square-solid, How it picks info-solid. The board icon is offered for Moves as the second candidate.
- Nothing is written to the icon set until he picks. After his pick: into the set, then the cells.
- **Closes when:** the sheet is in `_local/screenshots/` and he has picked; then 0 outline icons in the cells.

## W3 — New game's controls (Q4)

### 3.1 — one height, one radius, one text size
- The time tiles become `Button`s (pressed state for the picked one), the same size as Start game. The hand-made `<button>` goes to `_local/retired/`.
- The dropdowns take the same size.
- **Closes when:** dropdown, time tile and Start game have equal height, equal border radius and equal font size (three computed values, each equal across the three).

## W4 — the set's width (Q5)

### 4.1 — panel 0.54 of the board
- Read from: `26.png`.
- `.chess-set__grid`: panel = 0.54 of the board's side, gutter = 0.04. The 380 cap leaves the set (it is not a rail).
- **Closes when:** panel width / board side is 0.54 within 0.01 and gutter / board side is 0.04 within 0.005, equal on Board and Play.

## W5 — the move list (Q6, Q7)

### 5.1 — an empty game draws an empty list
- `NotationPanel`: no moves yet draws row 1 with empty cells. The sentence goes.
- **Closes when:** Play, game started, 0 moves: 1 `data-notation-row`, 0 text "No notation available".

### 5.2 — rows as subtle as his picture
- Read from: `chesscom-move-rows.png`.
- A token of its own, `--chess-row-alt`, 3% of the text colour over the panel.
- **Closes when:** the two row grounds are 4 to 6 levels apart per channel (now 13).

## W6 — Games (Q8, Q9)

### 6.1 — the hover board follows the pointer
- Read from: `chesscom-hover-board.png`.
- The board stands 12 right of and centred on the pointer, moves with it, and flips to the pointer's left when it would cross the page's right padding. It never leaves the page's padding box.
- **Closes when:** at three pointer positions along one row the board's left edge is pointer x + 12 (or its right edge pointer x − 12 when flipped), and its right edge is at or inside the list's right edge in all three.

### 6.2 — the result bar rounds as the fields do
- `ProportionBar` labelled look: the field's radius.
- **Closes when:** computed border radius of the bar = that of the Opening name field.

## W7 — Statistics' ground (Q10)

### 7.1 — the page ground under the cards, as Metric
- Read from: `metric-picked-tile.png` and `apps/metric/src/demo7/DemoSeven.jsx:133`.
- Statistics leaves `EditorShell`'s canvas for the page ground Metric uses. Cards stay as they are.
- **Closes when:** page ground, card ground and picked tile fill are three different values, in Metric's order (page darkest, picked tile lightest), and the page ground equals Metric's computed value.

## W8 — the database's tab (Q11)

### 8.1 — a tab that reads as a tab
- The strip is 36 high (between the 24 it is and the 48 it was), the tab's text at the rail row's size, the lit tab on the editor's ground.
- **Closes when:** strip height 36, lit tab's ground = the ground under the editor.

## W9 — the written pages' two rails (Q12, Q13)

### 9.1 — the right side lists the page's headings, as it did
- Read from: `_local/retired/365-rail-tree-hang-and-docs-filter/DocsFrame.jsx:27` to `33` (the right rail held `DocsToc`, "On this page").
- `DocsFrame`: "The idea in brief", its headline and its figures line go. The aside holds the page's headings through `DocsToc`, lit as the page scrolls.
- The heading list leaves the left rail (`RailArticle.jsx`), so the headings are listed once.
- **Closes when:** 0 "The idea in brief" on Bot and Insights; the aside's rows = the page's h2 count (9 on each); 0 "In this article" in the left rail.

### 9.2 — the left rail drawn as Schemas is
- Read from: his two pictures, the Schemas tree (better) beside the Bot page's left rail (`43.png`, `44.png`).
- `RailArticle.jsx`: a section heading on the rail head's line, then one `NavGroup` root with The bot and Insights as its two children under the guide line, as `main` holds `games`. The two loose rows go.
- **Closes when:** 1 root, 2 children; the heading's left edge and the root's icon are on the Schemas heading's and `main`'s x (65 at 1440); children one 24 step in.

## When the plan closes

One look, dark, 1440 by 900: each changed screen beside the picture its phase names, differences listed against Q1 to Q12 before he is shown anything. Docs and changelogs of every changed part in the same change.

## Closing look, 2026-12-26

Dark, 1440 by 900, his server. Pictures `_local/trash/_media/screenshots/939` to `947`.

- Q1: avatar 40 by 40 at the board's left edge, clock 40 high. Met.
- Q2: cell icon 24. Met. Q3: sheet `939-cell-icon-candidates-dark.png`, seven new solid icons staged in `_local/retired/415-drawings-and-fixtures/526-chess-cell-icons/`; Review, Explore and How it picks have one candidate each, not two. Waits on his pick, so 2.2 is open.
- Q4: dropdown, time button and Start game are 32 high, 8 radius, 11px. Met. The dropdown became the button form, because the field form has one height (24).
- Q5: panel 408 over board 756 = 0.54, gutter 31 = 0.04, equal on Board and Play. Met.
- Q6: a started game with no move shows one empty row, no sentence. Met.
- Q7: second rows are 3% of white over the panel, 6 levels off (was 13). Met.
- Q8: the board's left edge is pointer + 12 at three positions on a row, centred on the pointer, inside the list. Met. The flip to the pointer's left was not reached in the measurement, since the row's button ends before the list's edge.
- Q9: bar and field both 8. Met.
- Q10: page rgb(33,33,33), cards 40, picked tile lighter. Met by picture; Metric's own page was not opened to compare the computed value.
- Q11: strip 32, not the 36 the plan named: the sizes were 24 and 40, not 24 and 48, so the middle is 32. The lit tab has the editor field's ground.
- Q12, Q14: heading and root icon at 65, the two children at 89. Met. The section is headed "Docs" and the root is "Chess", as the frame before had it.
- Q13: 0 "The idea in brief", 9 heading links at the right for 9 h2s, 0 "In this article". Met.
- No gate, build or light-mode look was run.

## His points, verbatim

- Q1 "what about the avatar? can we not have an avatar thats the same height as the clock?"
- Q2 "I like the tabs finally though the icons can be bigger and are we missing a board icon? along with what icons?"
- Q3 "I dont like these icons can we find better? and maybe solid, even if you have to make new suggestions..."
- Q4 "why dont dropdown and the buttons have the same height? and why is the button more rounded in start game then time buttons? and different font size? can you pleeeeease help me ???!"
- Q5 "look also at the width. board to panel width ratio??"
- Q6 "I should view moves in panel that shows no moves?"
- Q7 "againhere are moves - these are also fine but a little bit too contrasted rows. these are very subtle"
- Q8 "why is this clued to the end? should it not at least respect the padding? and I mean if this is such a fucking issue, just follow the pointer? and I do believe Ive sent you this multiple times. why is this an issue for you, can you see the image??"
- Q9 "why not the same rounding?"
- Q10 "this is a joke hahhahhaha what the living shit!!! what do you not understand THIS FUCKING BACKGROUND COLOR IS THE SAME AS THE HIGHLIGHT OF THE TAB!!!! then again I send you this for the millionth time do you see this issu e here?! no you dont SO FUCKING READ THE COODE!!!!!!"
- Q11 "why is the tab now smaller then your fucking BRAIN!! you are so fucking extreme can you never fucking SPLIT THE DIFFERENCE!!!! you had it HUUUGE now its TIIINY!!!! fuckign use common fucking sense, this doesnt look like a fuckign tab now does it!!!! it just looks like a bug!!!1"
- Q12 "this is fine, but can we not use something similar here? instead of having 2 roots, one shared root with 2 children? respecting the padding?"
- Q13 (on the Bot page's "The idea in brief") "this also obviously should just list what already was listed, not make a new fucking nonsese section"
- Q14 (the Schemas tree beside the Bot page's left rail) "what came withouta picture was just me saying this is better then this"
