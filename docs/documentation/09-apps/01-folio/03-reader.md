---
title: Reader
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: One document
sources:
  - packages/folio/src/FolioPhone.jsx
  - packages/folio/src/FolioDocument.jsx
  - packages/folio/src/related.js
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[04-writer|Writer]]"
  - "[[10-design-reference|Design reference]]"
  - "[[../../10-products/08-docs/INDEX|Docs, the product]]"
---

# Reader

One document, laid out to be read, with its chapters beside it. A book of two or more chapters opens in the ebook reader, a document of one chapter in the article reader. The switch in the top bar, Ebook or Article, opens any text in the other; the choice is kept for each book. Their parts are on [[10-design-reference|Design reference]].

![[../_assets/folio/reader.png]]

## Address

`/<collection>/<id>`. `#resume` goes back to where reading stopped.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | the pages, none lit |
| Left rail | back to the shelf; ebook: the book, Contents, Through the book, Reading position saved; article: In this article, Save to my library, Copy article link |
| Top bar | the path, language, the switch between Ebook and Article, Originals (article), Print, Edit in a dev build |
| Canvas | the chapter label, title and text with highlights, footnotes and Previous and Next (ebook); headline, lede, byline, lead image and text (article); Stay a little longer in both |
| Right rail | ebook: the cover, reading notes, Originals, tags, and the headings as a tick rail at its edge; article: The idea in brief |

## Host

`library` for the document; `client.read('signin')` and `client.assetUrl` for originals kept behind a sign in.

## Parts

`Rail`, `RailHeader`, `LabeledControlSection` and `NavRow` for the left rail, on the same left edge as the rail in Docs; `ToggleGroup`, `ReaderPage`, `MarkdownBody`, `CodeBlock`, `MediaViewer`. A brand book draws with kol-styleguide.

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. A tag opens the library's results for it; ⌘K searches every text.

## Mobile

A title bar with the way back to the shelf, the page's own name, Contents and More; no places bar. Under it the book and the page's number, the title, the text in one column, the pages before and after, and the cross references.

Contents opens the rail from the foot: a book's chapters with the open one lit, how far through the book, the headings, the reading notes, the originals and the tags. A document of one chapter has its headings there. More holds Ebook and Article, Save to my library, Copy article link and Print.

## States

A document with no name and no heading has no title over it.

No such document: one line and the way back to the library. Originals you are not signed in for: a button that signs you in. A place in the text is kept in the browser and comes back on a reload. Highlights are kept in the browser, by chapter.
