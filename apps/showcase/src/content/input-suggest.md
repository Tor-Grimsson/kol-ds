---
aka: [Combobox, Autocomplete]
title: InputSuggest
kind: control
description: A field with a list under it that filters as you type.
source: packages/component/src/molecules/InputSuggest.jsx
parts:
  - InputSuggest
examples:
  - basic
  - commit
tags:
  - domain/components
---

```jsx
import { InputSuggest } from '@kolkrabbi/kol-component'

<InputSuggest value={text} onChange={setText} options={[{ value: 'oslo', label: 'Oslo' }]} placeholder="Find a city" />
```

A field that suggests as you type. Use it when the list is too long to read through. For a few values, use a MenuDropdown; for actions, a Menu; for settings that tick or pick, a MenuSelect.
