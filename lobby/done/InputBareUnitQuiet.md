---
component: Input
source: kol-fxr/src/editor/shell/frame/TimelineDock.jsx#L29
staged: 2026-12-03
status: draft
deps: [Input]
---

# InputBareUnitQuiet

`Input variant="bare"`: the unit in the muted ink and 2 from the value when asked (the timeline's time cells changed look on the swap). From kol-fxr plan 90 § 4.9: what the 11 returns of 2026-12-03 did not fit, read on kol-component 0.402.0 and kol-theme 0.246.0.

## Purpose
The timeline's time cells read `0 s` and `0 ms`: the value in the ink, the unit muted, 2 apart.

## KOL today
Under bare (0.401.0) the unit takes the value's ink and sits against it: the cell reads `0s` all in white (measured: unit rgb(255,255,255), no gap). fxr asked for the unit in the field's type; its colour and gap were fxr's own and were lost on the swap.

## The ask
A way to keep the unit quiet under bare (a `unitTone="muted"`, or the unit in the meta ink by default with the field's type) and the 2 gap before it.

## Why
Every control in fxr is KOL's (his ruling, 2026-12-03); nothing is forced with overrides.

## Recreation notes
- Acceptance: `<Input variant="bare" minChars={1} value="7" unit="s">` asked quiet draws the unit in kolbox's muted ink, 2 after the value, in the field's family and size.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.403.0 (not yet published): `Input variant="bare"` takes `unitQuiet`, the unit in the affixes' muted ink (`--kol-input-affix-color`: unset fg-meta, kolbox oq-64) with a 2 margin after the value, in the value's family and size. Unset, the unit stays in the value's ink as 0.401.0 drew it (the showcase preview shows both). Measured on `<Input variant="bare" minChars={1} value="7" unit="s" unitQuiet>`: gap 2 in all four; unit kolbox dark rgb(178,178,178) against the value's rgb(250,250,250), kolbox light rgb(124,111,100), default the fg at 48; unit and value the same family and size.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.403.0

Input variant="bare" takes unitQuiet: the unit sits 2 after the value in the muted ink. The unit in the value ink stays the default. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.403.0 and kol-theme 0.247.0.

