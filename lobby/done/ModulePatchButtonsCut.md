---
component: ModulePatch
source: kol-fxr/src/monitor/modules/utility/PatchModule.jsx#L20-L28
staged: 2026-12-17
status: closed
deps: [Button, Module]
---

# ModulePatchButtonsCut

From a kol-fxr session, plan 105 4.3. A fix to `ModulePatch` (kol-hardware), not a new part.

## Purpose
In the 6 HP Patch module, Save is cut at the module's edge: it reads "Sav".

## Anatomy
Measured in the running rack: the row that holds Load and Save is 80 wide. Load is 52, the gap 3 and Save 52, so the row needs 107.

## Variants
None.

## Props
None.

## Styling
The two buttons keep the `xs` button's 12 at each side, and `flex-1` cannot shrink them under their own width. `min-w-0 px-1` on both fits them in 80 with the words whole (28 and 28 wide text in 38 each).

## States & interactions
None.

## Dependencies
KOL: `Button`.

## Recreation notes
The module must stay 6 HP: 41 shipped patches are laid out on it. Export and Import, one to a row, are whole today.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.2), kol-hardware Unreleased. Load and Save take `min-w-0 px-1`. Measured at 1024 wide, light and dark: the row 80, each button 38.5, the words 28.6 and 28.3, inside their buttons.
