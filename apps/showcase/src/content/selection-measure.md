---
title: SelectionMeasure
description: The outline around a selected object, with its name and its size.
related: [Canvas]
source: packages/shell/src/CanvasReadouts.jsx
parts:
  - SelectionMeasure
examples:
  - basic
  - selected
tags:
  - domain/components
---

```jsx
import { SelectionMeasure } from '@kolkrabbi/kol-shell'

<SelectionMeasure width={754} height={502} label="Orbit field">
  <Shape />
</SelectionMeasure>
```

Wrap the selected thing in it. The handles only show where the selection is; the drag is yours.
