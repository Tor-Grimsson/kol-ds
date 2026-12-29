---
title: Print
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: Setting a document as printed sheets
sources:
  - packages/folio/src/Print.jsx
  - packages/print/src/PrintStudio.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/34-pages-on-screen|Pages on screen]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[03-reader|Reader]]"
---

# Print

Setting a document as printed sheets, then printing it or saving a PDF.

![[../_assets/folio/print.png]]

## Address

`/print`, or `/print?doc=<collection>/<id>` from a document's Print button. The writer's Print button sends the text itself, saved or not.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Print lit |
| Left rail | Layout, Page, Details and Markdown; PDF, DOCX, MD and the zoom at the foot |
| Top bar | none |
| Canvas | the sheets, on [[../../04-compositions/34-pages-on-screen|the page canvas]] |

### Options

The same for all three layouts, and kept in the browser for the next document.

| Option | Choices |
|---|---|
| Layout | Document, Letter, Invoice |
| Logo | the studio's, your own, none |
| Side | left, right |
| Font | the list in `FONTS`, the same in the PDF and the DOCX |
| Margins | narrow 27, normal 43, wide 75, on the page's 794 |
| Colour | one, on the accents, a letter's subject and a total |

### On the page

Press a line to change it; it changes in the Markdown too. Esc puts it back. Press the logo to swap it, move it or take it away.

## Host

`print`: `{ studio, logoSvg, logoPngUrl, meta, templates }`, the studio's own details. Folio ships none.

## Parts

kol-print's `PrintStudio`. Its sheets are written in kol-branding: `docs/documentation/04-brand-compositions/03-print.md`.

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Mobile

The page "Print": the fields, the text, the buttons, then the sheets on the screen's width.

## States

With no document it opens with a sample text. It does not fetch.
