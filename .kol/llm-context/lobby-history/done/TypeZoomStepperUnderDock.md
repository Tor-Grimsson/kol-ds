---
component: TypeScreenChrome
source: kol-fxr/src/typelab/TypeScreen.jsx#L895-L930
staged: 2026-12-17
status: closed
deps: [ToolRail]
---

# TypeZoomStepperUnderDock

From a kol-fxr session, plan 105 2.7. A fix to `TypeScreenChrome` (kol-component), not a new part.

## Purpose
With both rails open in a window 1024 wide, the dock covers the minus of the zoom stepper at the canvas's foot, so it cannot be pressed.

## Anatomy
The stepper is `absolute right-3 bottom-2` (`data-edit-bar="size"`). The dock is centred at the same foot, above it in the stack. The canvas between the rails is 435 wide at 1024, and the dock takes 297 of it.

## Variants
None.

## Props
None.

## Styling
When the canvas is too narrow for dock and stepper side by side, the stepper rises above the dock's top. A container query on the canvas does it. Preview at the left has the same corner and needs the same rule.

## States & interactions
None.

## Dependencies
KOL: `ToolRail variant="dock"`.

## Recreation notes
Test at 1024 by 768 with both rails open: no two boxes cross.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.2), kol-component Unreleased. The stage is a size container (`@container`); under 576 (`@max-xl`) the stepper and Preview stand at `bottom-17` (68), over the dock's top. Measured at 1024 by 768, both rails open, canvas 435 and 364 and 544: stepper, Preview and dock cross 0 times; at 624 they stay at the foot.
