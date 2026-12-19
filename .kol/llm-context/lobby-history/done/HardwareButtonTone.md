---
component: RackSlotArrows, ModulePatch, ModuleRecorder, ModuleSVG
source: kol-hardware 0.13.6 src/frames/RackSlotArrows.jsx, src/modules/ModulePatch.jsx, ModuleRecorder.jsx, ModuleSVG.jsx
staged: 2026-12-19
status: filed
deps: [Button]
---

# HardwareButtonTone

From a kol-fxr session, moving to kol-component 0.457.0. A fix to kol-hardware, not a new part.

## Purpose
kol-hardware's own Buttons still pass `tone="outline"`, so kol-component warns in dev ("Button: tone=\"outline\" is now variant=\"outline\"") on any page that shows a rack. It is the last KOL warning in kol-fxr's console.

## Where
- `frames/RackSlotArrows.jsx:6`
- `modules/ModulePatch.jsx:42, 43, 45, 55, 56`
- `modules/ModuleRecorder.jsx:89`
- `modules/ModuleSVG.jsx:27, 28`

The two Dropdowns (`ModulePatch.jsx:38`, `ModuleSVG.jsx:25`) take `tone` and do not warn.

## Done when
kol-hardware passes `variant="outline"` on those Buttons and a rack page shows no KOL warning.

## ✅ RESOLUTION — 2026-12-19

kol-hardware 0.13.7 is on npm: every Button in it passes `variant` in place of `tone` (17 places: `outline` and `ghost` as they were, `primary` as `secondary`, the same look), so none of them warns. The listed four files, plus SignalReference and EnvelopeGenerator, which warned the same way. Peer kol-component >=0.457.0. Not looked at in a browser: fxr's rack console is the check, after the bump.
