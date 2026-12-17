---
aka: [Resizable]
title: ResizeHandle
description: A line to drag that resizes what is beside it.
source: packages/component/src/organisms/ColumnBrowser.jsx
parts:
  - ResizeHandle
examples:
  - basic
  - vertical
tags:
  - domain/components
---

```jsx
import { ResizeHandle } from '@kolkrabbi/kol-component'

<ResizeHandle axis="x" onDrag={(d) => setWidth(start + d)} onEnd={keep} />
```

It shows its line only when the pointer comes near. You keep the size: it tells you how far it was dragged.
