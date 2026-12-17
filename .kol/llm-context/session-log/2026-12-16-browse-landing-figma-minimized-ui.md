# Session: Browse alignment, landing and viewer, Figma catch-up, minimized UI

**Date:** 2026-12-16
**Agent:** Claude (Opus 5.5, "Grim")
**Summary:** Four plans built and published; the Figma library caught up with the code; the minimized editor UI rebuilt on Figma's, with Layers kept in view.

## Changes Made

### Files Modified
- `plan-2026-12-15-browse-alignment.md`: closed (kol-theme 0.289.0, kol-component 0.451.0, kol-shell 0.170.0, kol-folio 0.13.0).
- `plan-2026-12-15-landing-and-showcase-viewer.md`: Carousel rules into kol-theme, BlockViewer for every framed preview (`showcase/src/lib/PreviewSwitch.jsx`), set pages fold their list, AppLanding fills the first screen (kol-theme 0.290.0, kol-framework 0.86.0, kol-shell 0.171.0).
- `plan-2026-12-15-figma-catch-up.md`: 3.2 Folio f01 rebuilt, PlaybackBar, Modal headers, media phone rows, loose ends; library audit 0 errors bar 3 code-true gap-0 lists.
- `plan-2026-12-16-minimized-ui.md`: closed. `RailPill` 48 high, `RailPillRight` floats the right rail whole, both 12 inside the rulers (`EditorShell docked rulers`, `--kol-canvas-ruler`), rulers draw their own ground, `RailFloat` and three float tokens retired (`_local/retired/229`, `230`), `RULER` moved to `hooks/canvasViewport.js` (kol-theme 0.291.0, kol-component 0.452.0, kol-shell 0.172.0).
- `~/.claude/skills/kol-figma/LAW.md`: "the code is the truth" on top; laws 6 and 15 no longer name FloatModule or RailFloat.
- `docs/documentation/04-compositions/29-chassis.md`: shared parts rows and the Undocked row.

### Features Added/Removed
- Lobby: CarouselRulesInTheme closed; BrowseAlignment-fxr/-website and MinimizedUI-fxr filed and closed by their repos; TypelabOffRailFloat withdrawn on his word (`_local/trash/`).

## Current State

### Working
- All 52 gates clean at the last publish; Figma library published by him.

### Known Issues
- Gap-map file (`XY6adCImPaxDuHDO6OdUw9`) shows 1,109 audit errors in old exploration frames; left as is.
- The audit exemption for CommandOverlay, SearchPopover and RailSwitcher gap-0 lists was blocked; needs his allow.
- kol-foundry's typelab still draws RailFloat on kol-component 0.378.0.

## Next Steps
1. Metric on Kolbox plan: W3 rulings, W4 ship (kol-dashboards).
2. Showcase deploy (his).
3. Parked: the 651-components talk.

## Amended — 2026-12-16

- `pnpm-lock.yaml` refreshed: the Vercel deploy failed on a frozen install because kol-framework's and kol-shell's raised floors were not in the lockfile; it now passes `pnpm install --frozen-lockfile`.
