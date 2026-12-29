---
title: A4Page
description: A sheet of A4 paper, and the canvas it lies on.
related: [Canvas, ZoomBar, QuickLookFrame]
source: packages/component/src/atoms/A4Page.jsx
parts:
  - A4Page
  - A4Canvas
examples:
  - basic
  - zoom
tags:
  - domain/components
---

```jsx
import { A4Canvas, A4Page } from '@kolkrabbi/kol-component'

<A4Canvas>
  <A4Page label="Page 1 of 2">The first page</A4Page>
  <A4Page label="Page 2 of 2">The second page</A4Page>
</A4Canvas>
```

A page is 794 by 1123, white, with 48 round its content. `margin` changes the white, and `margin={0}` gives you the whole sheet. With `grow` it is as tall as its content, and never shorter than one sheet. Printed, each page is one A4 page.

A4Canvas opens with the page's whole width in view. Drag the page or scroll to move it, pinch or Command and the wheel to zoom, Command 0 to put it back. On mobile the pages stand under one another on the screen's width.

A4Pages flows content over as many pages as it needs, and never cuts a line.
