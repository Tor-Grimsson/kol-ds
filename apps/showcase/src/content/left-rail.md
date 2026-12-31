---
title: LeftRail
description: An editor's left rail: the open file, its pages and its layers.
related: [ChassisEditor, HomeRail, RailResizeSplit, Tree]
source: packages/component/src/organisms/LeftRail.jsx
parts:
  - LeftRail
examples:
  - basic
  - file
  - sections
tags:
  - domain/components
---

```jsx
import { LeftRail } from '@kolkrabbi/kol-component'

<LeftRail file="Harbour" place="Files" pages={pages} layers={layers} />
```

The head has the file's name over `place`, the folder it is in. With `onPlace` the folder is a small chip that is pressed. A `file` object, as RailHeader takes it, gives the name its menu and its rename. With `onCollapse` it has the Undock button. Pages are listed over the Layers tree, and with two pages or more the two share the rail's height. A screen with things of its own gives `sections`; with `layers` beside them, the Layers tree comes after. A section with `defaultOpen: false` starts closed. `footer` is a row under the sections, in view while they scroll.

A layer row with `onToggleVisible` has an eye, and one with `visible: false` is dimmed. `locked` with `onToggleLock`, `onRename` and `onToggle` work the same way. Pages rows stand 8 in from each edge of the rail, and layer rows run its whole width with 8 inside. A `list` of your own takes the place of the layer rows and has the rail's whole width. The whole editor is on [ChassisEditor](/components/chassis-editor).
