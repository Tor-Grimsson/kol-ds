---
aka: [Scroll Area]
title: ScrollArea
description: A box that scrolls with a thin scrollbar and fades what it clips.
source: packages/component/src/molecules/ScrollArea.jsx
parts:
  - ScrollArea
examples:
  - basic
  - sideways
  - no-fade
tags:
  - domain/components
---

```jsx
import { ScrollArea } from '@kolkrabbi/kol-component'

<ScrollArea className="h-72 w-48">…</ScrollArea>
```

Give it a size. The top and the bottom fade only when there is more to see that way.
