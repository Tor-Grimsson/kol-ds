---
component: PopoverLayer
source: kol-component/src/utilities/Popover.jsx (the `down` handler); seen in kol-fxr/src/editor
staged: 2026-12-17
status: closed
deps: []
---

# PopoverClosesOnEmptyCanvas

From a kol-fxr session, plan 106 3.2. A fix to `PopoverLayer` (kol-component), not a new part. The user: *"click away to close open dialogs"*.

## Purpose
A press on empty canvas should close an open popover (the colour panel, the style list). Today it stays open, however many times the canvas is pressed. A press on a layer, on a rail or Escape closes it.

## Anatomy
In `down`, a `kind="popover"` with the press inside `[data-canvas]` and not on a `[data-layer-id]` runs `spend(e)` and returns before `onClose`.

## Variants
None.

## Props
None.

## Styling
None.

## States & interactions
| Press on | Today | Wanted |
|---|---|---|
| Empty canvas | Nothing happens, the popover stays | The popover closes; the press is spent, so the selection is kept |
| A layer, with a popover open | Closes (the new selection unmounts it) | As today |
| A rail, or Escape | Closes | As today |

The eyedropper and the gradient handles press the canvas while the colour panel is open: those presses must not close it.

## Dependencies
None.

## Recreation notes
Test: select a layer, open its fill's colour, press empty canvas once. The panel is gone and the layer is still selected. Then pick a colour with the eyedropper: the panel stays.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.7), kol-component Unreleased. `PopoverLayer`'s `down`: a `kind="popover"` press inside `[data-canvas]` closes the layer and spends the press, unless it lands on `[data-layer-id]`, `[data-gradient-handle]` or `[data-eyedropping]` (fxr's `canvasEyedropper` sets it on the stage; KOL's `pickFromCanvasElement` now sets it on its canvas). Measured: one press on empty canvas closes the panel, the layer stays selected; a gradient handle drag and an eyedropper pick leave it open.
