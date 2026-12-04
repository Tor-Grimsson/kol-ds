---
component: Button
source: kol-fxr/src/editor/pages/Home.jsx#L527-L531
staged: 2026-12-03
status: draft
deps: [Button]
---

# ButtonIconOnlyOutlineKolbox

An icon-only `Button` keeps its outline under kolbox at lg (32 square with the line); lg's side padding against Figma's (plan 90 gap 3, two hits did not fit). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
Home's View options and Star are 32 square buttons with a 1 px line, as Figma's file browser. They still force `size-8! px-0!`.

## KOL today
With `iconOnly`, kol-theme `kol-components-atoms.css:1906` drops the outline tone: only accent, primary, secondary and inverted keep their ground, so the line goes. A labelled lg pads 12 each side, so a one-glyph labelled button is 44 wide, not 32.

## The ask
An icon-only `Button` in the outline tone keeps its 1 px line under kolbox, 32 square at lg. Also for review: fxr's Export at lg is 60 wide where it was 52 with 8 at the sides (fxr forced 8; Figma's own is not measured here); say whether kolbox lg should pad 8.

## Why
No `!` overrides on a KOL control.

## Recreation notes
- Acceptance: `<Button size="lg" iconOnly="sliders" tone="outline">` under kolbox is 32 by 32 with a 1 px line.
- Nothing is built locally in fxr meanwhile.

## Built

kol-theme 0.245.0. `kol-components-atoms.css`: the outline tone joins the grounds an icon-only Button keeps (`.kol-btn-outline`, `.kol-tone-outline` in both `:where` lists). Measured: `size="lg" iconOnly tone="outline"` under kolbox 32 by 32 with a 1px line (light rgb(230,230,230), dark rgb(68,68,68)); default keeps its line too. The lg side padding (8 against 12) was not changed: no foundations rule sets it, and the labelled lg is in use elsewhere.

## Follow-up

lg's side padding under kolbox (Figma 8, shipped 12): another caller relies on 12, so both ship. apps/folio wears kolbox on every route but /mockups and draws labelled lg Buttons (FolioLibrary's "All genres", "All collections", "Add a book", "Recently added"; FolioIdentity's two), whose `variant="folio"` is a no-op word, so they read kolbox's 12. kol-component 0.402.0 adds a boolean `narrow` on Button (class `kol-btn-narrow`): a labelled button 8 in at the sides at any rung, `--kol-btn-px-narrow` (8 unset), in kol-theme 0.246.0. fxr's Export: `<Button size="lg" narrow>`. The default 12 is unchanged.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.402.0

An icon-only Button in the outline tone keeps its 1px line (kolbox lg 32 by 32). Side padding: apps/folio draws labelled lg Buttons at 12 under kolbox, so both ship: Button narrow gives 8 at the sides at any size, the default stays 12. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.402.0 and kol-theme 0.246.0.

