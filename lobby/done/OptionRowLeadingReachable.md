---
component: OptionRow
source: kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx#L97
staged: 2026-12-03
status: draft
deps: [OptionRow]
---

# OptionRowLeadingReachable

`OptionRow`: a `leading` a screen reader can reach, a 28 rung, a 56 rung with a 40 picture, a focus line (plan 90 gap 7, three rows did not fit). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
Three of fxr's list rows hold a live control or a named mark at their head, or a height OptionRow has no rung for.

## KOL today
`leading` is wrapped in `aria-hidden="true"` (`OptionRow.jsx:92`): the effect row's on and off `ToggleCheckbox` and the layer mark's name ("Drawn outline", "Live stroke") would be hidden. Rungs: sm 26, md 54 with a description, lg 62. No focus line of its own (the paint popover's row lost fxr's accent outline).

## The ask
`leading` not hidden when it holds a control or a named mark (a `leadingLabelled` prop, or never hide it); a 28 rung (the type lab's layer rows, which also double-press to rename); a 56 row with a 40 picture (the media picker's phone list); the accent 1 px focus line under kolbox. Places: `src/editor/shell/windows/WindowLayerEffects.jsx:97`, `src/typelab/RailSections.jsx:133`, `src/editor/shell/windows/WindowMediaPicker.jsx:100`.

## Why
A swap never takes a control away from a screen reader.

## Recreation notes
- Acceptance: A `ToggleCheckbox` passed as `leading` is reached by Tab and read by a screen reader.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.402.0, kol-theme 0.246.0. `leadingLabelled` keeps `leading` out of aria-hidden; `height` (px, wins over `size`) gives the 28 and 56 rows (a 40 picture as `leading`); `.kol-option-row:focus-visible` draws a 1px line inside in `--kol-option-row-focus` (kolbox the accent), else the focus ring. Measured: a `ToggleCheckbox` passed as `leading` with `leadingLabelled` has no aria-hidden ancestor and is reached by Tab; rows 28 and 56; the focus line 1px in the accent under kolbox.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.402.0

OptionRow leadingLabelled (the leading is reachable and not aria-hidden), height 28 and 56, a 1px focus line in the accent. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.402.0 and kol-theme 0.246.0.

