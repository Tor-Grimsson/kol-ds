---
title: Tooltip
description: A short label that shows when you point at a control.
related: [Button]
source: packages/component/src/utilities/Popover.jsx
parts:
  - Tooltip
examples:
  - basic
  - placement
  - shortcut
  - file
tags:
  - domain/components
---

```jsx
import { Button, Tooltip } from '@kolkrabbi/kol-component'

<Tooltip label="Add a layer"><Button iconOnly="plus" aria-label="Add a layer" /></Tooltip>
```

Use it to name a button that shows only an icon. Keep it to a few words; it never holds anything to press.
