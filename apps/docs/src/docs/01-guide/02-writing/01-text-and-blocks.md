---
title: Text and blocks
description: Headings, lists, tables and code
icon: file-text
---

## What a page holds

A docs page is a **left rail** to move between pages, a reading column, and a right rail for the page in view. The text is markdown, drawn in the `docs` style; see [[text-styles|text styles]].

- Titles in the compact face, text in the sans, code and labels in mono
- Links are the text's ink over an accent rule
- Lists sit four apart

### A table

| Prop | Type | Use |
| --- | --- | --- |
| `variant` | string | The text style: `docs`, `article` or `workshop` |
| `toc` | array | The headings On this page lists |
| `left` | node | The left rail |

### Code

```jsx
<ReaderPage variant="docs" left={<DocsRail sections={sections} current={href} />}
  eyebrow="Guide" title="Install" lede="Add the packages." source={markdown} toc={toc} />
```

> A quote keeps the text's size and takes a line at its side.

> [!NOTE]
> A quote that opens with a marker is a callout.

> [!TIP]
> Three kinds: note, tip and warning.

> [!WARNING]
> The marker is taken out of the text.

## Keys

Press `/` to filter the left rail.

1. Type a word
2. Pick a page
3. Escape clears the filter
