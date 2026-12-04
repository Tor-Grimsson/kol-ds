---
component: Input
source: kol-fxr/src/editor/shell/frame/TimelineDock.jsx#L32
staged: 2026-12-03
status: draft
deps: [Input]
---

# InputBareNarrowAndUnit

`Input variant="bare"`: no 6 character floor when asked, and a unit in the field's own type (plan 90 gap 9, the timeline's time cells did not fit). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
The timeline's time cells are bare fields holding one or two digits each, with a unit after.

## KOL today
Bare has `min-w-[6ch]` in `Input.jsx`, so a one-digit seconds cell widens by about 5 characters. The `unit` slot draws `text-meta`, the cell is mono 12.

## The ask
A way to drop the floor (a `minChars` prop, default 6); the unit inheriting the field's type under bare.

## Why
No `!` overrides on a KOL control.

## Recreation notes
- Acceptance: `<Input variant="bare" minChars={1} value="7" unit="s">` is as wide as "7" and its unit is in the field's type.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.401.0. `Input` takes `minChars` (default 6), the bare floor as `min-width: <n>ch`; under bare the unit drops `text-meta` and takes the value's type and ink. Measured: `variant="bare" minChars={1} value="7" unit="s"` is 10px wide (one character) and the unit's family, size and color equal the field's, all four themes.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.401.0

Input minChars (default 6): variant="bare" minChars={1} is one character wide; the unit takes the field font, size and color. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.401.0 and kol-theme 0.245.0.

