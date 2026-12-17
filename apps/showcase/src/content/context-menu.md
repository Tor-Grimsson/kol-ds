---
aka: [Context Menu]
title: ContextMenu
description: A menu that opens where you right-click.
related: [Menu]
source: packages/component/src/molecules/ContextMenu.jsx
parts:
  - ContextMenu
examples:
  - basic
  - list
tags:
  - domain/components
---

```jsx
import { ContextMenu, MenuList, useContextMenu } from '@kolkrabbi/kol-component'

const menu = useContextMenu()

<div onContextMenu={menu.openAt}>…</div>
<ContextMenu menu={menu}><MenuList items={[{ label: 'Rename', onClick: rename }]} /></ContextMenu>
```

`useContextMenu` keeps where it opens. The rows are a Menu's.
