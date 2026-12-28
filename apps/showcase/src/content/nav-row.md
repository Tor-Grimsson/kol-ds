---
aka: [RailRow, Rail Row, RailSection, Rail Section]
title: NavRow
description: A row in a Rail that takes you to a place, lit when you are there.
source: packages/component/src/molecules/NavRow.jsx
parts:
  - NavRow
examples:
  - basic
  - link
tags:
  - domain/components
---

```jsx
import { NavRow } from '@kolkrabbi/kol-component'

<NavRow icon="home" label="Home" selected={path === '/'} onClick={() => go('/')} />
```

Light the row of the page you are on with `selected`. For a group of rows that opens and closes, use a NavGroup.
