---
aka: [ResizeHandle, ResizablePanelGroup, Split view]
title: Resizable
description: Panels with a line between them to drag or key.
source: packages/component/src/molecules/Resizable.jsx
parts:
  - ResizableGroup
  - ResizablePanel
  - ResizableHandle
examples:
  - horizontal
  - vertical
  - nested
  - grip
  - edge
tags:
  - domain/components
---

```jsx
import { ResizableGroup, ResizablePanel, ResizableHandle } from '@kolkrabbi/kol-component'

<ResizableGroup direction="horizontal">
  <ResizablePanel defaultSize={30} minSize={20}>Layers</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Canvas</ResizablePanel>
</ResizableGroup>
```

Sizes are percent of the group. Drag the line, or focus it and use the arrows (Shift for bigger steps), Home and End. Outside a group, `ResizableHandle` is a line on one edge that tells you how far it was dragged, in pixels.
