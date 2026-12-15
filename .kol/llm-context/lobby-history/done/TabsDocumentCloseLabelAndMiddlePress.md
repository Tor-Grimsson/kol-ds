---
component: TabsDocument
source: kol-fxr/src/editor/tabs/TabsDocument.jsx
staged: 2026-12-03
status: draft
deps: [TabsDocument]
---

# TabsDocumentCloseLabelAndMiddlePress

`TabsDocument`: the close's name as a prop, middle-press close, tabs that shrink to fit (plan 90 gap 11, the return did not fit). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
fxr's tab strip (Mac app only) could not swap to `TabsDocument` 0.399.0 without renaming a control.

## KOL today
`pinned`, `dragRegion`, `inset`, `newLabel`, `ariaLabel` all fit. Each close is named `Close <file name>` with no prop to set it; a middle press does not close; tabs keep their width and the strip scrolls.

## The ask
A `closeLabel` prop (a string or `(tab) => string`; fxr passes "Close tab"); `onClose` on a middle press of a tab; an option for tabs that shrink to fit the strip before it scrolls (fxr's do).

## Why
A swap never changes user-facing text.

## Recreation notes
- Acceptance: `<TabsDocument closeLabel="Close tab">` names every close "Close tab"; a middle press on a tab calls `onClose` with it.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.402.0. `closeLabel` (a string or `(tab) => string`; unset `Close <label>`), a middle press on a tab calls `onClose` with its value (not on pinned tabs; the mousedown kept from autoscroll), `shrink` lets tabs narrow to 64 before the strip scrolls. Measured: `closeLabel="Close tab"` names every close "Close tab"; a middle press took the strip from 5 tabs to 4; the narrow strip with `shrink` does not overflow. All four themes.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.402.0

TabsDocument closeLabel, middle-press close, and shrink so tabs narrow to fit. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.402.0 and kol-theme 0.246.0.

