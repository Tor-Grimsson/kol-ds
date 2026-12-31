---
title: RailSizeRow
description: A width and a height side by side, for a rail.
related: [RailLayout, Input, RailAct]
source: packages/component/src/organisms/RailSections.jsx
parts:
  - RailSizeRow
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailSizeRow } from '@kolkrabbi/kol-component'

<RailSizeRow w={w} h={h} onW={setW} onH={setH} />
```

`link` draws the bridge between the two fields, and `trailing` is an action at the row's end. RailLayout draws it. A `null` in `w` or `h` reads Mixed. `ends={{ w, h }}` puts a node of yours at a field's end.
