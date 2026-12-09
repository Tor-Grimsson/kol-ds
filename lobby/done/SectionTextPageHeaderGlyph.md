---
component: SectionText
source: kol-fxr/src/editor/layout/SectionText.jsx
staged: 2026-12-09
status: draft
deps: [SectionText]
---

# SectionTextPageHeaderGlyph

`SectionText pageHeader`: a `glyph` slot for the 40 folder; and the folder's ink (his call). From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `SectionText` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
The page header always draws `IconGlyph folder 40` (`molecules/SectionText.jsx:240`), in `--kol-oq-64` (`kol-components-molecules.css:3814`). There is no slot.

## fxr's copy
fxr's copy takes `glyph`, drawn in place of the folder (`src/editor/layout/SectionText.jsx:16`). Home passes a node there: on All folders the workspace's mark in a 40 square, and in an account folder the glyph in the folder's colour, a button that opens the colour picker (`src/editor/pages/Home.jsx:644`, plan 77 2.3). The folder glyph's ink is a separate question: fxr draws it in the full ink (`text-surface-on-primary`), KOL in oq-64. That one is a look, **his call**; fxr's value is not the answer by default.

**His call (one part):** the folder's ink is a look; ask him.

## Done when
`<SectionText pageHeader glyph={node} />` draws `node` where the folder stands; unset, the folder as today. The folder's ink is whatever he rules.

## Return
fxr imports `SectionText` from KOL at that version and retires `src/editor/layout/SectionText.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.418.0

`glyph` on `pageHeader`, a node in place of the 40 folder. fxr passes its own on Home and Library.

**Remainder here:** his call: the default folder's ink, oq-64 here against the full ink in fxr
