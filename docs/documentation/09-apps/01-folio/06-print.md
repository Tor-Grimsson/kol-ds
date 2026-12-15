---
title: Print
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: Setting a document as printed sheets
sources:
  - packages/folio/src/Print.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[03-reader|Reader]]"
---

# Print

Setting a document as printed sheets, then printing it or saving a PDF.

![[../_assets/folio/print.png]]

## Address

`/print`, or `/print?doc=<collection>/<id>` from a document's Print button.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Print lit |
| Left rail | none |
| Top bar | the path |
| Canvas | kol-print's studio: the sheets and their settings |

## Host

`print`: `{ studio, logoSvg, logoPngUrl, meta, templates }`, the studio's own details. Folio ships none.

## Parts

kol-print's `PrintStudio`. Its sheets are written in kol-branding: `docs/documentation/04-brand-compositions/03-print.md`.

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Phone

The library's rail stands over the page in place of the switcher, so every page is reached from every page.

## States

With no document it opens blank, ready for text. It does not fetch.
