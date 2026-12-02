# Session: Figma files plan, float staged out of the library

**Date:** 2026-11-29
**Agent:** Claude (Grim), MBP; two kol-figma-agent runs (one read-only, one staging)
**Summary:** A plan for tidying the 19 Figma files, and its first half built: every float part left the library's pages and he pasted it into the float file. Sorting it there is parked on his word.

## Changes Made

### Plan
- `plan-2026-11-29-figma-files.md` written: W1 float leaves the library, W2 which file stays, leaves or is stashed (TALK), W3 the file table doc, W4 the library's variable collections (TALK, raised on his mode-picker screenshot: 11 `kolbox-*` collections).
- `plan-2026-11-29-editor-leaves-the-ds.md` W4 answered by research, not yet marked in the plan: nothing leaves kol-component. kol-fxr imports `XYPad`, `FunctionPlot`, `PathNodeOverlay`, the path helpers and `TimelineDock` from the package, and kol-hardware's `TimeStrip` uses `TimelineDock`.

### Figma
- Library (`n48kE2bJtrFjl7wxst30xH`): 222 float components and variants moved (not copied) onto `↳ _to float`; 8 sets left with one variant became plain components (Tooltip, PopoverPanel, FieldPair, LinkAddRow, Card, RankedList, RankedListRow, CommandOverlay); 12 emptied doc frames went to `_trash`; sections restacked. `RightRail` and `RightRailLabs` keep their `floating` toggle (a layout state, not the float look).
- Float file (`879P1yBsBPqpdGI5a5v2Y5`, now named `◇ style-float--kol-ds-ui`): he pasted the staged content onto a page `Mess-2-Parts` (626:87).
- Lists: `_tmp/2026-11-29-figma-files/float-move.md` and `float-staged.md`.

### Checked
- Every package in `packages/` is on npm at its local version. `design-editor` and `kol-tuner` are deprecated, not unpublished; nothing further is due on them.

## Current State

### Working
- The library holds no float component outside `_trash` and `_stash`.

### Known Issues
- The pasted float masters are grouped Atoms, Molecules, Organisms, Modules, Utilities, Glass, which he called a mess. Whether he published the float file and the library is not confirmed.
- The staging agent left a hung `eza` listing for an hour and showed as waiting; I told him it was not stale before checking the process. Check the process list first.

## Next Steps
1. Plan 1.3 (parked, "not now later"): sort the pasted masters by family on a `↳ Masters` page, glass to `_stash`. About 40 minutes, one agent run, on his go.
2. W2: his ruling on the stay, leave and stash table, then his drags.
3. W4.1: the read-only list of the library's variable collections.
4. W3: `docs/operations/10-figma/01-file-setup.md` follows the ruled set.
