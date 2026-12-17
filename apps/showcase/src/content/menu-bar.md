---
aka: [Menubar]
title: MenuBar
description: The row of menus at the top of an app.
related: [Menu]
source: packages/shell/src/MenuBar.jsx
parts:
  - MenuBar
examples:
  - basic
  - app-mark
  - capsule
  - menu-item
tags:
  - domain/components
---

```jsx
import { MenuBar } from '@kolkrabbi/kol-shell'

<MenuBar app="Studio" menus={[{ label: 'File', items: [{ label: 'Save', kbd: '⌘S', onClick: save }] }]} />
```

Each menu's `items` are a Menu's rows. Once one menu is open, pointing at the next opens it.
