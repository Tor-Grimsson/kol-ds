---
component: Input
source: kol-fxr/src/editor/ui/HomeRail.jsx#L86-L87
staged: 2026-12-03
status: draft
deps: [Input]
---

# InputIconGapAndBareVariant

Two asks on `Input`: the kolbox `md` field with `iconLeft` takes Figma's spacing by default (glyph 8 in, 10 to the text), and a `bare` variant with no chrome that sizes to its text, for rename in place. From kol-fxr plan 90 § 1.3 (gaps 10 and 9); his answers: *"the icon gap is Input's default, not a prop"*; the bare input stands.

## Purpose
Home's search fields need Figma's gap without overrides. Three places rename or edit a value inside a row or a label, where a field's ground and padding would break the row.

## Why (fxr places)
Icon gap (gap 10):
- `src/editor/ui/HomeRail.jsx:174` (the rail's search) and `:86` (the search panel's own field): `Input size="md" iconLeft="search" className="gap-2.5! pl-2!"`. Figma (plan 90 table): search 32 tall, 8 from the rail's edges; the glyph and the text 10 apart.
Bare (gap 9):
- `src/editor/compose/FrameChrome.jsx:100-106`: a plain `<input>` for the frame's name over the canvas, `size={Math.max(6, label.length + 2)}`, selects on focus.
- `src/editor/shell/layers/LayersList.jsx:88-94`: the layer name, a plain `<input>` inside the row's own 24 field (`bg-field`, the lead glyph kept), selects on focus, commits on blur.
- `src/editor/shell/frame/TimelineDock.jsx:30-40` (TimeCell): `field-sizing-content bg-transparent outline-none`, mono 12 in the ink, its unit muted 2 after, commits on blur or Enter.

## KOL today (0.395.0)
- `packages/theme/kol-components-atoms.css:2048-2053`: kolbox `md` is 32 tall, `--kol-input-px: 8px`, `--kol-input-gap: 8px`; with a leading icon `--kol-input-px: 4px`. So the glyph sits 4 in and 8 from the text, against Figma's 8 and 10.
- `packages/component/src/atoms/Input.jsx:22, 168, 242`: `hug` sizes the value to its text (`field-sizing-content`), and `onCommit` gives Enter, blur and Escape (lines 27-40); the press selects the whole value. The chrome (ground, padding, height, radius) is always drawn: no variant drops it. The variants are unset, filled, outline, property (lines 8-48).
- `lobby/outbox/KolboxInputPlainTextField` (closed 2026-11-28, kol-component 0.382.0) gave md without an icon its 8; with the icon it left 4, and fxr kept `pl-2! gap-2.5!`.

## Anatomy
Input as it is. `bare`: the inner `<input>` alone (plus `unit` after it), no shell ground, padding, height or radius.

## Variants
- `variant="bare"`: no chrome; hugs its text; inherits the row's type and ink unless `text` or the theme sets them.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `variant` | adds `'bare'` | unset | no chrome, sizes to its text |

## Styling
- kolbox `md` with `iconLeft`: padding-left 8, gap 10 (line 2053 changes from `--kol-input-px: 4px`; the right padding stays 8).
- `bare`: transparent, no padding, no fixed height, `field-sizing-content` with a min width the DS sets (fxr's frame name: at least 6 characters); the focus line the accent 1 px under kolbox, or none when the row draws the field (LayersList's 24 field). Decided for review: a `bare` field draws no focus line; the host row shows the editing state.
- Drop on recreation: `gap-2.5! pl-2!`, the raw `<input>` classes above.

## States & interactions
`bare`: focus selects all (as every Input), Enter or blur commits through `onCommit`, Escape restores.

## Dependencies
None.

## Recreation notes
- Acceptance: under kolbox, `<Input size="md" iconLeft="search">` has its glyph's left 8 from the field's left and the text 10 after the glyph's box; `<Input variant="bare" hug value="Frame 1">` has no background, no padding, and its width tracks its text.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0 (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch-fxr-plan90/`.
- Files: `packages/component/src/atoms/Input.jsx` (`variant="bare"`), `packages/theme/kol-components-atoms.css` (kolbox md with a glyph: `--kol-input-gap: 10px`, the 4 in override gone so it is 8 both sides), `showcase/src/previews/Input.jsx`, `showcase/src/docs/components/Input.mdx`, the inventory.
- Measured under kolbox: `<Input size="md" iconLeft="search">` glyph 8 from the left, the text 10 after the glyph's box; `<Input variant="bare" hug value="Frame 1">` no background, no padding, width 60 then 180 as the text grew.
- Decided for review: a bare field draws no focus line; its minimum width is 6 characters (fxr's frame name); the right padding beside a glyph is now 8 (it was 4, not 8 as the ticket read).

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

Input variant="bare" (no chrome, as wide as its text, 6 characters at least); kolbox md with a glyph is 8 in and 10 to the text. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

