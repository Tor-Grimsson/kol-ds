# Session: Chess second pass built, a rail opens at 380 at most

**Date:** 2026-12-26
**Agent:** Grim (Claude Fable 5.2)
**Summary:** Reviewed and built plan-2026-12-25-chess-second-pass to its close, then built his ruling on rail width: a rail opens at 380 at most and what needs more room is a window.

## Changes Made

- Plan: six fixes written in after review (3.0 runs first, no `variant="kolbox"` window, named docs and parts, a countable 2.2), plus his rule for pictures: old ones in a folder, only the new ones loose in `_local/screenshots/`.
- Board: left rail shut and empty of games, `G` opens a game finder, the set's panel grows to 380, the foot is plain buttons, taken pieces under each name, tabs share the width (`TabsRow fill` on underline).
- Play: New game is a tab (`apps/chess/src/play/NewGame.jsx`), ⌘F finds an opponent in the rail (`LeftRail` shows `find` with `sections`, `RailFind` drops its options for a plain list), no clock without a time control.
- Games: the hover board is the shared `PopoverPanel`, beside the row or under it in a narrow window; win green, draw yellow, loss orange.
- Database: wears the Chassis (window not rail, `Q` for query search, `TabsDocument size="sm"`, one chevron, Chassis type and rows); the terminal look is kept in `_local/retired/351`.
- Statistics follows Metric (`StatTiles` items take `accent`); the Records card is gone. Bot and Insights sit in a docs frame (`DocsRail commandKey`).
- Chart labels follow the pointer and open on a tap; the rook and bishop lines are at the outline's weight.
- `docs/documentation/10-products/` holds seven product folders.
- Rail max, his ruling: `TerminalRail` side and wide are a centred window, `CollectionTable`'s record view is `ModalDialog`, the code rail token is `--kol-rail-w-app`, and `pnpm validate:rail-width` is gate 57. Old files in `_local/retired/364-terminal-edge-rail/`.

## Current State

### Working
- All eight `/a` screens load with no errors in dark; every acceptance line of the plan was measured true. The terminal's own tests pass; `validate:rail-width` passes.
- Pictures for him: `_local/screenshots/916` to `926`. Working pictures and scripts: `_local/tmp/521-second-pass-w1/`.

### Known Issues
- Nothing is published and `pnpm validate` was not run (his yes). figma-sync will fail on the new parts until he works Figma.
- kol-website draws the terminal on its edge until kol-terminal is published; it also uses `RailGrip`, which stays.
- `apps/chess/src/play/NewGameDialog.jsx` stays because `/b/play` uses it. `apps/chess/package.json` still lists kol-terminal, unused.
- New lobby ticket in this repo's inbox: `CoreLacksAppAndUiType`.

## Next Steps
1. His look at the pictures, then the gates on his yes, then publish.
2. `plan-2026-12-26-blocks-toolbar.md` (draft) runs after this pass.
