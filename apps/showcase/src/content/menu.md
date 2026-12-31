---
aka: [MenuDropdown Menu]
title: Menu
description: A Menu runs a command, and a MenuDropdown picks a value.
related: [MenuDropdown, ContextMenu, MenuBar]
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
  - phone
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

A Menu runs a command: each row does something when you pick it, and the button keeps its name. A MenuDropdown picks a value and shows it on its button. A MenuSelect is a Menu whose rows also tick or pick settings. An InputSuggest is a field that suggests as you type.

A row with `type: 'checkbox'` ticks on its own, and `{ group, value, onChange, rows }` is a radio group under a heading. Both keep the menu open on a press and on Space; Enter picks and closes. `tickVariant` puts the ticks at the end, at the `start`, or as a `checkbox` at the end, and `foot` is one button under the rows. A row's `mark` is a small node right after its name.

One menu is open at a time: opening a second closes the first.

The rows are data. A row with `items` opens a submenu beside it, or in place of the rows with `beside={false}`. A mouse opens it on hover and a click keeps it open; a tap opens it and a second tap closes it. A row with `avatar` shows a picture or initials in place of its icon. A menu opened from inside `data-density="phone"` has rows 44 high.
