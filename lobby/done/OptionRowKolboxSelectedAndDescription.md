---
component: OptionRow
source: kol-fxr/src/editor/ui/HomeRail.jsx#L100-L118
staged: 2026-12-03
status: draft
deps: [OptionRow, IconLoader]
---

# OptionRowKolboxSelectedAndDescription

Two asks on `OptionRow`: its look under the kolbox theme (the 24 row, the UI text, a selected look that is not the white fill), and a second line under the label. From kol-fxr plan 90 § 1.3 (gaps 7 and 17); his answer: the two-line row stands.

## Purpose
fxr's rails and windows draw five hand-made selectable lists and one two-line list (Home's search panel: a file's name over its folder and age). `OptionRow` is the part for them, but its kolbox look and its second line are missing.

## Why (fxr places)
Selectable rows (gap 7):
- `src/editor/shell/properties/Styles.jsx:21-28` StyleRow: 24 (`--kol-kolbox-ctl`), padding-left 16, gap 8, text 11 / 15, hover the field; picked: the accent ink only.
- `src/editor/shell/windows/WindowLayerEffects.jsx:97-99`: 24, `role="option" aria-selected`; the cursor row the field fill and the ink, others muted, the ink on hover.
- `src/editor/shell/windows/WindowMediaPicker.jsx:100-106`: the phone list, 56 tall, gap 12, picked `bg-accent-tint` with the accent ink.
- `src/editor/ui/PopoverPaint.jsx:209-213`: 24, padding 8, a 16 swatch, `aria-pressed`, hover the field.
- `src/typelab/RailSections.jsx:133`: 28, the active row `--fxr-accent-selected` (#394360 dark, #e5f4ff light) with its on-ink.
Two-line row (gap 17):
- `src/editor/ui/HomeRail.jsx:77` and `:110-116`: rows 40 tall (a file 48), padding 13, gap 16, a 16 glyph box, text 11 / 16 in the ink; the second line 11 / 16 muted (oq-64), its two parts (folder, "Edited <age>") 6 apart.

## KOL today (0.395.0, `packages/component/src/molecules/OptionRow.jsx`)
- Lines 38-44: heights on the default ladder only (22, 26, 32, 40), type mono 12 or 14 (`ROW_TYPE`), padding 16.
- Lines 50-54: `selected` exists and draws the tone's pressed fill (white in dark), `active` the tone fill, `trail` oq-08. So the state is there; its kolbox look is not.
- Lines 80-93: one line; `hint` sits beside the label on its baseline, right-aligned. No line under the label.
- No kolbox rule for the row in kol-theme.

## Anatomy
```
OptionRow
  leading | icon
  text column
    label
    description   (new, under the label)
  hint (beside, as now)
  trailing
```

## Variants
None new. The kolbox look is the theme's (`data-theme-variant="kolbox"`), as Menu's rows are.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `description` | ReactNode | none | a second line under the label, muted, truncating |

## Styling
- Under kolbox: height 24 at `xs` (`--kol-ctl`, as the menu rows), the UI text 11 / 16 sans, radius 4, padding 8; hover the field (`--kol-ui-field`); `active` the field and the ink; muted rows oq-64.
- Selected under kolbox, decided for review: the accent tint ground (`--kol-accent-tint`) with the accent ink, as fxr's media picker; it replaces fxr's text-accent-only and `--fxr-accent-selected` variants (fxr literals).
- `description`: 11 / 16 muted (oq-64), under the label with no gap; a row with one grows to 40 at `lg`, matching Figma's 48 file row only if the DS adds a rung, so 48 is decided for review (fxr's `h-12`).
- Drop on recreation: every `text-help`, `text-label`, `bg-hover`, `h-(--kol-kolbox-ctl)`, `--fxr-accent-selected` in the places above.

## States & interactions
rest, hover, active (cursor), selected, disabled, as today; kolbox paints them as above. Focus the accent 1 px inset.

## Dependencies
`IconLoader`.

## Recreation notes
- `hint` stays beside the label; `description` is the new line under it (the review's "hint sits beside it").
- Acceptance: under kolbox, `<OptionRow size="xs" label="Fill" selected>` measures 24 with the accent tint behind and the accent ink; `<OptionRow label="Poster" description="Drafts, Edited 2h ago">` draws two lines, the second muted.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0, extended (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch2-fxr-plan90/`.
- Files: `packages/component/src/molecules/OptionRow.jsx` (`description`; the row's xs height, padding, inks and fills read `--kol-option-row-*` before what it always drew; the type is the row's own rule `.kol-option-row-type` when no `type` is passed), `packages/theme/kol-components-molecules.css` (that rule; kolbox 24, 8 in, the UI text, the ink, muted oq-64, the field on hover and active, selected `--kol-accent-tint` with `--kol-accent-primary`), `showcase/src/previews/OptionRow.jsx`, the component changelog.
- Measured under kolbox: `<OptionRow size="xs" label="Fill" selected>` 24 tall, the accent tint behind, the accent ink; `<OptionRow label="Poster" description="Drafts, Edited 2h ago">` two lines, the second oq-64. The default theme draws as before.
- Decided for review: selected is the accent tint with the accent ink; no 48 rung, a two-line row grows on its own (38 at md); `hint` keeps its mono 12 in every theme (not asked). No theme-named variant or class: kolbox only sets values.
- OptionRow has no row in the inventory, so there was none to update.

## Amended 2026-12-03: gap 23, the side padding and type (from fxr's swap pass, plan 90 § 2.1)
fxr's swap pass tried four rows on `OptionRow` and kept them as a gap: KOL pads 16 a side in mono (`OptionRow.jsx:44, 80`: `px-4` and `ROW_TYPE` mono 12 or 14), fxr's sit at 0 or 8 in sans.
- `src/editor/labs/Params.jsx:374-378`: expression examples, 24 tall, padding 8, gap 8; the code mono (`text-value`) in the ink, its description 11 / 15 muted at the right (this is `hint`'s place).
- `src/editor/shell/properties/Styles.jsx:21-28`: padding-left 16, right 0 (the edit button follows outside), sans 11 / 15.
- `src/editor/ui/HomeRail.jsx:91-96` (a search filter): 40 tall, padding 8, gap 12; a 24 chip on the field (the filter's label, 11 / 16) then the hint 11 / 16 muted, spread apart.
- `src/editor/ui/HomeRail.jsx:77, 104` (a recent search): 40 tall, padding 13, a 16 glyph box, gap 16, the text 11 / 16; inside the panel's 8 that puts the text 53 in from the panel's edge, as Figma measures (plan 90's table).
Ask, added to the kolbox look above: under kolbox the row's side padding is 8 (the menu row's `--kol-menu-row-px`) and its type the UI text, sans; a row that needs another inset sets it with a utility at the call site. Acceptance added: under kolbox, `<OptionRow size="xs" label="sin(t)" hint="wave">` measures padding 8 each side, label font-family the sans.

## Built (amendment)

2026-12-03. Already met by 0.396.0's kolbox values (`--kol-option-row-px` 8, the UI sans); nothing changed. Checked under kolbox, light and dark: padding 8 each side, font Inter. The hint stays mono.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

OptionRow description; the row reads --kol-option-row-* and kolbox sets 24 at xs, 8 in each side, the UI sans, selected the accent tint with accent ink. The amendment needed no change: 8 and the sans measure as asked on this version. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

