---
title: Design reference
type: reference
status: active
created: 2026-12-21
updated: 2026-12-29
description: Every part of the front and readers
sources:
  - packages/folio/src/FolioLibrary.jsx
  - packages/folio/src/related.js
  - packages/folio/src/FolioDocument.jsx
  - packages/folio/src/parts.check.mjs
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[03-reader|Reader]]"
---

# Design reference

**A part on this list leaves only on his word.**

Each part below carries its `data-part` name in the code. `pnpm validate:folio-parts` (a gate of `pnpm validate`) opens the four screens headless on the fixture corpus and fails, naming the part, when one is missing. His copy is kept word for word; where a picture joins two words with a dot, the build draws them apart with a gap.

## Address

| Screen | Address | Pictures |
|---|---|---|
| The front | `/` | 01 to 05 |
| The reference desk | `/`, section 04 | 03 |
| The ebook reader | a book of two or more chapters | 06 to 08 |
| The article reader | a document of one chapter | 09 |

## Regions

### 1. The front

![[../_assets/folio/reference/04-front-watercooler.png]]
![[../_assets/folio/reference/05-front-watercooler-catalogue.png]]
![[../_assets/folio/reference/01-front-the-library-head.png]]
![[../_assets/folio/reference/02-front-all-documents.png]]

| # | Part | `data-part` |
|---|---|---|
| 1 | The head: "WATERCOOLER", "Library of tortoro" | `front-watercooler` |
| 2 | The pile, his drawing of books | `front-pile` |
| 3 | "Library of Internal behaviour, workplace etiquette & watercooler romance" | `front-line` |
| 4 | "Featured stories", the jackets with title, shelf and year, previous and next | `front-featured` |
| 5 | "KOLKRABBI" and "THE STUDIO'S DOCUMENTS" | `library-eyebrow` |
| 6 | "The Library" | `library-title` |
| 7 | "Every document the studio keeps, shelved by what it is." | `library-intro` |
| 8 | The spine chart, one bar a shelf | `library-spines` |
| 9 | The count and "documents & counting" | `library-count` |
| 10 | "Search by title or call number" | `library-search` |
| 11 | "All languages" | `library-languages` |
| 12 | "All origins" | `library-origins` |
| 13 | The shelf tabs with their counts, "All documents" first | `library-shelves` |
| 14 | "Shelved by call number." | `library-shelved` |
| 15 | 01 "Pick up where you left off", "drafts in progress" | `section-continue` |
| 16 | A book in progress: jacket, shelf and code, title, language and date, "Continue reading" | `continue-card` |
| 17 | 02 "Fresh on the shelf", "The newest by date", six jackets with title, shelf and code, date and language | `section-fresh` |
| 18 | Its pager: "01 / 08", previous and next | `fresh-pager` |
| 19 | 03 "All documents", "titles, in call-number order" | `section-all` |
| 20 | The table: "Title", "Call number", "Class", "Origin", "Original", in call-number order, 20 a page | `all-table` |
| 21 | Original reads "PDF" or "TEXT ONLY" | `all-original` |
| 22 | "Showing 1-20 of", "Previous", the page numbers, "Next" | `all-pages` |
| 23 | 04 "Reference desk" (section 2 below) | `section-desk` |
| 24 | The foot: "Kolkrabbi" and "The Library", "SHELVED BY WHAT IT IS" | `library-foot` |

### 2. The reference desk

![[../_assets/folio/reference/03-front-reference-desk.png]]

| # | Part | `data-part` |
|---|---|---|
| 1 | 04 "Reference desk", "The founder registry, the card index behind the shelves" | `section-desk` |
| 2 | The cards, "CARD 01" on, each a chapter of the Reference shelf, each opening it | `desk-card` |

### 3. The ebook reader

For a book of two or more chapters.

![[../_assets/folio/reference/07-ebook-reader.png]]
![[../_assets/folio/reference/08-ebook-reader-toc-rail.png]]
![[../_assets/folio/reference/06-old-library-sheet-book-page.png]]

| # | Part | `data-part` |
|---|---|---|
| 1 | Left: "IN YOUR LIBRARY" and the shelf, the book's title, its call number | `ebook-book` |
| 2 | "Contents" with the count, the chapters numbered, the one open lit | `ebook-contents` |
| 3 | "Through the book", its bar and percent | `ebook-progress` |
| 4 | "Reading position saved" | `ebook-saved` |
| 5 | Middle: the chapter label (book / chapter number) and the chapter of the whole | `ebook-label` |
| 6 | The big title | `ebook-title` |
| 7 | The text | `ebook-text` |
| 8 | Highlights in the text: select a passage, press Highlight | `ebook-highlights` |
| 9 | Footnotes under the text, each "View in highlights" | `ebook-footnotes` |
| 10 | Previous and Next chapter | `ebook-prevnext` |
| 11 | Right: the cover | `ebook-cover` |
| 12 | Reading notes, "READING NOTE" numbered | `ebook-notes` |
| 13 | Originals | `ebook-originals` |
| 14 | The headings as a tick rail at the page's edge (picture 08) | `ebook-toc-rail` |
| 15 | Related, section 5 | `related` |

### 4. The article reader

For a document of one chapter. The text is in the `docs` style, the ebook's.

![[../_assets/folio/reference/09-article-reader.png]]

| # | Part | `data-part` |
|---|---|---|
| 1 | The headline | `article-headline` |
| 2 | The lede | `article-lede` |
| 3 | The byline and the date | `article-byline` |
| 4 | The lead image with its caption | `article-lead` |
| 5 | Left: "In this article", the headings numbered, the one being read lit; "Save to my library", "Copy article link" | `article-contents` |
| 6 | Right: "The idea in brief" | `article-brief` |
| 7 | The text | `article-text` |
| 8 | "Stay a little longer": related documents as cards, section 5 | `related` |

## Host

As on [[01-library|Library]] and [[03-reader|Reader]].

## Parts

The `data-part` names in the tables under Regions.

### 5. Cross references

In both readers, the related books in this order: the books it links to, the books linking to it, then the books that share its tags. Each carries its address in `data-related`. The check opens a pair of linked documents and reads each under the other.

## Keys

As on [[01-library|Library]] and [[03-reader|Reader]].

## Search

As on [[01-library|Library]].

## Mobile

As on [[01-library|Library]] and [[03-reader|Reader]].

## States

As on [[01-library|Library]] and [[03-reader|Reader]]; the check reads the reading position.

### 6. The check

| What | Reads |
|---|---|
| Every part | its `data-part` on the screen |
| The count | the front's count equals the sum of the shelf tabs, every document on the library's shelves |
| The reading position | the ebook's text scrolled, reloaded, back within 40px |
| "In this article" | its rows equal the article's headings, in order |
| Cross references | the linked pair shows each other under related |

`FOLIO_URL=<url>` checks a server already running; otherwise the check serves `apps/folio` on a free port from 5291 and stops it.
