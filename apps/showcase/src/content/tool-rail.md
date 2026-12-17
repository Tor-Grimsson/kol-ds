---
title: ToolRail
description: The editor's tools in one bar, docked along the bottom or floating beside the canvas.
related: [Canvas]
source: packages/shell/src/ToolRail.jsx
parts:
  - ToolRail
examples:
  - basic
  - column
  - tool-rail-slot
tags:
  - domain/components
---

```jsx
import { ToolRail } from '@kolkrabbi/kol-shell'

<ToolRail variant="dock" tools={tools} value={tool} onChange={setTool} onVariants={openGroup} />
```

Each tool is named in a tooltip with its key. In the dock, a tool with `more` is a split button: its arrow opens the rest of its group, and the bar shows the one last picked. The menu is yours, opened from `onVariants`, so it can hold what your app needs.
