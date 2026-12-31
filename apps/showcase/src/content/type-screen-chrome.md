---
title: TypeScreenChrome
description: The frame of the type screen: the glyphs at the left, the tabs over the stage and the parameters at the right.
related: [ChassisEditor, EditBar, TabsDocument, SwitcherTools, RailResize]
source: packages/component/src/organisms/TypeScreenChrome.jsx
parts:
  - TypeScreenChrome
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { TypeScreenChrome } from '@kolkrabbi/kol-component'

<TypeScreenChrome projectName="Rot Mono" tabs={tabs} tab={tab} onTab={setTab} leftBar={glyphs} rightRail={parameters}>
  {stage}
</TypeScreenChrome>
```

It is a ChassisEditor with the type screen's parts in its places. `leftBar` and `rightRail` are the rails' content, and each rail's edge can be dragged. The first tab is the font and cannot be closed. `inFont` shows `fontView` in place of the stage.
