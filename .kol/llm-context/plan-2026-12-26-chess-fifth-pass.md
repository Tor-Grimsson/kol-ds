# Plan — chess fifth pass: his review of 939 to 947

**Raised:** 2026-12-26, his review of `_local/trash/_media/screenshots/939` to `947`. Points verbatim: at the foot, R1 to R9.
**Status:** BUILT 2026-12-26. Followed by `plan-2026-12-26-chess-phone-and-parts.md`.
**Shape:** W › phase › list.
**Follows:** `plan-2026-12-26-chess-fourth-pass.md`, whose 2.2 (the icons) closes here in W4. Its laws carry: one component set, theme is values only, nothing deleted (to `_local/retired/`), gates last and on his yes, nothing published until he has looked.
**How a phase closes:** on its measurable acceptance line, on his server at 1440 by 900, dark. One look when the plan closes.
**Pictures:** his are `45.png` to `57.png` in `/private/tmp/claude-501/-Users-kolkrabbi-dev-projects-kol-ds-ui/36575baf-ba27-4219-87ca-d5122043b440/images/`. Approved as they are: Statistics (944) and the written pages' frame.

## The causes

1. `Avatar` fills with `--kol-avatar-bg`, which on the board's canvas comes out within a few levels of the canvas, so the square reads as nothing. The clock box beside it is on the darker `surface-secondary`.
2. The gear was put beside the clock because chess.com has it there. The board's other small actions are in the foot's row.
3. `TreeRow list` in the New game cell starts its lit ground at the text's left edge: the section pads 16 at the left and 8 at the right, so the lit row has no room at the left.
4. The cell row copies the wrong half of the reference. In `chesscom-cells.png` the unlit cells are darker than the panel and no line runs under the row. Ours are lighter (`--kol-ui-track`, falling back to the field grey) and the first section draws its top rule under the row.
5. The cells still draw outline icons: 2.2 of the fourth pass waited on his pick, which is now made.
6. The Games list's lit row runs square from the table's left edge to its right edge, past the text on both sides, with no rounding.
7. `ProportionBar.jsx:30` pads its words 4 (`px-1`). The fields beside it pad 12.
8. `RailArticle.jsx` lists the two pages and stops. Each page's chapters are known (`DocsFrame` reads the open page's h2s) and are listed only at the right.

## Order of work

W1 to W6 are independent. The look is last.

## W1 — the player bar and the gear (R1, R2)

### 1.1 — the avatar on the clock's ground
- `ChessPlayerBar`: the avatar takes the clock box's quiet ground.
- **Closes when:** avatar ground = clock box ground (both rgb(40,40,40)), on Board and Play.

### 1.2 — the gear in the foot's row
- `BoardSet.jsx`: the gear leaves the gutter beside the clock and stands in the foot's actions row, at its right end with flip and setup. Play's foot gets it too.
- `ChessBoardSet`'s `side` slot stays in the part, unused here.
- **Closes when:** 0 gear in `[data-set-side]`; 1 gear in `[data-foot-actions]` on Board and on Play, its right edge on the row's right padding.

## W2 — the New game list (R3)

### 2.1 — the lit row has room on both sides
- The opponents list sits 8 further left, so a row's lit ground starts 8 before its text and ends 8 before the panel's edge.
- **Closes when:** lit row's left edge = its text's left edge − 8; its right edge = panel's right edge − 8; the text's x is unchanged (the section heading's line).

## W3 — the cell row as the reference (R4)

### 3.1 — unlit cells darker than the panel, no line
- Read from: `chesscom-cells.png`.
- `TabsRow variant="cell"`: the unlit cell takes `--kol-surface-primary` (darker than the panel). The lit cell stays on the panel's ground.
- The rule under the row goes: the first section under a cell row draws no top line.
- **Closes when:** unlit cell ground is darker than the panel's ground (rgb(33,33,33) under rgb(40,40,40)); 0px of line between the cell row and what follows, on Board and Play.

## W4 — the icons he picked (R5, closes fourth pass 2.2)

### 4.1 — into the icon set, then the cells
- His pick: `board-solid` (Moves), `bolt-solid` (Engine), `plus-circle-solid` (New game), and the solid forms for the rest: `star-solid` (Review), `compass-solid` (Explore), `info-solid` (How it picks).
- The five new files go from `_local/retired/415-drawings-and-fixtures/526-chess-cell-icons/` into the icon set with their names registered. `list-solid` and `plus-square-solid` stay staged, unused.
- Board and Play's cells take them.
- **Closes when:** the six cells draw those six names; 0 outline icons in a cell; each new icon renders through `IconLoader` at 24.

## W5 — Games (R6, R7)

### 5.1 — the lit row rounded, inside the list
- The Games list's hover ground takes the field's radius.
- **Closes when:** the hovered row's ground has a border radius of 8 on all four corners and nothing of it is cut by the list's box.

### 5.2 — the result bar's words padded as a field's
- `ProportionBar` labelled look: 12 at each end.
- **Closes when:** "48% Win" starts 12 from the bar's left edge and "48% Loss" ends 12 from its right.

## W6 — the written pages' rail lists the chapters (R9)

### 6.1 — each page holds its chapters
- `RailArticle.jsx`: The bot and Insights each become a branch under Chess, as `games` is under `main`, and the open page's branch lists its chapters (the h2s `DocsFrame` already reads). Pressing one scrolls to it; the one in view is lit.
- The other page's branch is shut; opening it goes to that page.
- "On this page" at the right stays.
- **Closes when:** on Bot, 9 chapter rows under The bot; on Insights, 9 under Insights; the lit chapter changes as the page scrolls.

## When the plan closes

One look, dark, 1440 by 900, each changed screen, differences listed against R1 to R9 before he is shown anything. Docs and changelogs of every changed part in the same change.

## Closing look, 2026-12-26

Dark, 1440 by 900, his server. Pictures `_local/trash/_media/screenshots/948` to `953`.

- R1: avatar and clock box both rgb(40,40,40). Met.
- R2: 0 gear beside the clock, 1 in the foot's row at its right end (1334, the row's right padding), on Board and Play. Met.
- R3: lit row 942 to 1334, text at 950, panel's edge 1342: 8 each side, text on the heading's line. Met.
- R4: unlit cells rgb(33,33,33) under a panel of rgb(40,40,40); the first section's line is not drawn. Met.
- R5: six cells draw `board-solid`, `bolt-solid`, `star-solid`, `compass-solid`, `plus-circle-solid`, `info-solid`. Five new files are in the icon set with tags. `list-solid` and `plus-square-solid` stay in `_local/retired/415-drawings-and-fixtures/526-chess-cell-icons/`. The running server needed its icon files touched before it saw the new ones.
- R6: the hovered row's radius is 8. Met. The rule is the list look's own (`.kol-table--list .kol-table-row`), so every list drawn with it rounds its lit row.
- R7: "48% Win" starts 12 in, "48% Loss" ends 12 in. Met.
- R9: 9 chapters under The bot, 9 under Insights, the other page a shut branch that goes to it. The lit chapter moved from the first to the last after a press on the eighth; a plain scroll was not measured apart from that.
- No gate, build or light-mode look was run. The icon gates (tags, ink, fills, duplicates) were not run on the five new icons.

## His points, verbatim

- R1 (the avatar) "the color is almost the same as the background, can we put darker ?"
- R2 (the gear beside the clock, then the foot's row) "this settings can go to the bottom with the other settings right? not copying chesscom there?"
- R3 (the opponents list) "container is cut off here on the left"
- R4 (the cells, then chess.com's) "we dont need the border here. rather LOOK AT THE FUCKING REFERENCE do you see a border? no. is the inactive lighter or brighter?? just an idea TO LOOK AT THE REFERENCE"
- R5 (the B column of the icon sheet) "the icons are fine I like these and the new versions solids."
- R6 (the Games list's lit row) "highlight row either clips or is missing rounding?"
- R7 (the result bar) "no left right padding?"
- R8 (Statistics) "this is finally ok good job"
- R9 (the written pages' left rail) "docs is also fine BUT the bot has its own index so does insight, why is nothing here? why not list the chapters?"
