---
title: ReaderPage
description: The reading page
icon: grid
---

## Props

| Prop | Use |
|---|---|
| `variant` | The text style: `docs` (default), `article`, `workshop` |
| `left` | The left rail, [[docs-rail\|DocsRail]]. Leave it out when the app's frame has one |
| `leftOpen` | Under 1024 the left rail is an Overlay: hidden while `false`, over the page on a scrim while `true` |
| `onLeftClose` | The Overlay asks to shut: a press on the scrim, or Escape |
| `eyebrow`, `title`, `lede`, `meta` | The page head |
| `source` | The markdown. Or pass `children` to draw the text yourself |
| `toc` | `[{ id, label }]` for On this page |
| `top` | A bar over the text and On this page: `BrowserTopBar`, with the breadcrumb |
| `aside` | More under On this page |
| `prev`, `next` | `{ label, title, href, onClick }` for the foot |

## Narrower

Under 1024 On this page is one bar at the head of the column.
