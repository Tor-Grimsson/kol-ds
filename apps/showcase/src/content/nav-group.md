---
title: NavGroup
description: A row in a Rail with rows under it, and an arrow at its right end that opens them.
related: [NavRow, Tree]
source: packages/component/src/molecules/NavGroup.jsx
parts:
  - NavGroup
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { NavGroup, NavRow } from '@kolkrabbi/kol-component'

<NavGroup icon="folder" label="Guides" count={2}>
  <NavRow label="Install" onClick={() => go('/install')} />
  <NavRow label="Your first page" onClick={() => go('/first')} />
</NavGroup>
```

The icons stay on one line and the rows under a group start on its name. Give it an `onClick` and pressing the row does that; the arrow alone then opens the group.

Use it for groups that fold in a Rail, two levels at most. For more levels, use a Tree.
