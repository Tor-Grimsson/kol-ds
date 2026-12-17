---
aka: [Dropdown Menu]
title: Menu
description: A Menu runs a command, and a Dropdown picks a value.
related: [Dropdown, ContextMenu, MenuBar]
source: packages/component/src/molecules/Menu.jsx
parts:
  - Menu
  - MenuTrigger
examples:
  - basic
  - icons
  - checkboxes
  - pick-one
  - search
  - menu-list
  - menu-float
tags:
  - domain/components
---

```jsx
import { Menu, MenuTrigger } from '@kolkrabbi/kol-component'

<Menu
  trigger={({ open, props }) => <MenuTrigger open={open} {...props}>Edit</MenuTrigger>}
  items={[{ label: 'Rename', onClick: rename }, { divider: true }, { label: 'Delete', tone: 'danger', onClick: remove }]}
/>
```

A Menu runs a command: each row does something when you pick it, and the button keeps its name. A Dropdown picks a value and shows it on its button.

The rows are data. A row with `items` opens a submenu beside it.
