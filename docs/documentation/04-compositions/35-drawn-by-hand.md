---
title: Drawn by hand
type: reference
status: active
created: 2026-12-29
updated: 2026-12-29
description: What Folio draws itself, and why
sources:
  - packages/folio/src/FolioLibrary.jsx
  - packages/folio/src/FolioDocument.jsx
  - packages/folio/src/FolioPhone.jsx
  - packages/folio/src/Writer.jsx
  - packages/folio/src/Rich.jsx
  - packages/folio/src/DrawingPad.jsx
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[../09-apps/01-folio/INDEX|Folio]]"
  - "[[../09-apps/01-folio/10-design-reference|Design reference]]"
---

# Drawn by hand

Counted on 2026-12-29 in `packages/folio/src`: 27 parts were drawn by hand. 7 moved to KOL's, 20 stay. The resume sheets (`resume/`, `ResumeKit.jsx`) and print are not in the count.

## Moved

| # | Part | Was in | Now |
|---|---|---|---|
| 1 | Reference desk's cards | `FolioLibrary.jsx` | `Item`, filled |
| 2 | The numbered section heads on Home | `FolioLibrary.jsx` | `SectionText`, inline |
| 3 | The ebook's left rail | `FolioDocument.jsx` | `Rail`, `RailHeader`, `LabeledControlSection`, `NavRow` |
| 4 | The article's left rail | `FolioDocument.jsx` | the same four |
| 5 | The article's tags | `FolioDocument.jsx` | `Tag` |
| 6 | The Contents press on mobile | `FolioPhone.jsx` | `Button` |
| 7 | The writer's rail edges | `Writer.jsx` | `RailResize` |

## Stays

| # | Part | In | Why |
|---|---|---|---|
| 1 | The jacket | `parts.jsx` | A book's cover, his drawing; no KOL part draws one |
| 2 | The spine chart | `FolioLibrary.jsx` | His drawing, in the covers' colours; KOL's charts have axes and one colour |
| 3 | Continue reading's card | `FolioLibrary.jsx` | On his picture: a cover 132 wide beside the words. `Card` has no place for a cover at its own size |
| 4 | Fresh on the shelf's tiles | `FolioLibrary.jsx` | On his picture: a cover with no card round it, in the reader's type |
| 5 | Home's foot | `FolioLibrary.jsx` | Two lines of text on his picture |
| 6 | Stay a little longer's rows | `FolioDocument.jsx` | On his picture: a cover 96 wide and the reader's type. `Item` takes one line of title |
| 7 | The lead picture | `FolioDocument.jsx` | The cover drawn wide when a text has no picture |
| 8 | The reading notes | `FolioDocument.jsx` | On his picture; the button in each is KOL's |
| 9 | The footnotes | `FolioDocument.jsx` | A list in the text, with a text link |
| 10 | The idea in brief | `FolioDocument.jsx` | Text only, on his picture |
| 11 | The strip's covers on mobile | `FolioPhone.jsx` | The strip is KOL's `PhoneStrip`; the cover is the jacket |
| 12 | The hero | `LibraryFront.jsx` | His drawing, off by default |
| 13 | A brand book's type specimens | `MarkdownBrandBook.jsx` | Each line is set in the class it shows |
| 14 | The writer's source field | `Writer.jsx` | The text field is the page; `Textarea` brings a box |
| 15 | The file's name on mobile | `WriterPhone.jsx` | A title that turns into a field where it stands; `Input` brings a box |
| 16 | The text tools on mobile | `WriterPhone.jsx` | They share the row's width and must not take the focus from the text |
| 17 | The drawing paper and its colours | `DrawingPad.jsx` | Strokes under a finger; a colour's press is a whole control high, `Swatch` is as big as its colour |
| 18 | The ruler's margin marks | `Rich.jsx` | They stand on KOL's `CanvasRuler`, which has none |
| 19 | The frame round a picture in the text | `Rich.jsx` | It follows an element inside the edited text |
| 20 | The ground under the Fonts and Spacing windows | `Rich.jsx` | The window is KOL's `ModalShell`; the promise dialogs of `useModal` take no body with controls |
