---
title: ToolRail
description: The editor's tools in one bar, along the bottom or down the side.
related: [Canvas, Transport]
source: packages/shell/src/ToolRail.jsx
parts:
  - ToolRail
examples:
  - basic
  - labels
  - labels-vertical
  - vertical
  - tool
tags:
  - domain/components
---

```jsx
import { ToolRail } from '@kolkrabbi/kol-shell'

<ToolRail tools={tools} value={tool} onChange={setTool} />
```

Each tool is named in a tooltip with its key. A tool with `more` has a chevron: it opens the rest of its group, and the bar shows the one last picked. To open the menu yourself, pass `onVariants`. A tool with `onClick` is an action; give it `lit` while what it switches is on. A mode's own tools go in a second bar with `variant="labels"`. For tools of your own, put ToolSplits in as children or at the `end`.
