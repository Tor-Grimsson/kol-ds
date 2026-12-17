---
title: AlignmentGrid
description: Align a selection on X and on Y.
related: [TransformationsPanel, OriginPicker]
source: packages/component/src/molecules/AlignmentGrid.jsx
parts:
  - AlignmentGrid
examples:
  - basic
  - strips
tags:
  - domain/components
---

```jsx
import { AlignmentGrid } from '@kolkrabbi/kol-component'

<AlignmentGrid onAlign={(axis, mode) => align(axis, mode)} />
```

Each press is an action, not a setting, so no button stays on. `axis` is `h` or `v`, and `mode` is `start`, `center` or `end`.
