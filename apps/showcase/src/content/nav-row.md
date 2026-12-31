---
aka: [RailRow, Rail Row, RailSection, Rail Section]
title: NavRow
description: A row in a Rail that takes you to a place, lit when you are there.
related: [Tree]
source: packages/component/src/molecules/NavRow.jsx
parts:
  - NavRow
  - NavGroup
examples:
  - basic
  - link
  - nav-group
tags:
  - domain/components
---

```jsx
import { NavRow } from '@kolkrabbi/kol-component'

<NavRow icon="home" label="Home" selected={path === '/'} onClick={() => go('/')} />
```

Light the row of the page you are on with `selected`. For a group of rows that opens and closes, use a NavGroup.

```jsx
import { NavGroup, NavRow } from '@kolkrabbi/kol-component'

<NavGroup icon="folder" label="Guides" count={2}>
  <NavRow label="Install" onClick={() => go('/install')} />
  <NavRow label="Your first page" onClick={() => go('/first')} />
</NavGroup>
```

The icons stay on one line and the rows under a group start on its name. Give it an `onClick` and pressing the row does that; the arrow alone then opens the group.

Use it for groups that fold in a Rail, two levels at most. For more levels, use a Tree.
