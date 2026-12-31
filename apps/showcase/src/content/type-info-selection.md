---
title: TypeInfoSelection
description: Where the selection is in a glyph, how big it is and how many points it holds.
related: [TypeInfoLetter, TypeInfoNib, OriginPicker, SelectionMeasure]
source: packages/component/src/organisms/TypeInfoBoxes.jsx
parts:
  - TypeInfoSelection
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { TypeInfoSelection } from '@kolkrabbi/kol-component'

<TypeInfoSelection box={{ x0: 80, y0: 0, x1: 620, y1: 700 }} points={12} picked={4} onBox={move} />
```

X and Y are read at the point the origin picker has. A new number calls `onBox` with the box to move to. With two points picked, give `distance` and it is shown. The box is 60 high, as TypeInfoLetter.
