# RowWeightRenameListRow → kol-fxr

**Filed:** 2026-12-05 → **kol-fxr**
**Entry:** `~/dev/projects/kol-fxr/lobby/inbox/RowWeightRenameListRow.md`
**Ledger:** `~/dev/projects/kol-fxr/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` by its repo, 2026-12-05, kol-theme 0.252.0 (read from its ledger 2026-12-15)

## Why it went there
kol-theme 0.252.0 (BREAKING) makes `--kol-ui-row-weight` the `row` role's weight (400) and moves the list row weight to `--kol-ui-list-row-weight` (450 in kolbox dark). fxr reads the old name in four TreeRows (`src/typelab/LayersPanel.jsx:34`, `src/editor/ui/RailInserts.jsx:22`, `src/editor/shell/layers/LayersList.jsx:116`, `src/deck/RailDeckInserts.jsx:40`); the swap is fxr's code. The ticket also lists, as information, the icons that draw differently in kol-icons 0.78.0. Filed for plan-2026-12-05-closing-type-float-tickets W5.1.

## What stays here
Nothing. The publish is the user's step.

**Remainder here:** none
