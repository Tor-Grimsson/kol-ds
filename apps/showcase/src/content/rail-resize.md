---
title: RailResize
description: A rail whose edge you drag to make it wider or narrower.
related: [RailResizeSplit, Rail, Resizable, ChassisEditor]
source: packages/component/src/utilities/RailResize.jsx
parts:
  - RailResize
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { Rail, RailResize } from '@kolkrabbi/kol-component'

<RailResize token="my-rail" side="left">
  <Rail mode="docked" side="left" aria-label="Layers">{rows}</Rail>
</RailResize>
```

The width is kept under `token` and read as `--my-rail-w`, so set a first width for it in your CSS. `side` is the side the rail stands at, and the edge to drag is the other one. A double click puts the width back.
