---
component: Button
source: kol-fxr/src/editor/shell/properties/Sections.jsx#L130-L140
staged: 2026-12-03
status: draft
deps: [Button, FieldPair]
---

# ButtonFieldVariant

A button that looks like a field and opens a popover: the paint, effect and style rows of the properties rail. From kol-fxr plan 90 § 1.3 (gap 6); his answer: the field-looking button stands.

## Purpose
In Figma's properties rail a fill, an effect or a style is one row: a field-shaped button with a swatch or glyph and the name; a press opens its picker. fxr draws it five times by hand in `FieldPair`'s first slot.

## Why (fxr places)
- `src/editor/shell/properties/Sections.jsx:136-140` (PaintField), `src/editor/shell/Properties.jsx:106-112` (an effect) and `:1047-1050` (the fill), `src/editor/shell/properties/Canvas.jsx:265-268` (an effect), `src/editor/shell/properties/Styles.jsx:107-111` (a style).
- Each: `flex h-control min-w-0 flex-1 items-center gap-2 rounded-control bg-field pr-2 pl-1.5 text-left text-help`; leading a 16 swatch (radius 2, the paint as background) or a glyph in oq-64; the label truncating; lit (`aria-pressed` or `aria-expanded`) a 1 px accent line inside (`outline-1 -outline-offset-1 outline-accent`); a hidden or off paint in oq-64 (`text-muted`), else the ink.

## KOL today (0.395.0)
- `packages/component/src/atoms/Button.jsx:12-13, 128`: variants accent, danger, nav, tab, tab-filled, bare plus the tone aliases; none draws a field. `iconComponent` as a node drops a swatch where the glyph goes (line 167).
- `molecules/FieldPair.jsx` header: `first` takes any node; the pair draws nothing itself.
- `atoms/ValueField.jsx:9-17`: a value in a field, not a button. `molecules/ColorField.jsx` opens the colour picker from a hex field, a different row.

## Anatomy
```
button (the field)
  leading   (swatch or glyph: iconLeft or iconComponent node)
  label     (truncates)
  note      (optional, muted, right)
```

## Variants
`variant="field"`.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `variant` | adds `'field'` | unset | the field look |
| `pressed` | boolean | | the lit look (its popover open); `aria-expanded` passes through |
| `muted` | boolean | false | the off look (hidden paint), label in oq-64 |

## Styling
- Under kolbox: 24 (`--kol-ctl`), the field ground (`--kol-ui-field`), radius 4, padding left 6 and right 8, gap 8, the UI text 11 / 15 or 16, left-aligned, fills its cell.
- Leading 16 box; a swatch node is the caller's.
- Lit: a 1 px accent line inside.
- Drop on recreation: the raw classes above, `text-help`, `text-muted`.

## States & interactions
rest, hover (decided for review: the strong field, as kolbox's secondary), lit, muted, disabled, focus (the accent 1 px inside).

## Dependencies
FieldPair (the slot it sits in).

## Recreation notes
- A `note` slot is in the review's ask ("a note") but no fxr place passes one today; leave it out unless the DS sees a use. Decided for review.
- Acceptance: `<Button variant="field" iconComponent={<Swatch/>} pressed>Linear</Button>` under kolbox measures 24 tall, left padding 6, with a 1 px accent line inside.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0 (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch-fxr-plan90/`.
- Files: `packages/component/src/atoms/Button.jsx` (`variant="field"`, `muted`; an `iconComponent` node is the field's leading swatch with no icon name), `packages/theme/kol-components-atoms.css` (`.kol-btn-field`, `.kol-btn-muted`; kolbox `--kol-btn-field-bg` the field, `-hover-bg` the strong field, `-pl` 6, `-pr` 8), `showcase/src/previews/Button.jsx`, `showcase/src/docs/components/Button.mdx`, the inventory.
- Measured: under kolbox `<Button variant="field" iconComponent={swatch} pressed>Linear</Button>` is 24 tall, 6 in on the left, a 1px accent outline inside (offset -1); in the default theme it keeps the md rung's 32.
- Decided for review: hover the strong field; no `note` slot (no place passes one); the default theme's field is the secondary surface with the rung's own padding.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

Button variant="field" and muted. Under kolbox 24 tall, 6 in, a 1px accent line inside when pressed or expanded. No note slot. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

