---
title: TypeInfoLetter
description: The open glyph's name, its Unicode value, its width and its two side-bearings.
related: [TypeInfoSelection, GlyphCell, GlyphMetrics]
source: packages/component/src/organisms/TypeInfoBoxes.jsx
parts:
  - TypeInfoLetter
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { TypeInfoLetter } from '@kolkrabbi/kol-component'

<TypeInfoLetter name="H" unicode="0048" lsb={80} width={700} rsb={80} numbers={{ setLsb, setWidth, setRsb }} />
```

Each number is text that takes a caret. Without `numbers` the box is read only.
