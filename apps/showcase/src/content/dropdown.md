---
aka: [Select, NativeSelect, Native Select]
title: Dropdown
kind: control
description: Pick one value from a list.
source: packages/component/src/molecules/Dropdown.jsx
parts:
  - Dropdown
examples:
  - basic
  - scrollable
  - dropdown-stepper
  - multi-select
tags:
  - domain/components
---

```jsx
import { Dropdown } from '@kolkrabbi/kol-component'

<Dropdown value={font} onChange={setFont} options={[{ value: 'grotesk', label: 'Grotesk' }, { value: 'serif', label: 'Serif' }]} />
```

Use it to pick one of a few values. For actions, use a Menu. For a long list you search, use a Combobox.
