---
title: TabsDocument
description: A strip of open documents over a canvas, each with its close, and a plus for a new one.
related: [Canvas, TabsRow]
source: packages/component/src/molecules/TabsDocument.jsx
parts:
  - TabsDocument
examples:
  - basic
  - pinned
tags:
  - domain/components
---

```jsx
import { TabsDocument } from '@kolkrabbi/kol-component'

<TabsDocument tabs={open} value={current} onChange={setCurrent} onClose={close} onNew={create} />
```

The tab you are on shows its close; the others show it on hover. A dot marks a document with unsaved changes until the pointer comes near. The arrow keys move between the tabs, and a middle click closes one. A pinned tab shows its icon alone and cannot be closed. `size="sm"` is the lower strip, as high as an `xs` control, and `size="32"` is as high as a medium one.
