# A dashed option for the line being drawn and the box being dragged out

**Staged:** 2026-12-31, from a kol-fxr session, on his word
**From:** kol-fxr plan 123, the count of UI fxr still draws itself (`docs/documentation/00-overview/03-ui-fxr-still-draws.md`, rows 16, 17)

---

## What fxr draws by hand

Read from fxr's code on kol-component 0.484.0. Paths are in kol-fxr.

| What | Screen | Where | Its values |
|---|---|---|---|
| Line tool preview | Editor canvas | `src/editor/compose/CanvasArea.jsx:2365` | accent stroke width 2, dash 6 4, round cap; start dot r 4 accent fill |
| Box while a layer is dragged out | Editor canvas | `src/editor/compose/CanvasArea.jsx:2348` | 1px dashed accent outline, fill accent 12% over transparent |

Pictures of both, fxr's and KOL's today: kol-fxr `_local/screenshots/181-swap-16-line-tool-preview.png` and `182-swap-17-drag-out-box.png`.

## The ask

A dashed option on `PathNodeOverlay drawing` (the line out to the cursor) and on `SelectionOverlay variant="area"` (the box). Both are solid today. He ruled on the pictures 2026-12-31: dashed stays, so it is KOL's to offer. fxr's values: line 2 px, dash 6 4, round cap; box 1 px dashed edge, accent at 12% as its tint.

How it is built is KOL's call.

## Closes when

Both parts draw dashed on a prop, and fxr's two hand-drawn ones are gone.

## ✅ RESOLUTION: 2026-12-31

`dashed` on `SelectionOverlay` (the area box, 1 px dashed) and on `PathNodeOverlay` with `drawing` (the line out to the cursor is `6 4`, the placed segments stay solid). Both measured in the showcase.

Shipped in kol-component 0.485.0.
