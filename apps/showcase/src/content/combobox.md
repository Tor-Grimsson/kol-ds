---
title: Combobox
kind: control
description: A field that filters a list as you type.
source: packages/component/src/molecules/Combobox.jsx
parts:
  - Combobox
examples:
  - basic
  - commit
tags:
  - domain/components
---

```jsx
import { Combobox } from '@kolkrabbi/kol-component'

<Combobox value={text} onChange={setText} options={[{ value: 'oslo', label: 'Oslo' }]} placeholder="Find a city" />
```

Use it when the list is too long to read through. For a few values, use a Dropdown.
