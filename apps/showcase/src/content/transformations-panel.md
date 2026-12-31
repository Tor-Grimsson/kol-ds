---
title: TransformationsPanel
description: Scale, turn, slant, flip, align and combine shapes by set amounts.
related: [AlignmentGrid, OriginPicker, RailLayout, FieldPair, InputGroup]
source: packages/component/src/organisms/TransformationsPanel.jsx
parts:
  - TransformationsPanel
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { TransformationsPanel } from '@kolkrabbi/kol-component'

<TransformationsPanel origin={origin} onView={setView} onTransform={(kind, ...amounts) => apply(kind, amounts)} />
```

A section of a type editor's rail. Set an amount in a field, then press a button joined to it to apply it one way or the other. Scale has its two buttons on two fields: W scales down, H scales up, each by both amounts. Changes happen around the origin: a point on the box, a font line, or a place you set on the canvas. Align and combine stay off until you turn them on with `canAlign` and `canCombine`.
