---
component: TabsDocument
source: kol-fxr/src/editor/tabs/TabsDocument.jsx#L117
staged: 2026-12-03
status: draft
deps: [TabsDocument]
---

# TabsDocumentTrailingSlot

`TabsDocument`: a slot after the tabs, on the strip's own ground (plan 90 gap 11, the document tab strip did not fit). From kol-fxr plan 90 § 4.9: what the 11 returns of 2026-12-03 did not fit, read on kol-component 0.402.0 and kol-theme 0.246.0.

## Purpose
fxr's document tab strip ends in a tabs button (the list of open tabs) that sits on the strip.

## KOL today
`TabsDocument` (0.402.0) has no slot after its empty run. A button placed outside it sits on the page ground rgb(29,32,33) beside the strip's rgb(40,40,40) and its bottom line, a seam at x 1400 of 1440.

## The ask
A `trailing` slot (a node) drawn inside the strip after the empty run, on the strip's ground and over its line. `closeLabel` and the middle press, shipped in 0.402.0, already fit.

## Why
Every control in fxr is KOL's (his ruling, 2026-12-03); nothing is forced with overrides.

## Recreation notes
- Acceptance: With `trailing={<Button … />}` the button's ground and bottom line are the strip's: no change of ground between the last tab and the right edge.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.403.0 (not yet published): `trailing` (a node) drawn inside the strip after the empty run, `ml-auto` at its right edge, `sticky right-0` on the strip's own ground (`bg-inherit`) so it stays at the edge when the strip scrolls; the strip's bottom line paints over it. Measured with `trailing={<Button iconOnly="chevron-down" …/>}`: the slot's ground equals the strip's in all four (default light rgb(242,242,242), dark rgb(25,25,29), kolbox light rgb(238,235,226), dark rgb(40,40,40)), 0 from the strip's right edge, inside its bottom line.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.403.0

TabsDocument trailing: a slot at the strip right edge, on the strip ground, staying in view when the strip scrolls. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.403.0 and kol-theme 0.247.0.

