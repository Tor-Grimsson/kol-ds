---
component: OptionRow
source: kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx#L97
staged: 2026-12-03
status: draft
deps: [OptionRow]
---

# OptionRowFitsControl24

`OptionRow`: a row 24 tall holding a 24 control (plan 90 gap 7, the layer effects row did not fit). From kol-fxr plan 90 § 4.9: what the 11 returns of 2026-12-03 did not fit, read on kol-component 0.402.0 and kol-theme 0.246.0.

## Purpose
The layer effects window lists effects in rows 24 tall, each led by an on and off `ToggleCheckbox` (24).

## KOL today
`OptionRow size="xs"` with a 24 control as `leading` is 30 tall (2 padding top and bottom, a 1px border each side); `height={24}` would still be 26 by the border. `leadingLabelled` (0.402.0) fits: the checkbox stays reachable.

## The ask
`height` as the row's whole height, border and padding inside it, so `height={24}` with a 24 control is 24.

## Why
Every control in fxr is KOL's (his ruling, 2026-12-03); nothing is forced with overrides.

## Recreation notes
- Acceptance: `<OptionRow height={24} leadingLabelled leading={<ToggleCheckbox … />}>` measures 24 tall.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.403.0 (not yet published): `height` sets the row's whole height (CSS `height`, border inside it), no longer its min height. Measured: `<OptionRow height={24} leadingLabelled leading={<ToggleCheckbox …/>}>` 24 tall in all four (kolbox's checkbox 24); the in-use 28 and 56 rows still measure 28 and 56, so no second variant.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.403.0

OptionRow height is the whole row with the border inside: height={24} measures 24; 28 and 56 unchanged. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.403.0 and kol-theme 0.247.0.

