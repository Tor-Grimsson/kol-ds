---
component: SwatchStack
source: kol-fxr/src/editor/shell/windows/WindowColor.jsx#L34-L48
staged: 2026-12-03
status: draft
deps: [SwatchStack]
---

# SwatchStackPickPerChip

A press per chip on `SwatchStack`: the back chip comes forward. From kol-fxr plan 90 § 1.3 (gap 14).

## Purpose
In the colour window the fill and stroke chips choose which paint the picker edits: a press on the back chip brings it to the front; the swap trades the colours.

## Why (fxr places)
- `src/editor/shell/windows/WindowColor.jsx:34-48` (fxr's own SwatchStack): two 20 chips (radius 2, a 1 px line ring) in a 28 box, fill top left, stroke bottom right drawn as a 4 px inset ring, the checker when empty; each `aria-pressed`, `onClick={() => setActivePaint(paint)}`; the active one on top (`z-10`); then a swap icon button and a None (x) icon button.

## KOL today (0.395.0, `packages/component/src/molecules/SwatchControls.jsx`)
- Lines 82-122: `SwatchStack({ fillColor, strokeColor, activePaint, onSwap, onClear, variant })`. In `compact` (lines 93-96) and the default (`PaintChip`, lines 46-58) every chip's `onClick` is `onSwap`; no callback picks a chip, and chips carry no `aria-pressed`.

## Anatomy
As today; each chip gains its own press.

## Variants
None.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `onPick` | `(paint: 'fill' or 'stroke') => void` | none | a chip's press; with it, a chip no longer swaps, and carries `aria-pressed` (true for `activePaint`) |

## Styling
Unchanged. fxr's stroke chip as a 4 px ring and its 20 size are fxr's look; KOL's chips stand.

## States & interactions
chip: rest, hover, active (front), focus. Swap and clear as now.

## Dependencies
ColorSwatch (as now).

## Recreation notes
- Without `onPick` nothing changes (every chip swaps), so no consumer moves.
- Acceptance: `<SwatchStack variant="compact" activePaint="fill" onPick={fn}>`; pressing the stroke chip calls `fn('stroke')` and not `onSwap`.

## Built

2026-12-03, kol-component 0.396.0 / kol-theme 0.241.0 (unpublished). SwatchStack `onPick(paint)` on both forms; with it a chip picks and carries `aria-pressed`, the arrow still swaps. Checked: pressing the stroke chip set activePaint stroke, aria-pressed stroke=true, onSwap not called.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

SwatchStack onPick on both forms: a chip press picks its paint with aria-pressed; the arrow still swaps. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

