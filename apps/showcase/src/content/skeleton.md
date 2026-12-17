---
title: Skeleton
description: A soft shape that stands in for something still loading.
source: packages/component/src/molecules/Skeleton.jsx
parts:
  - Skeleton
examples:
  - basic
  - avatar
  - card
  - list
  - form
  - table
tags:
  - domain/components
---

```jsx
import { Skeleton } from '@kolkrabbi/kol-component'

<Skeleton className="h-4 w-40" />
```

Draw the shapes the content will have, at its size, so nothing jumps when it arrives. It stands still for people who ask for less motion.
