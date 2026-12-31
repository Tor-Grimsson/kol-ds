---
title: Tree
description: A list drawn as a tree, for files and for layers, with each step in and an arrow that opens a row.
was: [TreeRow, Layers]
related: [Files, LayerStack, LayerRow]
source: packages/component/src/molecules/Tree.jsx
parts:
  - Tree
  - TreeRow
  - LayerRow
  - LayerStack
examples:
  - basic
  - rail
  - counts
  - layers
  - layer-row
  - groups
tags:
  - domain/components
---

```jsx
import { Tree } from '@kolkrabbi/kol-component'

<Tree items={[{ id: 'src', label: 'src', children: [{ id: 'main', label: 'main.jsx' }] }]} />
```

Give it the list and it draws the rows. A row with `children` is a folder, solid, with an arrow; pressing the row picks it, and its arrow opens it. Pass `open` and `selected` to keep them yourself. `guides` draws a thin line down each open folder's step.

`groups` draws a list of things to place in place of a tree: rows in groups, each one pressed or, with `dragType`, dragged.

Each row is a TreeRow. A layer list draws its rows with `renderRow`: LayerStack is Tree with LayerRow, the same row with an eye, a lock, a rename and a drag.
