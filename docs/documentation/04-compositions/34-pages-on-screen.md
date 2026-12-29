---
title: Pages on screen
type: reference
status: active
created: 2026-12-29
updated: 2026-12-29
description: Every place that shows an A4 page
aliases:
  - A4 page
  - paper on screen
sources:
  - packages/component/src/atoms/A4Page.jsx
  - packages/component/src/organisms/A4Canvas.jsx
  - packages/component/src/organisms/A4Pages.jsx
tags:
  - domain/compositions
  - domain/components
related:
  - "[[29-chassis|Chassis]]"
  - "[[../09-apps/01-folio/04-writer|Writer]]"
  - "[[../09-apps/01-folio/05-resume|Resume]]"
  - "[[../09-apps/01-folio/06-print|Print]]"
---

# Pages on screen

A page of paper is drawn by one part, `A4Page`, and lies on one ground, `A4Canvas`. What is on the page can differ. How it stands on screen does not.

## The page

| Property | Value |
|---|---|
| Size | 794 by 1123 |
| Margin | 48, or the layout's own |
| Shadow | 0 4 24, black at 35% |
| Ground | `--kol-ui-canvas` |
| Zoom | drag, scroll, pinch, Command and the wheel; `ZoomBar` in the rail; 10% to 400% |
| Mobile | the pages under one another, on the screen's width |
| Printed | one sheet is one A4 page, with no ground and no shadow |

## Every place

| Place | Margin | Ground and zoom | Before 2026-12-29 |
|---|---|---|---|
| Print | 27, 43 or 75 | `A4Canvas` | a frame of its own: sheets of 1190 by 1684 scaled down, 24 apart, shadow at 25%, ground `#d4d4d8`, no zoom |
| Resume, Kit A4 | 48 | `A4Canvas` | `A4Pages` on `#5b5b60`, no zoom |
| Resume, Kit Continuous | 48, grows | `A4Canvas` | its own sheet in CSS on `#5b5b60`, the same shadow, no zoom |
| Resume, Marginalia, Rail and Grid | the layout's own, grows | `A4Canvas` | a sheet each in the layout, a line round it and no shadow, on `#5b5b60` |
| An application's kit | as its layout | `A4Canvas` | as its layout |
| The Library's cards | as its layout | none: the first page as a picture | rows with no picture |
| Writer, One up and Two up | the document's own | the same ground; the writer's zoom, since the caret has to stay in view | lines drawn behind the text, no shadow, on the paper's colour |
| A PDF in Quick Look | 0, the page is the file's | the same ground; the window sets the width, and the file its height | the page with no shadow, on the window's own ground |
| Resume's PDF, `/sheet` | as its layout | none, it is only printed | the same sheets as on screen |

Not a page: the writer's Wrap view, its Drawing paper and the PDF thumbnails.
