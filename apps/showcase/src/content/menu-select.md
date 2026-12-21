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

`variant` is Button's looks: `primary`, `secondary`, `outline`, `ghost` and `text`. `icon` puts an icon before the name, `iconOnly` draws it alone, and `avatar` takes the button's place. `size` is `xs`, `sm`, `md` or `lg`, and the rows follow.
