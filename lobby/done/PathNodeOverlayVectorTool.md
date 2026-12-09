---
component: PathNodeOverlay
source: kol-fxr/src/editor/compose/vector/PathNodeOverlay.jsx
staged: 2026-12-09
status: draft
deps: [PathNodeOverlay]
---

# PathNodeOverlayVectorTool

`PathNodeOverlay`: fxr's vector-edit tool (plan 58) in place of the one-node editor. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `PathNodeOverlay` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
KOL's `PathNodeOverlay` (294 lines) edits one node at a time, mirrors handles unless Alt is held, draws a 10 anchor and a 5 radius round knob.

## fxr's copy
fxr's copy (385 lines, `src/editor/compose/vector/PathNodeOverlay.jsx`, plan 58) is the vector-edit tool: the modes from its edit store (Move, Lasso, Bend and Cmd-held Bend, Cut, Erase, Paint, Width, with VectorStrip, PaintLayer and WidthLayer); several nodes selected, Shift to add, moved together; a handle selected and deleted; per-node handle modes none, angle and mirror; arrow-key nudge, Shift+W, keys guarded in inputs; `cutPath`, `eraseSegment`, `bendSegment` (`:155`, `:262`), the second path a cut makes, regions moved on re-origin; closed-aware rings and corner radius. It takes `addLayer` and `select` (`src/editor/compose/CanvasArea.jsx:2107-2108`). Sizes: anchor 9 (`:49`), the knob a 7 px diamond.

## Done when
fxr's CanvasArea draws KOL's `PathNodeOverlay` with `addLayer` and `select`, and every mode above works as on fxr today (fxr's vector checks pass).

## Return
fxr imports `PathNodeOverlay` from KOL at that version and retires `src/editor/compose/vector/PathNodeOverlay.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.420.0

`PathNodeOverlay` is the vector-edit tool when given `engine` (0.419.0); the strip's ground came in 0.420.0. fxr draws it with its engine in `src/editor/compose/vector/engine.js` and retired its overlay, strip, paint and width layers. fxr measured: the strip opens on Enter, paint fills a region, bend curves a segment, cut opens a closed path, Shift+W lights width, Done closes; the strip's ground rgb(40,40,40).

**Remainder here:** none
