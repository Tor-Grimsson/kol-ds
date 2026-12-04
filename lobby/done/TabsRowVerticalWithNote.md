---
component: TabsRow
source: kol-fxr/src/editor/shell/windows/WindowFrame.jsx#L11-L40
staged: 2026-12-03
status: draft
deps: [TabsRow]
---

# TabsRowVerticalWithNote

A vertical `TabsRow` whose tab carries a state line under its label. From kol-fxr plan 90 § 1.3 (gap 12).

## Purpose
fxr's generator window (and the colour and Motion windows that share its frame) lists its steps down the left: each step a tab with its name and, under it, the step's current state ("3 colours", "Off"). Arrow up and down move between them.

## Why (fxr places)
- `src/editor/shell/windows/WindowFrame.jsx:11-40` (Steps): a `nav` on the ground, padding 8 at the sides, 20 top, 16 bottom; a title "Steps" 11 / 15 muted uppercase (the caller's); `role="tablist" aria-orientation="vertical"`, tabs 6 apart (`gap-1.5`), ArrowUp and ArrowDown move and focus (roving `tabIndex`).
- Each tab (`:28-35`): padding 12 by 8, radius 4, label 11 / 16 in the ink, the state line under it 11 / 15 muted, 4 apart; lit the field fill and a 2 by 18 accent bar, round, at the tab's left edge, centred; others the hover wash.

## KOL today (0.395.0, `packages/component/src/molecules/TabsRow.jsx`)
- Line 151: props include `variant` (underline, chip, text, stacked, track), `size`, `placement`, `overflow`; no orientation. Tabs are `[{ id, label }]` (line 23).
- Lines 101, 184, 445: every tablist is `flex items-center` or `items-stretch` in a row; no `aria-orientation`, the keys are left and right.
- `organisms/ToolPalette.jsx` uses `orientation="vertical"` as KOL's word for the same switch.

## Anatomy
```
tablist (vertical)
  tab
    accent bar (lit only)
    label
    note        (optional, under the label)
```

## Variants
`orientation="vertical"`, for one look (decided for review: `chip`, the lit tab on its ground); others unchanged.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `orientation` | `'horizontal'` or `'vertical'` | `'horizontal'` | the column, `aria-orientation`, up and down keys |
| tab `note` | ReactNode | none | the line under the label |

## Styling
- Vertical tab: padding 12 by 8, radius 4, 6 apart; label the UI text in the ink; note 11 / 15 muted (oq-64), 4 under.
- Lit: the field ground (`--kol-ui-field` in kolbox) and a 2 by 18 accent bar, fully round, at the left edge, vertically centred.
- Drop on recreation: `bg-field`, `bg-hover`, `text-help`, `text-label`.

## States & interactions
rest, hover, lit, focus (the accent 1 px); ArrowUp and ArrowDown move the lit tab and focus it, wrapping.

## Dependencies
None.

## Recreation notes
- The "Steps" heading is the caller's; the part is the list.
- Acceptance: `<TabsRow orientation="vertical" tabs={[{ id: 'a', label: 'Colours', note: '3 colours' }]} value="a">` renders `aria-orientation="vertical"`, the note under the label, the lit tab with a 2 by 18 accent bar at its left.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0, extended (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch2-fxr-plan90/`.
- Files: `packages/component/src/molecules/TabsRow.jsx` (`orientation="vertical"`, a tab's `note`), `packages/theme/kol-components-molecules.css` (`.kol-tabs-vertical-tab`, `-bar`, `-label`, `-note`), `showcase/src/previews/TabsRow.jsx` (variant `vertical`), `showcase/src/docs/components/TabsRow.mdx`, the inventory.
- Measured under kolbox: `aria-orientation="vertical"`; the note 4 under the label; the lit tab on the field with a 2 by 18 accent bar, flush with its left edge and centred; ArrowDown moved and focused the next tab.
- Decided for review: vertical is one look whatever `variant` (the ticket's `chip`); lit is `--kol-ui-field` (oq-08 where a theme sets none), hover oq-04; tabs 12 by 8 in, 6 apart.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

TabsRow orientation="vertical" and a tab note; up and down keys; the lit tab on the field with a 2 by 18 accent bar. One look whatever the variant. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

