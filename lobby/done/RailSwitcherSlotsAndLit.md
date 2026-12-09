---
component: RailSwitcher
source: kol-fxr/src/editor/nav/RailSwitcher.jsx
staged: 2026-12-09
status: draft
deps: [RailSwitcher]
---

# RailSwitcherSlotsAndLit

`RailSwitcher`: the tools slot (`SwitcherTools`), the row's element in `onSelect`, tooltip placement and shortcut, the lit tile's colours. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `RailSwitcher` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
KOL's switcher has one look and no tools slot or export. `onSelect(row)` gets no element (`organisms/RailSwitcher.jsx:42`). The row's Tooltip has no placement or shortcut (`:40`). The lit tile is the field fill with the text ink (`:44`, `:56`).

## fxr's copy
fxr's copy: (1) exports `SwitcherTools`, drawn in a `[data-switcher-tools]` slot (`src/editor/nav/RailSwitcher.jsx:55`, `:65-76`), used by `src/typelab/TypeScreen.jsx:951`, `src/editor/ui/LeftRail.jsx:105` and `src/deck/DeckScreen.jsx:420`. (2) Calls `onSelect(row, el)` (`:34`); `src/editor/KolboxView.jsx:117` anchors the Home leave menu on `el`. (3) The row's Tooltip is `placement="right"` with `shortcut={row.shortcut}` (`:31`); LeftRail passes a shortcut. (4) The lit tile is `--kol-ui-selected` with the glyph in `--kol-ui-selected-ink` (`:24-25`), as Home's rail and every selected row now (his ruling today: selected is one look at every size). The hover is fg-04 in fxr, the field in KOL; with KOL's one row hover (your ruling on NavRow) that difference is not part of this ticket.

## Done when
fxr imports `RailSwitcher` and `SwitcherTools` from KOL. `onSelect` receives the row's element. The tooltip shows at the right with the row's shortcut. The lit tile measures #394360 with #7cc4f8 glyph on dark (kolbox).

## Return
fxr imports `RailSwitcher` from KOL at that version and retires `src/editor/nav/RailSwitcher.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.418.0

The lit tile is `--kol-ui-selected` with its ink, tooltips open right with `shortcut`, `onSelect(row, element)`, `SwitcherTools` exported. fxr measured #394360 with a #7cc4f8 glyph, the tooltip at x 54.

**Remainder here:** none
