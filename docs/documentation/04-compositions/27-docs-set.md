---
title: Docs set
type: reference
status: active
created: 2026-12-09
updated: 2026-12-29
description: The docs page and its text style
aliases:
  - docs-set
  - reader-page
sources:
  - packages/shell/src/ReaderPage.jsx
  - packages/shell/src/DocsSite.jsx
  - packages/shell/src/DocsRail.jsx
  - packages/shell/src/DocsArticle.jsx
  - packages/shell/src/DocsCards.jsx
  - packages/framework/src/MarkdownBody.jsx
  - packages/theme/kol-markdown.css
  - packages/framework/src/markdownVariants.js
  - apps/docs/src/App.jsx
tags:
  - domain/content
  - pattern/blocks
  - audience/agency-internal
related:
  - "[[INDEX|Compositions]]"
  - "[[20-markdown-page|Markdown page]]"
  - "[[19-rails|Rails]]"
  - "[[28-article-set|Article set]]"
  - "[[../10-products/08-docs/INDEX|Docs, the product]]"
  - "[[29-chassis|Chassis]]"
---

# Docs set

A docs site outside the Chassis is `DocsSite`. The station `apps/docs` draws it: `pnpm docs:dev`, port 5220, its pages the markdown files in `apps/docs/src/docs/<section>/<group>/`.

| Piece | Part | Package |
|---|---|---|
| A docs site, whole | `DocsSite` | kol-shell |
| The page | `ReaderPage` | kol-shell |
| The left rail | `DocsRail` | kol-shell |
| The front page's cards | `DocsCards` | kol-shell |
| An app's written page, whole | `DocsArticle` | kol-shell |
| The top rail, search field, front page, Copy page | `DocsTopRail`, `DocsSearchField`, `DocsHome`, `DocsCopyPage` | kol-shell |
| The pages on mobile | `DocsPlaces`, drawn by `DocsSite` | kol-shell |
| The search | `DocsSearch`, drawn by `DocsSite` | kol-shell, on kol-search |
| Callouts, a ```feature line (`featureOf`), in-app links in place | `MarkdownBody` | kol-framework |
| The text style | `data-markdown="docs"` (`variant="docs"`) | kol-theme, kol-framework |

## Use

```jsx
<DocsSite name="fxr" markSvg={mark} home="/docs" line="How fxr works." sections={sections} back={{ label: 'Open fxr', href: '/' }} />
```

It fills the window and stands inside the app's router. fxr's `/docs` and `apps/docs` draw it.

## DocsSite

| Prop | Use |
|---|---|
| `name` | The product: beside the mark, the front page's title, the tab's title |
| `markSvg` | The mark, an SVG's markup |
| `line` | The front page's line under the title |
| `home` | The front page's address, `/` by default. Every page's address starts with it |
| `sections` | `DocsRail`'s, each page with its `source` (markdown), a group with an optional `description` for its card |
| `unlisted` | Pages with an address and no row in the rail |
| `back` | `{ label, href }`, the way back to the app: in the top bar from 1280, at the rail's foot under 1024 |
| `resolve`, `featureOf` | `MarkdownBody`'s. `resolve` is also given `page`, the open one |

| Region | Measure |
|---|---|
| Top bar | the full width, 64 high, a line under it: the mark, the name and Docs, the sections, the search field, the way back |
| Left rail | `--kol-docs-rail-w` (264), a line at its right: the filter at its head, then the sections |
| Front page, at `home` | the title, the line, the search field, then a grid of cards for each section |
| A page | the breadcrumb, the title, the text, the next page; On this page beside it, with Copy page under it |
| Ground | `--kol-surface-primary` for all of it; cards, fields and the lit row on `--kol-ui-field` |
| Rail rows and On this page | 14 / 22, as the showcase's docs |

The search fields and ⌘K open the search: every page's title, description, headings and text. A hit goes to the page, or to the heading the words stand under. `/` goes to the filter. Under 1024 the rail opens from the top bar's Menu button, over the whole width on mobile.

## ReaderPage

| Prop | Use |
|---|---|
| `variant` | The text style: `docs` (default), `article`, `workshop` |
| `left` | The left rail. Leave it out when the app's frame has one |
| `leftOpen` | Under 1024 the left rail is an Overlay: hidden while `false`, over the page on a scrim while `true`. Leave it out and the rail stays docked at every width |
| `onLeftClose` | The Overlay asks to shut: a press on the scrim, or Escape |
| `bare` | No reading column: `children` drawn as they are (a docs home of cards), the rails kept |
| `ground` | The page's ground, see [Ground](#ground). On for `docs`, off for `article`. `false` when the app paints its own |
| `crumbs` | Over the title, drawn as given: a breadcrumb `nav` of links |
| `eyebrow`, `title`, `lede`, `meta` | The page head |
| `top` | A bar over the text and On this page (`BrowserTopBar`). It stays while the text scrolls. It ends where a right rail of `aside` alone begins |
| `source` | The markdown. Or pass `children` to draw the text yourself |
| `toc` | `[{ id, label }]` for On this page, which stands beside the text from 1024: no line, no head, no ground of its own |
| `tocMode` | `list` (default, beside the text) or `rail` (the tick rail) |
| `aside` | More under On this page. With no `toc` it is a right rail of its own, the page's height (Folio's reader) |
| `prev`, `next` | `{ label, title, href, onClick }` for the foot |
| `linkComponent` | A router's Link for `prev` and `next` |
| `onHeading` | `(id) =>` a press in On this page. Default scrolls to it |
| `scrollRef`, `articleRef` | Refs onto the scrolling column and the article |

## DocsRail

| Prop | Use |
|---|---|
| `sections` | `[{ label, groups: [{ slug, title, icon, pages: [{ href, title, description, isIndex }] }] }]` |
| `current` | The open page's `href` |
| `linkComponent` | A router's Link |
| `onPick` | A page row was pressed. Pass the Overlay's close |
| `filterRef` | A ref given `{ focus() }`, which goes to the filter, for a host with its own search field |
| `commandKey` | ⌘K goes to the filter too, on by default. `false` in an app whose ⌘K is its own |
| `footer` | A row that stays at the rail's foot |

The filter stands at the rail's head and stays while the pages scroll. It leaves the pages whose title or description holds the text, their groups open. `/` and ⌘K go to it, Enter opens the first page left, Escape clears it. A group is open when it holds the open page. A group's first page with `isIndex` reads Overview. The open page's row carries `aria-current="page"` and is scrolled into view when the page changes and when the Overlay opens.

Under 1024 `DocsSite` opens the rail from the top bar's Menu button. A host of its own passes `leftOpen` and `onLeftClose` to `ReaderPage`.

## DocsArticle

How an app's written pages are kept and added is on [[../10-products/08-docs/01-overview|the Docs product]].

An app's own written page, for an app with a few of them (chess's The bot, `kol-chess/docs/documentation/05-app/08-the-bot.md`, and Insights, `kol-chess/docs/documentation/05-app/07-insights.md`). It draws `CatalogFrame`, `BrowserTopBar` and `ReaderPage variant="docs"`, so its text is `MarkdownBody variant="docs"`, and fills its parent's width at the window's height. The rail is a `LeftRail`: one root, the pages as its branches, the open page's chapters under it. A docs site of many pages is `DocsSite`.

| Prop | Use |
|---|---|
| `pages` | `[{ at, label, icon, href }]`. The pages that are not open are shut branches that go there. A row with `pages` in place of `href` is a folder, its pages under its name; `foldersOpen` says which start open |
| `current` | The open page's `at` |
| `onNavigate` | `(href) =>` the router's navigate |
| `file`, `place`, `icon` | The rail's title and root (the app's name), the line under it (default `Docs`), the root's icon (default `book-open`) |
| `crumbs` | The top bar's breadcrumb |
| `actions` | The page's action, at the top bar's right |
| `title`, `lede` | The page head |
| `byline`, `meta` | Over the reading time, and under it |
| `children` | The text. Each `h2` with an `id` is a chapter, in the rail and in On this page. `headingLevels` adds other levels |
| `leftOpen`, `onLeftOpenChange` | The left rail's state, when the app holds it. Left out, the page holds it, open at the start. Under 768 the rail opens from the top bar's Menu button whatever `leftOpen` says |
| `rightOpen`, `onRightOpenChange` | The same for On this page, from 1024 |
| `railKeys` | `[` opens and shuts the left rail, `]` On this page, through `useRailKeys`: not while typing, not with ⌘, ⌃ or ⌥, and not when that side has no rail. Default `false`: an app with keys of its own uses the four props above |
| `foldersOpen` | The folders open until one is pressed: `'all'` (default), `'current'` (the one that holds the open page), `'none'`, or `(folder) => boolean`. A folder opened or shut by hand stays so while the page is mounted: an app that gives `DocsArticle` a `key` per page holds them itself |
| `openFolders`, `onOpenFoldersChange` | The open folders as an array of their `at`s, when the app holds them; `(ats) =>` every open folder after a press |
| `headingLevels` | The heading levels that are chapters. Default `[2]`. With `[2, 3]` the h3s stand indented under the h2s, in the rail and in On this page |
| `renderRail` | `({ pages, current, headings }) =>` the app's own left rail in place of this one. A heading is `{ id, text, level, depth }`. Not used on `phone` |
| `phone` | The page alone in one column (`PhonePage`), with a button at the title's right, always there, that opens a `PhoneWindowRail`: every page, the open one lit, a folder's pages under its name, then the page's chapters. No rail, no breadcrumb, `crumbs` and `actions` not drawn. Default false |

The chess app's Docs uses `foldersOpen="current"`: its database how-tos are a folder, shut until one of them is the open page.

```jsx
<DocsArticle pages={DOCS} current={page.at} foldersOpen="current" railKeys headingLevels={[2, 3]} file="Chess" title={page.title} onNavigate={navigate}>
```

It reads the chapters and the reading time off the text, and again when the text changes. A heading that holds more than its name marks the name with `data-heading-text`.

## DocsCards

| Prop | Use |
|---|---|
| `items` | `[{ href, title, line, icon }]` |
| `linkComponent` | A router's Link |

Draw it inside a `data-markdown` block. Cards are 240 at the least, as many across as fit.

## Callouts

A quote that opens with `[!NOTE]`, `[!TIP]` or `[!WARNING]` is a filled block with an icon and its name. Any other quote is a quote.

```md
> [!TIP]
> Three kinds: note, tip and warning.
```

Under 1024 On this page is one bar at the head of the column.

## Text style

| Role | Face | Size / line |
|---|---|---|
| h1 | sans set 500 | 32 / 36 |
| h2 | sans set 500 | 24 / 34 |
| h3 | sans set 500 | 18 / 27 |
| h4 | sans 600 | 16 / 24 |
| lede | sans 400 | 18 / 27 |
| body, list | sans 400 | 16 / 24 |
| code block | mono 400 | 14 / 20 |
| code in text | mono 400 | 12 / 12 |
| table head | mono 400 upper | 12 / 18 |
| table cell | sans 400 | 14 / 20 |
| eyebrow | mono 400 upper | 11 / 16 |

Sans set is Inter in the Kolbox style and TG Rot in the others. `SpecList` takes the table cell's size inside this set. Rail rows and On this page are the Chassis's control text, 11 / 16; in `DocsSite` they are 14 / 22.

The column is 760 wide. Text is the 80 ink, titles the full ink, labels the 64. A link is the text's ink over an accent rule. A set names its link, marker and quote colours with `--kol-md-link-ink`, `--kol-md-link-rule`, `--kol-md-marker` and `--kol-md-quote-rule`; a set that names none keeps the accent.

## Ground

`ReaderPage` with `ground` and `DocsSite` stand on `--kol-surface-primary`.

`DocsArticle` stands on one ground, its frame's `--kol-surface-secondary`.

## Showcase classes

Inside `data-markdown="docs"` or `data-doc-roles="docs"` the `.kol-doc-*` classes read this set. `data-doc-roles` types only those classes and no bare tag, so it can sit on an app's root over component previews. The showcase sets it on `<html>`.

The `workshop` style is retired; the name draws `docs` for one release.

## Origin

kol-fxr's docs page (`src/docs/`, read 2026-12-09). Its values are kept as stored. Folio's reader draws this set.
