---
title: Docs overview
type: reference
status: active
created: 2026-12-27
updated: 2026-12-29
description: How an app keeps and draws written pages
sources:
  - packages/shell/src/DocsArticle.jsx
  - packages/shell/src/ReaderPage.jsx
  - packages/shell/src/BrowserTopBar.jsx
  - packages/shell/src/DocsRail.jsx
  - packages/shell/src/DocsSite.jsx
  - packages/component/src/molecules/DocsToc.jsx
  - packages/component/src/atoms/Figure.jsx
  - packages/framework/src/MarkdownBody.jsx
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Docs]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../04-compositions/27-docs-set|Docs set]]"
  - "[[../../04-compositions/20-markdown-page|Markdown page]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../09-apps/01-folio/03-reader|Folio's reader]]"
  - "[[../../09-apps/01-folio/09-host-pages|Folio's host pages]]"
  - "[[../../09-apps/INDEX|Apps]]"
---

# Docs overview

## Parts

| Part | From | What it is |
|---|---|---|
| `DocsArticle` | kol-shell | The written page, whole: the rail of pages and chapters, the top bar, the text, On this page. Its props: [[../../04-compositions/27-docs-set\|Docs set]] |
| `ReaderPage` | kol-shell | The reading page `DocsArticle` draws the text and On this page with |
| `BrowserTopBar` | kol-shell | The breadcrumb and the page's action, over the text and On this page |
| `DocsToc` | kol-component | On this page |
| `MarkdownBody` | kol-framework | A page's markdown, drawn |
| `Figure` | kol-component | A picture and the words under it |
| `DocsSite` | kol-shell | A docs site whole, outside the Chassis: the top bar over the full width, the filter in its rail, the front page of cards, the pages |
| `DocsRail` | kol-shell | The left rail of `DocsSite`. `DocsArticle` does not use it: its rail is a `LeftRail` |

## Two shapes

| Shape | Parts | For | Seen at |
|---|---|---|---|
| Docs in the Chassis | `DocsArticle` | An app's written pages | `pnpm folio`, `/docs/corpus` |
| Docs alone | `DocsSite` | A site that is only docs, or an app's docs at an address of their own | `pnpm docs:dev`, and fxr's `/docs` |

There is no third. They share the text column and the text style, and nothing else: Docs alone has a top bar over the full width, a filter and a front page, and one dark ground: [[03-look|Look]].

## Adding it

1. Make one folder for the pages, `src/docs/`, with a markdown file for each page and `_assets/` beside them for the pictures. The files' order is the rail's: a number in front of a name sorts it and is dropped from the address. A folder inside is a branch of the rail under its name.
2. Head each file with `title`, and with `label` (the rail's name for it), `icon` and `lede` where wanted.
3. Read the folder into one list of pages (chess's is `src/docs/pages.js`).
4. Write each page in the forms `MarkdownBody` reads: the table under Body forms on [[../../04-compositions/20-markdown-page|Markdown page]]. `#` and `##` both become chapters.
5. Draw each page with `MarkdownBody variant="docs"` inside `DocsArticle`. Hand `DocsArticle` the pages (a row with `pages` of its own is a folder), the open one, the router's navigate, the app's name, the breadcrumb, the title, the lede and the page's action.
6. Hand `MarkdownBody` `resolve`, which answers a `[[page]]` (the file's name without its number) with its route and a `![[picture.png]]` with the file's address.
7. Hand it `blocks` for what is live, a map of names to the app's components (chess's is `src/docs/blocks.jsx`). A fence opened with `block name` draws that one. A live block whose headings are chapters draws them as `h2` with an `id`.
8. Put one Docs slot in the switcher, the word Docs under the icon `book-open`, lit on every page of it. A page is at `/docs/<file>`, or `/docs/<folder>/<file>`; `/docs` opens the first.
9. List the pages in the app's search, and the chapters a person looks for by title (chess lists its how-tos).
10. Under 768 pass `phone`: the page stands alone, and a button at the title's right opens every page and the open one's chapters in a rail. Docs goes where the app's places go ([[../02-chassis/04-phone|Chassis on mobile]]).
11. Say on the app's own page in [[../../09-apps/INDEX|Apps]] that it is a page of Docs.
12. Run `pnpm validate app-pages`. It reads every app's `src/docs/` and fails on a page with no `title` and on a name or a block that resolves to nothing.

## Rules

| Rule | Why |
|---|---|
| One Docs slot, however many pages | Written pages are one place, not a slot each |
| A page's words are in its markdown file. What is computed is a live block | One place to write, and no words in code |
| The list of pages is read from the folder, a page's place its file's place | A page added later needs no code |
| A code sample is read from its source file by a live block, never copied into the page | The page shows the code that runs |
| On this page stands beside the text: no line, no head, no ground of its own | A few links do not fill a rail |
| The page's action is at the right of the top bar | One place for it, with On this page shown or not |
| A form or a part the app lacks is added to KOL, never written in the app | One reading of a page everywhere |

## Users

| App | What it uses |
|---|---|
| Chess, the first | `DocsArticle` and `MarkdownBody`. The pages: General, the first page (`kol-chess/docs/documentation/05-app/09-general.md`), The bot (`kol-chess/docs/documentation/05-app/08-the-bot.md`), Insights (`kol-chess/docs/documentation/05-app/07-insights.md`), and the database how-tos as three pages, Lessons, Find games and Openings. The files are in `kol-chess/src/docs/`: `/docs/general`, `/docs/bot`, `/docs/insights`, and under `/docs/database/` the pages `lessons`, `find-games` and `openings`. A how-to's query is a `block query`, whose Run opens the Database screen with it |
| Folio's Docs slot, the station here (`pnpm folio`, `/docs`) | `DocsArticle` and `MarkdownBody`, mounted through `Folio`'s `pages` with `frame: false`. The pages: Corpus, Reader and Search, in `apps/folio/src/docs/`: [[../../09-apps/01-folio/09-host-pages\|Host pages]] |
| `apps/docs`, Docs by itself (`pnpm docs:dev`) | `DocsSite`, no Chassis round it. Six pages in folders, in `apps/docs/src/docs/`: [[../../04-compositions/27-docs-set\|Docs set]] |
| fxr's `/docs` | `DocsSite`, no Chassis round it, over the markdown in `kol-fxr/docs/documentation/`. It opens signed out |
| Folio's reader | Not a Docs slot and not `DocsArticle`. It draws `ReaderPage` with `top` (`BrowserTopBar`), `MarkdownBody` with `renderLink`, and `DocsToc` as a tick rail in a book. Its left rail is the library's own: [[../../09-apps/01-folio/03-reader\|Reader]] |

A docs site of many pages, not an app's written pages, is `DocsSite`: [[../../04-compositions/27-docs-set|Docs set]].
