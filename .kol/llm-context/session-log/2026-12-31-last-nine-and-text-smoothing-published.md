# Session: The last nine, phrm's five and text smoothing, published

**Date:** 2026-12-31
**Agent:** Claude Fable 5.2 (Grim)
**Summary:** `plan-2026-12-31-last-nine-and-text-smoothing.md` is built and published whole. The session that built W1 and W3 crashed after its publish; this one found nothing lost, took his ruling on 2.1 and closed it.

## Changes Made

- kol-component 0.491.0 and kol-shell 0.198.0 (the crashed session): `LeftRail` Layers rows run full width, `CanvasFrame`'s fill stops one pixel in, `PointReadout`, `OverlayTag` public, `OverlayMark label`, `ConstructionFrameLine label`, `RailTweaks line`, `insertLabel` and `insertIcon`, a right click in Media highlights, Home's grid draws only the cards near the screen, a rail row's count gives way to its button.
- kol-theme 0.323.0: `:root` sets `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`, at the end of `packages/theme/kol-typography.css`. His ruling: "yes every app uses antialiasing I think".
- `docs/documentation/01-foundations/03-typography.md`, Text smoothing: the theme sets it; the table is who had their own before.
- Bulletin in dotfiles `LLM_RULES.md`: two entries dated 2026-12-31, the kol-theme bump and the new TG Rot Mono files.
- `OwnUiLastNine` and `MediaPlaceAndHomeRailFromPhrm` are closed in the lobby history.

## Current State

### Working
- All three releases are listed on npm. No app is on them and no validate ran.

### Known Issues
- kol-chess, kol-notr and kol-years have no `LLM_RULES.md` and do not read the bulletin.
- The three old bulletin entries (2026-10) were left in, not pruned.
- Each app's own `antialiased` class is still in until it bumps.

## Next Steps
1. `OneAccountForEveryApp` (kol-vdr) is unread in the inbox, on his word.
