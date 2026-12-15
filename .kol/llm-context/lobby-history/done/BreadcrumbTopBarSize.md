---
component: Breadcrumb
source: kol-fxr/src/editor/pages/Library.jsx#L300
staged: 2026-12-03
status: draft
deps: [Breadcrumb]
---

# BreadcrumbTopBarSize

`Breadcrumb` at the browser top bar's size: type 13/22 at 450, 16 apart (plan 90 gap 13, the Media page's path did not fit). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
fxr's Media page draws its path in the browser top bar (Figma's `BrowserTopBar`), each step but the last a button.

## KOL today
kolbox's `Breadcrumb` is the UI text 11/16, 4 apart (the media picker's path, adopted). The top bar's path is 13/22 at 450, 16 apart, muted, the last step in the ink.

## The ask
A `size` (or a second kolbox rung) at 13/22, 450, the steps 16 apart.

## Why
No restyling a KOL control from the caller.

## Recreation notes
- Acceptance: `<Breadcrumb size="lg">` under kolbox reads 13/22 with 16 between a step and its slash.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.401.0, kol-theme 0.245.0. `Breadcrumb size="lg"` adds `.kol-breadcrumb--lg`, reading `--kol-breadcrumb-lg-gap/-size/-lh/-weight`; kolbox sets 16, 13, 22, 450 (unset falls back to the base rung). Measured under kolbox: 13px/22px at 450, 16 between a step and its slash. Preview has `sizes`.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.401.0

Breadcrumb size="lg": under kolbox 13/22 at 450, 16 between a step and its slash. sm unchanged. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.401.0 and kol-theme 0.245.0.

