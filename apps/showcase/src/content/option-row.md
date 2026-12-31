---
aka: [Option Row, List row, Pick row]
title: OptionRow
description: One row in a list you move through or pick from.
related: [Menu, CommandOverlay, Item, NavRow]
source: packages/component/src/molecules/OptionRow.jsx
parts:
  - OptionRow
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { OptionRow } from '@kolkrabbi/kol-component'

<OptionRow as="button" icon="palette" label="Color" onClick={open} />
```

Use it for a list of things to pick, one press each. `as="button"` makes the row a button, so the keyboard reaches it. `icon` stands before the label, and `trailing` is your own part at the end. `hint` is quiet text at the end of the label's line, and `description` a second line under it.

The row draws no list of its own. In a listbox, pass `role="option"` and `aria-selected` to it, with `active` on the row the arrows are on and `selected` on the picked one.
