---
component: ToolRailSlot
source: kol-fxr/src/editor/shell/frame/ToolRail.jsx#L25
staged: 2026-12-03
status: draft
deps: [ToolRailSlot]
---

# ToolRailSlotToComponent

`ToolRailSlot` exported from kol-component, as `Breadcrumb` was (plan 90 gap 4's dock slot; fxr has no kol-shell). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
The dock's tool slot: a 32 square tile, armed in the accent, lit in the field, its key in the tooltip.

## KOL today
kol-shell 0.137.0 ships `ToolRailSlot`, which covers it. fxr dropped kol-shell in plan 64 and imports kol-component alone.

## The ask
By the ruling that moved `Breadcrumb` (a control, not a frame): `ToolRailSlot` lives in kol-component and kol-shell re-exports it.

## Why
His ruling 2026-12-03 on `Breadcrumb`: a control belongs in kol-component.

## Recreation notes
- Acceptance: `import { ToolRailSlot } from '@kolkrabbi/kol-component'` resolves to the same function kol-shell exports.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.401.0, kol-shell 0.140.0. `ToolRailSlot` moved verbatim to `packages/component/src/molecules/ToolRailSlot.jsx` (imports kol-icons and kol-component only); kol-shell's ToolRail and AppFloatNav import it from kol-component and kol-shell re-exports it, so both imports are the same function. ARCHITECTURE §3 has the sentence beside the Breadcrumb note; classification has the re-export entry; kol-shell's peer floor is now >=0.401.0. Backups in `_tmp/2026-12-03-toolrailslot-to-component/`.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.401.0

ToolRailSlot lives in kol-component (moved verbatim, imports nothing from kol-shell); kol-shell 0.140.0 re-exports it. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.401.0 and kol-theme 0.245.0; import ToolRailSlot from kol-component.

