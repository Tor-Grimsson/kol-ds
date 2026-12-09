# Session: Figma Media finished, Folio and Workshop pages, retired to _stash

**Date:** 2026-12-09
**Agent:** Claude (Grim)
**Summary:** Media, Folio and Workshop screens built in the library from the live apps; retired masters to a new `_stash`; he is not satisfied with the result ("I dont think its right but I dont have time").

## Changes Made

### Files Modified
- `.kol/llm-context/plan-2026-12-09-figma-media-folio-workshop.md` — new plan; his rulings (phones as standard, state lists, catalogue strings allowed in Figma, retired goes to `_stash`); the "Not done" and "Deleted" log at its foot.
- `showcase/src/lib/mdx-components.jsx` — imports `MarkdownTable` from `@kolkrabbi/kol-framework/src/MarkdownBody.jsx` (it left the barrel; showcase dev did not load).

### Figma (library `n48kE2bJtrFjl7wxst30xH`)
- Media page `3221:24459`: re-laid, 0 overlaps; e01 to e08 and e10, v01, v02, h01 built.
- Folio page `3382:6301`: f01 to f11, Default and Kolbox at 1440 and 390.
- Workshop page `3384:45436`: all 9 states; frame masters ShellLayout, RailRow, RailSection, ShellNavColumn brought to today's code.
- `_stash` page `3394:34551`: retired masters and sections moved out of `_trash`.
- Menu variables `menu/row-h` 24, `row-px` 8, `pad` 8.

## Current State

### Working
- Three pages laid out with no overlaps.

### Known Issues
- Nodes deleted against the rule: two Media e04 screens `3311:4353`, `3312:4477`, a Folio draft `3390:22677` and failed Folio window screens. Back only through Figma version history.
- Media still empty: e09, w01, v03, h02, h03, hub phones. Folio f12 landing not built.
- Checks were dropped on his word mid-session; Folio's one comparison had 45 of 122 inks wrong. Every gap is in the plan's "Not done" log.
- Code changed since 12-05 (kol-theme 0.256 to 0.265, kol-component 0.409 to 0.416) is not synced to Figma variables or masters.
- No audit run; it waits on his yes.

## Next Steps
1. His review of the three pages against his own eye.
2. Sync the variables and today's changed components to Figma (proposed, not yet ruled).
3. The audit, on his yes.
