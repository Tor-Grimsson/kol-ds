# SelectionRadiusHandlesAndPixelSnap: the selection lands on whole pixels, and its corners carry radius handles for you to drag → kol-fxr

**Filed:** 2026-12-31 → **kol-fxr**
**Entry:** `~/dev/projects/kol-fxr/lobby/done/SelectionRadiusHandlesAndPixelSnap.md`
**Ledger:** `~/dev/projects/kol-fxr/lobby/INDEX.md`, **the truth about this ticket**
**Last known:** 🟢 `closed` 2026-12-31, synced 2026-12-31

## Why it went there
SelectionOverlay's corner build now snaps to whole pixels and draws four radius handles (`radius`, `radiusActive`, `data-handle="RAD-*"`); the drag that sets a shape's corner radius lives in fxr's editor. In kol-component 0.478.0.

**Remainder here:** none

## ✅ RETURNED: 2026-12-31

`src/editor/compose/CanvasArea.jsx`: a `RAD-*` press starts a radius drag, one undo step, all four corners or the dragged one with Alt, 0 to half the shorter side. The handles stand on an unlocked rectangle alone. A flipped or turned one works in its own corners. Verified in the Editor: the drag, Alt, undo, the clamp, no handles on a text or on several layers, and four squares of one size at 37, 80, 133, 250 and 370 percent.

**Remainder here:** none
