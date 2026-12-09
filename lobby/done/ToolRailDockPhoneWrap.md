---
component: ToolRail
source: kol-fxr/src/editor/shell/frame/ToolRail.jsx
staged: 2026-12-09
status: draft
deps: [ToolRail]
---

# ToolRailDockPhoneWrap

`ToolRail variant="dock"`: the tools group wraps on a phone, as the end group does. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `ToolRail` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
The dock's tools group is `flex items-center gap-2` (kol-shell `ToolRail.jsx:120`); only the dock and its `end` group wrap under 768.

## fxr's copy
fxr's copy wraps the tools group too: `flex items-center gap-2 max-md:flex-wrap max-md:justify-center` (`src/editor/shell/frame/ToolRail.jsx:22`, plan 77 W1). Monitor's dock ran 400 wide in a 374 dock at 390 without it.

## Done when
At 390 wide on Monitor, the dock is no wider than the viewport less its margins, and its tools wrap centred.

## Return
fxr imports `ToolRail` from KOL at that version and retires `src/editor/shell/frame/ToolRail.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-shell 0.145.0

The dock's tools group wraps centred under 768. fxr measured at 390 on the Editor: dock at x 8, 374 wide, no overflow (Monitor is behind fxr's phone gate).

**Remainder here:** none
