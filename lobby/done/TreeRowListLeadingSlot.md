# TreeRowListLeadingSlot — TreeRow (list): room before the name, and the active weight

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/091-ticket-6-treerow-and-section-title.png`
**How each row was checked, 2026-12-04:** "KOL" was measured in fxr's built app with fxr's patches removed (scripts `kol.mjs` and `kol2.mjs` in `~/dev/projects/kol-fxr/_local/tmp/046-tickets-for-review/`). "Figma" was read from Figma's own page in Chrome (computed styles). A row checked any other way says so.

## What is asked
A request for a feature. There is no Figma reference; this is the Type screen's Layers list, after Glyphs.

| Thing | KOL, measured | fxr wants |
|---|---|---|
| Space before the name for a control (the eye) | none: the name starts at the row's left edge | a leading slot, the name 28 in |
| The active row's name | weight 550 | weight 450 |

## Already right in KOL
The row is 24 high. fxr's forced `h-6` does nothing and goes.

## What fxr patches today
`kol-fxr/src/typelab/LayersPanel.jsx`: `pl-7` and two weight variables on the row.

## Done when
- [ ] TreeRow `list` takes a leading control; fxr's forced classes are deleted.

## Build note 2026-12-04
State 🟠 `addressed`: built in kol-ds-ui, code only, not published (kol-component).
- Leading slot: built. `TreeRow list leading={...}` draws the control beside the row's button (never inside it: a button in a button), 4 in, the name 28 in. Measured on the showcase's TreeRow page (list, kolbox, dark and light): row 24, the 20 eye at 4, the name at 28, the eye outside the button. `className` and other props stay on the button, so fxr's `onClick` and `onDoubleClick` keep working; `pl-7!`, `h-6!` and the absolute span in `LayersPanel.jsx` can go on that bump.
- Active weight 450: not built. The active list row's 550 is the rule measured from Figma's selected page (plan-2026-11-23 W2); making it 450 for every list row breaks that, and the type lab's list has no Figma reference. The seam already exists: `--kol-tree-row-title-weight`, which fxr sets. Left for his ruling.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-component 0.405.0**, confirmed on the registry 2026-12-05. `TreeRow list leading`: the control beside the row's button, never inside it, 4 in, the name 28 in (the Done when line). In the kol-component 0.405.0 changelog. The active weight 450 was not built: the list row's 550 is Figma's, and fxr already sets `--kol-tree-row-title-weight`; that is a ruling, not a build. The 450 active weight was ruled "no" by him on 2026-12-04 (relayed by the main thread).

**Remainder in kol-fxr:** bump kol-component 0.405.0; pass `leading` and delete `pl-7!`, `h-6!` and the absolute span in `LayersPanel.jsx`. The weight variable that row reads is renamed in its own ticket, `RowWeightRenameListRow`.
