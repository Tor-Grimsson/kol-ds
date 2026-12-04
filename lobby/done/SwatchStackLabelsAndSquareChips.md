---
component: SwatchStack
source: kol-fxr/src/editor/shell/windows/WindowColor.jsx#L39
staged: 2026-12-03
status: draft
deps: [SwatchStack]
---

# SwatchStackLabelsAndSquareChips

`SwatchStack`: its four names as props; kolbox's 20 square chips, the stroke a 4 px ring, a checker for none (plan 90 gap 14, the return did not fit). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
The colour window picks fill or stroke by a chip press. `onPick` shipped; the names and the look do not match fxr's.

## KOL today
The chips are named "Fill color", "Stroke color", "Swap colors", "Clear color", fixed. They are 16 round, the stroke a solid chip.

## The ask
Label props for the four (fxr's: "Fill", "Stroke", "Swap fill and stroke", "None"). Under kolbox: chips 20 square, the stroke drawn as a 4 px ring, no colour drawn as a checker.

## Why
A swap never changes user-facing text.

## Recreation notes
- Acceptance: With fxr's four labels passed, each control reads fxr's word; under kolbox a chip measures 20 by 20.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.402.0, kol-theme 0.246.0. `fillLabel`, `strokeLabel`, `swapLabel`, `clearLabel` on every variant (defaults as before). compact (16 round) is in use under kolbox, so the look ships beside it as `variant="square"`: 20 square chips at 0 / 0 and 12 / 12 in the 32 cell, the stroke a 4px inset ring of its colour, a paint with no colour a checker, kolbox's line. Measured with fxr's labels: the controls read Fill, Stroke, Swap fill and stroke, None; a chip 20 by 20; the checker drawn after None. All four themes.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.402.0

SwatchStack fillLabel, strokeLabel, swapLabel, clearLabel; the 20 square chips ship as variant="square" beside compact (the stroke a 4px ring, a checker for none). Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.402.0 and kol-theme 0.246.0.

