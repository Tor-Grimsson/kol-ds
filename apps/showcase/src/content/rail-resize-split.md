---
title: RailResizeSplit
description: Two lists that share the height of a rail, with a line between them to drag.
related: [RailResize, LeftRail, EditBar, Resizable]
source: packages/component/src/utilities/RailResize.jsx
parts:
  - RailResizeSplit
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailResizeSplit } from '@kolkrabbi/kol-component'

<RailResizeSplit token="my-split">
  {pages}
  {layers}
</RailResizeSplit>
```

It takes two children. The height of the first is kept under `token` and read as `--my-split-h`, and the second has the rest. Each scrolls on its own.
