---
component: Switch, ColorInputRow, FieldPair, MenuDropdown, CanvasFrame
source: kol-fxr plan 120, his review of Labs
staged: 2026-12-31
status: draft
deps: []
---

# SwitchXsAndRowStatesFromLabs

## Purpose
His review of Labs in fxr, 2026-12-30: "the toggle is uneccessarily big. thats a general statement about fxr desktop", and of the paint rows: "clicked row gets highlight", with drag to reorder. fxr built what it could from KOL's parts. These five are KOL's to draw.

## What is missing
1. **BUG: every desk Switch size draws the same, 28 by 16.** In `kol-components-atoms.css` (kol-theme 0.316.1) the sizes are written as `xs` 12 by 8, `sm` 16 by 10 and `lg` 24 by 14, each as the fallback of `var(--kol-switch-w, …)`. A later rule on `.toggle-switch` sets `--kol-switch-w: 28px` and `--kol-switch-h: 16px` for all of them, so no fallback is ever used; only `touch` has its own. fxr passes `xs` on every desk switch, so the fix lands there with no change in fxr.
2. **A field row that can be picked and dragged.** `ColorInputRow` has no `selected` state and no grip slot, `FieldPair` has no leading slot. fxr wraps them (`src/editor/shell/properties/PaintStack.jsx`: `PickRow`, `PaintRowFrame`) with `usePointerSort` and `ButtonGrip`. The Figma `ColorInputRow` set has no picked, hover or drag state either.
3. **`MenuDropdown` with `fused={false}` drops `{ heading }` rows**, so two groups can only be parted by a divider with no name.
4. **`Menu` and `MenuDropdown` have no slot after an option's name**, for a mark such as 3D. fxr passes the Badge inside the label.
5. **`CanvasFrame` scales its layer one paint after its box resizes** (a ResizeObserver through a state), so a zoom by layout size shows the picture off its frame for a frame. fxr zooms by a transform instead.

## Done when
- [ ] `Switch size="xs"` draws smaller than `md`.
- [ ] A colour row and an export row take `selected` and a grip from KOL, and the Figma set draws both.
- [ ] 3, 4 and 5 are fixed or answered.

## Added 2026-12-31: a gradient with one kind

`PickerFill` on Gradient always draws the "Gradient type" menu. With one entry in `gradient.kinds` it should draw none: fxr's Finish gradient has stops alone, by the user's ruling, and shows a menu with only Linear in it (`src/editor/labs/GradientRow.jsx`).

## ✅ RESOLUTION — 2026-12-31 · kol-theme@0.318.0

All five points shipped in kol-theme 0.318.0 with kol-component 0.480.0: Switch xs is 20 by 12 (it drew at 28 by 16), the switch and checkbox take the looks from Figma, and the choice control draws its picked cell edge to edge.

**Remainder here:** none — kol-fxr none.

