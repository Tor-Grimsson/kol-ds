---
title: ChassisEditor
description: The frame of a working screen: a rail at each side of the canvas.
related: [LeftRail, ToolRail, Rail, Canvas]
was: [EditorShell]
source: packages/component/src/utilities/ChassisEditor.jsx
parts:
  - ChassisEditor
examples:
  - whole
  - basic
tags:
  - domain/components
---

```jsx
import { ChassisEditor } from '@kolkrabbi/kol-component'

<ChassisEditor docked left={<LeftRail file="Harbour" layers={layers} />} right={rail} toolbar={tools}>
  {canvas}
</ChassisEditor>
```

Every region is a slot, and one that is left out takes no room. With `docked` the rails are whole Rails and the `toolbar` floats over the canvas. `[` hides the left rail and `]` the right.

The first example is one editor with every region filled. Copy it whole and change what is in each region, never where the regions are.

| Region | KOL part | What never goes in |
|---|---|---|
| Switcher | `RailSwitcher` | Files, shelves, labels, anything on Home or under 768 |
| Left rail | `LeftRail` | A setting for the selection |
| Canvas | `ChassisEditor`'s `children` | Permanent controls; they go in a rail or the dock |
| Right rail | `EditorRightRail`, `LabeledControlSection` | Navigation, a list of files |
| Dock | `ToolRail`, `Transport` | Settings, menus of files |
| Timeline | `TimelineDock` | Anything with no time in it |

The dock is a `Transport` or a `ToolRail`. They are two docks and one never goes inside the other. The timeline stands at the canvas's foot and covers the dock while it is open.

`footer` on `LeftRail` and `EditorRightRail` is a row in view while the sections scroll, and the Rail draws its line and its room. The frame's own `leftFooter` and `rightFooter` do nothing with `docked`.

`resizable` on the frame puts each rail in a `RailResize`, so a drag on its canvas edge resizes it. Long text is why a user drags a rail wider. An app never sets the width.

The canvas sets `--kol-canvas-dock` to the height the dock covers at its foot (60: the bar's 48 and the 12 under it), and to `0px` with no `toolbar` and on a phone. The picture fits with `pb-(--kol-canvas-dock)`. The timeline is not in this token.
