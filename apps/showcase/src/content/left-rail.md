---
title: LeftRail
description: An editor's left rail: the open file, its pages and its layers.
related: [ChassisEditor, HomeRail, RailResizeSplit, Tree]
source: packages/component/src/organisms/LeftRail.jsx
parts:
  - LeftRail
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { LeftRail } from '@kolkrabbi/kol-component'

<LeftRail file="Harbour" place="Files" pages={pages} layers={layers} />
```

The head has the file's name over `place`, the folder it is in. Pages are listed over the Layers tree, and with two pages or more the two share the rail's height. A screen with things of its own gives `sections`; with `layers` beside them, the Layers tree comes after.

A layer row with `onToggleVisible` has an eye, and one with `visible: false` is dimmed. `locked` with `onToggleLock`, `onRename` and `onToggle` work the same way. The whole editor is on [ChassisEditor](/components/chassis-editor).
