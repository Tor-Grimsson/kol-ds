---
title: Article set
type: reference
status: active
created: 2026-12-09
updated: 2026-12-09
description: The reading page in the article text style
aliases:
  - article-set
sources:
  - packages/shell/src/ReaderPage.jsx
  - packages/framework/src/MarkdownBody.jsx
  - packages/theme/kol-markdown.css
  - packages/framework/src/markdownVariants.js
  - showcase/src/sets/article.jsx
tags:
  - domain/content
  - pattern/blocks
  - audience/agency-internal
related:
  - "[[INDEX|Compositions]]"
  - "[[27-docs-set|Docs set]]"
---

# Article set

One page, two pieces. The showcase draws it at `/sets/article`.

| Piece | Part | Package |
|---|---|---|
| The page | `ReaderPage` | kol-shell |
| The text | `MarkdownBody` | kol-framework |
| The text style | `data-markdown="article"` (`variant="article"`) | kol-theme, kol-framework |

## Use

```jsx
<ReaderPage variant="article" eyebrow="Stack" title="A piece" lede="One line." source={markdown} toc={toc} />
```

The parent is a flex column with a height. The page scrolls its own column. No left rail: pass `left` only when the article sits in a set of pages.

## Measured

Read in the showcase at 1440, 2026-12-09.

| Block | Size | Face |
|---|---|---|
| Title | 64 | TG Rot Compact |
| Section title | 32 | TG Rot Compact |
| Body, list | 16 | Inter |
| Quote | 24 | Inter |
| Table cell | 14 | Inter |

## Beside docs

`docs` is the same page at interface scale, with a left rail. See [[27-docs-set|Docs set]] for `ReaderPage`'s props.
