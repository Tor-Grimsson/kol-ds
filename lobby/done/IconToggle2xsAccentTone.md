---
component: IconToggle
source: kol-fxr/src/editor/shell/layers/LayersList.jsx#L39-L52
staged: 2026-12-03
status: draft
deps: [IconToggle, Tooltip]
---

# IconToggle2xsAccentTone

A 20 rung with a 12 glyph on `IconToggle`, and the accent as its on ink. From kol-fxr plan 90 § 1.3 (gap 8); his answer: *"the 20 toggle is a size and an on-ink"*.

## Purpose
The layer list's and the timeline's eye and lock toggles: 20 square in a 24 row, a 12 glyph, muted off, the accent on, the field fill on hover.

## Why (fxr places)
- `src/editor/shell/layers/LayersList.jsx:39-52` (Toggle): `size-5 rounded-control`, `Icon size={12}`, `text-muted` off, `text-accent` on, `hover:bg-field hover:text-text`; unpinned toggles hidden until the row hovers (`opacity-0 group-hover/row:opacity-100`, fxr's to keep).
- `src/editor/shell/frame/TimelineDock.jsx:48-60` (RowToggle): the same 20, radius 4, 12 glyph, muted, accent on, hover the field and the ink.

## KOL today (0.395.0)
- `packages/component/src/atoms/IconToggle.jsx:17-19, 28, 47`: sizes `xs` 22, `sm` 26, `md` 32; `tone` default or `danger`.
- `packages/theme/kol-components-atoms.css:1402-1425`: on ink oq-96, off oq-32, off-hover oq-64; no ground on hover (IconToggle has no fill by its header, lines 12-15).

## Anatomy
The button and its glyph, as now.

## Variants
`tone="accent"`: the on ink the accent.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `size` | adds `'2xs'` | `'sm'` | 20 square, 12 glyph (`2xs` as OriginPicker names its rung below xs, `atoms/OriginPicker.jsx:43`) |
| `tone` | adds `'accent'` | `'default'` | on ink `--kol-accent-primary` |

## Styling
- `2xs`: 20 by 20, the glyph 12, radius 4.
- `tone="accent"` on: `--kol-accent-primary`. Off: kolbox muted (oq-64).
- Hover: fxr draws the field fill (`--kol-ui-field`) and the ink. IconToggle has no ground by law; decided for review: under kolbox, the hover fill at `2xs` only, or the ink step alone if the DS keeps the law.
- Drop on recreation: `size-5`, `rounded-control`, `text-muted`, `text-accent`, `bg-field`.

## States & interactions
off, off-hover, on, on-hover, disabled, focus (the accent 1 px under kolbox).

## Dependencies
Tooltip (as now).

## Recreation notes
- Acceptance: `<IconToggle size="2xs" tone="accent" pressed icon="eye-on" label="Hide">` measures 20 by 20, its svg 12, its colour the accent primary.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0, extended (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch2-fxr-plan90/`.
- Files: `packages/component/src/atoms/IconToggle.jsx` (`size="2xs"`, `tone="accent"`), `packages/theme/kol-components-atoms.css` (`.kol-icon-toggle-2xs` 20, `.kol-icon-toggle-accent`; the off inks and focus line read `--kol-icon-toggle-*`, kolbox oq-64 off, the ink on hover, the accent's 1px focus line 1 out), `showcase/src/previews/IconToggle.jsx`, `showcase/src/docs/components/IconToggle.mdx`, the inventory.
- Measured: `<IconToggle size="2xs" tone="accent" pressed icon=... label=...>` 20 by 20, svg 12, its colour equal to `--kol-accent-primary` in kolbox light and dark.
- Decided for review: IconToggle keeps its no-ground law, so hover is the ink step alone, no field fill. 20 is a literal: no height token owns 20 in 09-sizes (Avatar xs is the same literal).

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

IconToggle size="2xs" (20, glyph 12) and tone="accent"; kolbox off in oq-64 with a 1px accent focus line. No ground on hover, by IconToggle law. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

