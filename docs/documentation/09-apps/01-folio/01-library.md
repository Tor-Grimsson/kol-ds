---
title: Library
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: Folio's Home
sources:
  - packages/folio/src/FolioPhone.jsx
  - packages/folio/src/FolioShelf.jsx
  - packages/folio/src/Browser.jsx
  - packages/folio/src/search.js
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[02-landing|Landing]]"
  - "[[03-reader|Reader]]"
  - "[[04-writer|Writer]]"
  - "[[10-design-reference|Design reference]]"
---

# Library

Folio's Home: every book, by shelf or place, and the results of a search.

![[../_assets/folio/library.png]]

## Address

`/` is the front, his design ([[10-design-reference|Design reference]]): the Watercooler head, then The Library and its four sections. `/?shelf=<id>`, `/?shelf=<id>&sub=<id>`, `/?place=reading`, `/?place=starred`, and any search (`/?q=bingo&in=work`). `/library` lands on `/`.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Home rail | the title menu, the search field, All books, Continue reading, Starred, Print, Settings, then Shelves and Pages |
| Top bar | the path; on a shelf a field that searches that shelf alone; New document in a dev build |
| Canvas | the count, the order, grid or list; or the results view |
| Switcher | none, Home never has one |

## Host

`library` (`BOOKS`, `DOCS`, `SHELVES`, `SUBSHELVES`, `findDoc`, `tagsOfBook`, `fmtDate`) and `client`. `account` draws the chip at the foot. `shelfPictures`, a list of addresses, puts a picture of a bookshelf in the front page's head; without it there is none.

## Parts

`HomeRail`, `ContentCard`, `CatalogGrid`, `Table`, `CatalogSearch`, `useSearch`. Drawn in [[../../03-components/families/02-editor|the Editor family]].

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

Types Books and Chapters. Filters In (a shelf), Tag and Date. Orders Most recent, Title, Call number and Shelf. Each shelf is a scope. The model is `packages/folio/src/search.js`.

## Mobile

Home is a list page, "Library", with search and More (Settings, the host's account rows) beside the title. Under it, in order:

| Part | Holds |
|---|---|
| Continue reading | the covers of what is open, each with how far in it is; View all opens the list |
| Fresh on the shelf | the twelve newest, as covers |
| Shelves | All books, Starred, then each shelf with its count |
| Pages | the places the bar at the foot has no room for |

The front page's head, the table and its filters stay on the desk. A shelf is its name, a field that searches it, and one row a book: cover, title, date. The filters, the sort and the order are behind one press. Search is a full page, and its results are the same rows.

The bar at the foot takes the host's `places`, `[{ icon, label, path }]`, a shelf's path `/?shelf=<id>`. Without them it is the library and the switcher's places.

## States

Empty: "Nothing on this shelf." or the words for Continue reading and Starred. No match: "Nothing here matches" with the word, and Clear filters when a filter is the cause. It does not fetch, so it cannot fail.
