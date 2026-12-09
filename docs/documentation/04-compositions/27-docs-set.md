---
title: Docs set
type: reference
status: active
created: 2026-12-09
updated: 2026-12-09
description: The docs page and its text style
aliases:
  - docs-set
  - reader-page
sources:
  - packages/shell/src/ReaderPage.jsx
  - packages/shell/src/DocsRail.jsx
  - packages/shell/src/DocsCards.jsx
  - packages/framework/src/MarkdownBody.jsx
  - packages/theme/kol-markdown.css
  - packages/framework/src/markdownVariants.js
  - showcase/src/sets/docs.jsx
tags:
  - domain/content
  - pattern/blocks
  - audience/agency-internal
related:
  - "[[INDEX|Compositions]]"
  - "[[20-markdown-page|Markdown page]]"
  - "[[19-rails|Rails]]"
  - "[[28-article-set|Article set]]"
---

# Docs set

One page, three pieces. The showcase draws it at `/sets/docs`.

| Piece | Part | Package |
|---|---|---|
| The page | `ReaderPage` | kol-shell |
| The left rail | `DocsRail` | kol-shell |
| The front page's cards | `DocsCards` | kol-shell |
| The top rail, search field, front page, Copy page | `DocsTopRail`, `DocsSearchField`, `DocsHome`, `DocsCopyPage` | kol-shell |
| Callouts, a ```feature line (`featureOf`), in-app links in place | `MarkdownBody` | kol-framework |
| The text style | `data-markdown="docs"` (`variant="docs"`) | kol-theme, kol-framework |

## Use

```jsx
<ReaderPage variant="docs" left={<DocsRail sections={sections} current={href} />}
  eyebrow="Guide" title="Install" lede="Add the packages." source={markdown} toc={toc}
  prev={{ label: 'Previous', title: 'Overview', href: '/docs' }} />
```

The parent is a flex column with a height. The page scrolls its own column.

## ReaderPage

| Prop | Use |
|---|---|
| `variant` | The text style: `docs` (default), `article`, `workshop` |
| `left` | The left rail. Leave it out when the app's frame has one |
| `leftOpen` | Under 1024 the left rail is an Overlay: hidden while `false`, over the page on a scrim while `true`. Leave it out and the rail stays docked at every width |
| `onLeftClose` | The Overlay asks to shut: a press on the scrim, or Escape |
| `bare` | No reading column: `children` drawn as they are (a docs home of cards), the rails kept |
| `crumbs` | Over the title, drawn as given: a breadcrumb `nav` of links |
| `eyebrow`, `title`, `lede`, `meta` | The page head |
| `source` | The markdown. Or pass `children` to draw the text yourself |
| `toc` | `[{ id, label }]` for On this page |
| `tocMode` | `list` (default, in the right rail) or `rail` (the tick rail) |
| `aside` | More of the right rail, under On this page |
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
| `filterRef` | A ref onto the filter field, for a host that focuses it from its own search |

The filter takes focus on `/` and on ⌘K. A group is open when it holds the open page. A group's first page with `isIndex` reads Overview. The open page's row carries `aria-current="page"` and is scrolled into view when the page changes and when the Overlay opens.

Under 1024 the host draws the key that opens the rail (fxr's top rail Menu key) and passes `leftOpen` and `onLeftClose` to `ReaderPage`.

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

Under 1024 the right rail hides and On this page is one bar at the head of the column.

## Text style

| Role | Face | Size / line |
|---|---|---|
| h1 | compact 500 | 32 / 40 |
| h2 | compact 500 | 22 / 28 |
| h3 | compact 500 | 17 / 24 |
| h4 | sans 600 | 15 / 22 |
| lede | sans 400 | 17 / 26 |
| body, list | sans 400 | 15 / 24 |
| code | mono 400 | 13 / 20 |
| table head | mono 400 upper | 12 / 16 |
| table cell | sans 400 | 14 / 20 |
| eyebrow | mono 400 upper | 11 / 16 |

The column is 760 wide. Text is the 80 ink, titles the full ink, labels the 64. A link is the text's ink over an accent rule. A set names its link, marker and quote colours with `--kol-md-link-ink`, `--kol-md-link-rule`, `--kol-md-marker` and `--kol-md-quote-rule`; a set that names none keeps the accent.

## Showcase classes

Inside `data-markdown="docs"` or `data-doc-roles="docs"` the `.kol-doc-*` classes read this set. `data-doc-roles` types only those classes and no bare tag, so it can sit on an app's root over component previews. The showcase sets it on `<html>`.

The `workshop` style is retired; the name draws `docs` for one release.

## Origin

kol-fxr's docs page (`src/docs/`, read 2026-12-09). Its values are kept as stored. Folio's reader draws this set.
