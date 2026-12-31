---
title: MenuSelect
kind: control
description: A regular button that opens a menu, for actions and settings that tick or pick.
related: [Menu, MenuDropdown]
source: packages/component/src/molecules/MenuSelect.jsx
parts:
  - MenuSelect
examples:
  - basic
  - submenu
  - shortcuts
  - icons
  - checkboxes
  - preferences
  - filter
  - radio-group
  - destructive
  - avatar
  - complex
tags:
  - domain/components
---

```jsx
import { MenuSelect } from '@kolkrabbi/kol-component'

<MenuSelect label="View" items={[{ label: 'Status bar', type: 'checkbox', checked: bar, onClick: toggleBar }]} />
```

A regular button that opens a menu: actions, and settings that tick or pick. The button keeps its name. To pick one value the button shows, use a MenuDropdown.

Rows are Menu's: actions, `type: 'checkbox'` rows, `{ group, value, onChange, rows }` radio groups, headings, lines, icons, shortcuts, `inset`, `disabled`, `tone: 'danger'` and `items` for a submenu. Checkbox and radio rows keep it open, Space too; Enter picks and closes; actions close it.

`variant` is Button's looks: `primary`, `secondary`, `outline`, `ghost` and `text`. `icon` puts an icon before the name, `iconOnly` draws it alone, and `avatar` takes the button's place. `size` is `xs`, `sm`, `md` or `lg`, and the rows follow. `chevron` adds a small chevron.

`tickVariant` is where the ticks stand: at the end, `start` before the names, or `checkbox`. `foot` is one button under the rows, such as Clear all, and it keeps the menu open. With `showTicked` a button with something ticked takes the accent and reads the first name and how many more.
