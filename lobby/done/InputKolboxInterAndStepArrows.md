# InputKolboxInterAndStepArrows — Input (kolbox, small): Inter, and step arrows

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/089-ticket-4-input.png`
**How each row was checked, 2026-12-04:** "KOL" was measured in fxr's built app with fxr's patches removed (scripts `kol.mjs` and `kol2.mjs` in `~/dev/projects/kol-fxr/_local/tmp/046-tickets-for-review/`). "Figma" was read from Figma's own page in Chrome (computed styles). A row checked any other way says so.

## What is asked

| # | Thing | KOL, measured | Reference |
|---|---|---|---|
| 1 | The value of a small kolbox Input | JetBrains Mono 12 / 16 at 400 | Figma, measured: Inter 11 / 16 at 450 (the X, Y and rotation fields) |
| 2 | Step arrows | none. The Input steps on the arrow keys (`Input.jsx`), but draws no arrows | no Figma reference. fxr's Type screen wants an up and a down arrow at the field's right end, after Glyphs. This is a request for a feature, not a match to Figma |

## Already right in KOL
The field is 24 high with corners 5 in both.

## What fxr patches today
1: `kol-fxr/src/editor/kolbox.css`, the `[data-rail="right"]` rules (five).
2: `kol-fxr/src/typelab/TransformationsPanel.jsx`, `StepField`: two icon Buttons forced to 10 high in the Input's right slot.

## Done when
- [ ] A small kolbox Input reads Inter 11 / 16 at 450 with no local rule.
- [ ] The Input can show step arrows; `StepField` is deleted.

## Build note 2026-12-04
Row 2 built in kol-ds-ui, code only, not published (needs kol-theme minor and kol-component minor). State 🟠 addressed.
Measured on the showcase preview (`Input?size=sm`, the `data-stepper` field, kolbox dark and light), script `_local/tmp/013-fxr-tickets-plan-94-menu-button-input/input.mjs`:
2. `Input stepper`: an up and a down arrow at the field's right end, each 16 by 10 with a 10 chevron on the field's 1px glyph line in oq-64 (the ink on hover), 8 from the end, inside the 24 field. Each is a press of the field's own arrow key: 110% up gave 111%, Shift down 101%, the commit through `onCommit`, focus not taken. Out of the tab order. Needs `onCommit`, as the keys do. With it `StepField` reduces to `<Input size="sm" stepper value onCommit />`; its `step` other than 1 is not carried (the keys step by 1 and 10).
1. Not built, the docs rule otherwise: a value in a field is the ui set's `value` role, JetBrains Mono 12 / 16 at 400 (`docs/documentation/01-foundations/15-type-ramp.md`, ui set; `kol-type-ui-classes.css`), which the kolbox small field draws. Inter 11 / 16 at 450 is the `label` and `row` voice. Making values sans is a type ruling for him, not a field change. Today a caller can pass `text` for the sans 11 / 16 (its weight inherited), which is not the same claim.
Files: `packages/component/src/atoms/Input.jsx`, `packages/theme/kol-components-atoms.css` (`.kol-input-step-btn`), `showcase/src/previews/Input.jsx`, the inventory row.

## Build note 2026-12-05
Row 1 built in kol-ds-ui on his ruling ("yes, for kolbox only. Figma's X, Y and rotation fields measure Inter 11/16 at 450 ... mono stays the value role everywhere else"), code only, not published (needs a kol-theme minor). State 🟠 addressed, both rows.
The ui type roles now read their values from variables (`--kol-ui-<role>-font`, `-text`, `-text-lh`, `-weight`, `-text-ls`), and kolbox's set gives the `value` role Inter (the theme's sans) 11 / 16 (T7) at 450; the kolbox xs and sm Input read the role, with no local rule.
Measured on the showcase preview (`Input?size=sm`, kolbox dark and light), scripts in `_local/tmp/016-ui-type-set/`: the small field's value was JetBrains Mono 12px / 16px at 400, now Inter 11px / 16px at 450, in both modes; the field stays 24 high. Every other theme unchanged (mono 12 / 16 at 400).
fxr's five `[data-rail="right"]` rules in `kol-fxr/src/editor/kolbox.css` can go once kol-theme is published.
Files: `packages/theme/kol-type-ui-classes.css`, `packages/theme/kol-components-atoms.css` (the kolbox xs and sm Input rule), the foundations docs `01-tokens.md`, `03-typography.md`, `15-type-ramp.md`.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.252.0 and kol-component 0.405.0**, confirmed on the registry 2026-12-05. Row 1: the kolbox `value` role is Inter 11 / 16 at 450 and the kolbox xs and sm Input read it, no local rule (kol-theme, the ui type roles as variables). Row 2: `Input stepper`, an up and a down arrow, each a press of the field's own arrow key (kol-component). Both in the changelogs.

**Remainder in kol-fxr:** bump kol-theme 0.252.0 and kol-component 0.405.0; delete the five `[data-rail="right"]` rules in `kolbox.css`; `StepField` in `TransformationsPanel.jsx` becomes `<Input size="sm" stepper value onCommit />` (a `step` other than 1 is not carried: the keys step by 1 and 10).
