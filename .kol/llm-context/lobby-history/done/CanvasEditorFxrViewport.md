---
component: CanvasEditor
source: kol-fxr/src/editor/shell/CanvasView.jsx
staged: 2026-12-09
status: draft
deps: [CanvasEditor]
---

# CanvasEditorFxrViewport

`CanvasEditor`: what fxr's canvas does that KOL's lacks (offset, the real ratio, rulers that follow, the ruler origin, the view per tab, keys, wheel and pinch). From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `CanvasEditor` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
No branch of `organisms/Canvas.jsx` reproduces fxr's canvas; the items below are each missing or different in KOL.

## fxr's copy
fxr's copy (`src/editor/shell/CanvasView.jsx`): (1) `offset`, the frame's translate in virtual px (`:89`, `:142-143`), passed by CanvasArea. (2) `customRatio` wins over a named aspect (`:64-77`, the pen drawing ~100px under the pointer, 2026-11-28); KOL takes it only for `aspect === 'custom'`. (3) The frame's border only with a fill, in `--kol-canvas-line` (`:107`). (4) The ruler corner empty; KOL writes px in it. (5) `CanvasRuler` `view`, and the rulers and guides re-measured on pan, zoom and the frame's style (`:987`, MutationObserver), as fixed 2026-11-18; KOL's `useFrameGeom` does not, and TypeScreen moves its frame by inline style. (6) `[data-ruler-origin]` as the rulers' and guides' zero, the guide clamp and the zoom-fit frame target (`:724-725`, `:933-934`). (7) The view kept per tab (`:507`, keepView and viewOf). (8) The fps chip on Shift+F; plain F is fxr's Frame tool. (9) No ⌘-drag pan: it collides with the vector tool's Cmd-held Bend. (10) Wheel and pinch: Safari's gesture events (`:632`), deltaMode in px (`:409-410`), a ±25 step clamp, rAF batching, a pinch strength read from `kol.editor.pinchStrength` (`:405-408`). Also differs: the zoom chip is KOL `Button tone="secondary" size="xs"` in fxr, a raw button in KOL; the custom label reads "Custom, N" in fxr. Not settled: whether Safari also sends ctrl+wheel; if not, KOL's canvas has no pinch in Safari.

## Done when
fxr's Canvas.jsx draws KOL's `CanvasEditor` and: the frame keeps the canvas's real ratio with a named aspect; rulers and guides follow pan and zoom and a frame moved by style; Zoom to fit frames `[data-ruler-origin]`; each tab reopens at its own view; F arms the Frame tool; Safari pinch zooms. Each read in the browser.

## Return
fxr imports `CanvasEditor` from KOL at that version and retires `src/editor/shell/CanvasView.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.419.0

`CanvasEditor` took `offset`, `view` and `onViewChange`, `fpsKey`, `cmdDragPan`, `pinchStrength`, the real ratio, rulers and guides that follow, `[data-ruler-origin]`, fxr's wheel and pinch. fxr draws it and retired CanvasView. fxr measured: a 4:5 frame at 0.800, the rulers' 0 follows a pan, zoom-fit frames the origin, F arms the Frame tool, Shift+F shows fps, a tab reopens at its own 128%.

**Remainder here:** not measured: Safari pinch (fxr has only Chromium) and a frame moved by `offset` alone
