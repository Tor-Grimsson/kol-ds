---
title: Last nine + phrm
type: log
status: active
created: 2026-12-31
updated: 2026-12-31
description: Two tickets in one release
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-31-fourteen-inbox-tickets|The 14 inbox tickets]]"
---

# The last nine from fxr, and phrm's five

**Run:** 2026-12-31. **Plan:** `.kol/llm-context/plan-2026-12-31-last-nine-and-text-smoothing.md`. **State:** built and published; `OwnUiLastNine` and `MediaPlaceAndHomeRailFromPhrm` closed. Phase 2.1 waits for his ruling. **Shipped:** kol-component 0.491.0, kol-shell 0.198.0.

One look at the end, on a check page in the showcase (`_local/tmp/629-last-nine-checks/`), dark under Kolbox. No validate ran. Not tried in kol-fxr or kol-phrm.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | `LeftRail`'s Layers rows run the rail's whole width | in a 240 rail: Pages rows 224 from 8, Layers rows 240 from 0 |
| 1.2 | `OverlayTag` exported; `OverlayMark label`; `ConstructionFrameLine label` | the label 12 right, 10 over, 11 high at zoom 0.5 and 2; the line's words in the line's colour |
| 1.3 | `CanvasFrame`'s fill ends one screen pixel inside the frame; `--kol-canvas-zoom` | at 300.5 wide, 0 pixels of the fill outside the picture |
| 1.4 | New part `PointReadout` | whole inside the screen at the left, right and top edge; 12 corners, 14 text |
| 1.5 | `RailTweaks line={false}` | 0 of 2 sections draw the line; 2 of 2 without the prop |
| 2.2 | The list of who sets text smoothing, in `03-typography.md` § Text smoothing | 32 apps on the theme: 3 at the root, 2 in part, 27 none |
| 3.1 | A right click on a file in Media highlights it | the columns, the list and the grid: the clicked file is the lit one |
| 3.2 | `insertLabel`, `insertIcon`; the Insert row closes the menu alone | the row reads Develop; `onInsert` once a press, `window.close` 0 times |
| 3.3 | `CatalogListing` draws only the rows near the screen from 200 cards on; a card that is the same object is not drawn again | 5,000 cards: 36 to 60 drawn; a draw 2.8 ms, 6.4 at most; a click draws 1 or 2 cards |
| 3.4 | A `HomeRail` row's count is hidden while its button shows | at rest the count shows and the button is hidden; on hover the other way |

## Not as planned

- 1.1: Pages rows were 8 in already. fxr's own Pages rule put them at 0 and 232 wide; it comes out.
- 1.4: the part's name, `PointReadout`, was not ruled on.
- 3.3: frame times on the dev server sat on the screen's 60 a second (17 ms), so the draw's own cost was measured in its place. The second half needs the host to keep its card objects.
- 3.4 hides the count by `visibility`, as the button is shown; the plan's line said opacity.
- 2.1, kol-theme setting the smoothing once, is not built: it changes the look of 27 apps and is his ruling.
