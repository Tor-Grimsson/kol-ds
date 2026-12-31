---
title: RailLayout
description: The Layout section of an editor's right rail: width and height, and a lock that keeps their proportions.
related: [RailSizeRow, RailPosition, RailAppearance]
source: packages/component/src/organisms/RailSections.jsx
parts:
  - RailLayout
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailLayout } from '@kolkrabbi/kol-component'

<RailLayout w={w} h={h} onW={setW} onH={setH} locked={locked} onLock={toggle} />
```

It is a RailSizeRow with Constrain proportions at its end. What you put in it stands under the row. A `null` in `w` or `h` reads Mixed, for several layers whose values differ. `ends={{ w, h }}` puts a node of yours at a field's end, such as a keyframe diamond.
