---
aka: [Input Group, PasswordInput, Password Input]
title: Input
kind: control
description: A field for one line of text or a number.
was: [SearchInput, LabeledControl]
related: [Field, SegmentedField, Stepper, Textarea]
source: packages/component/src/atoms/Input.jsx
parts:
  - Input
  - SearchInput
  - FieldPair
  - PasswordInput
examples:
  - basic
  - text
  - geometry
  - icon
  - group
  - search
  - search-expanding
  - password
  - stepper
  - input-mode
  - rail
  - error
  - disabled
  - size
tags:
  - domain/components
---

```jsx
import { Input, LabeledControl } from '@kolkrabbi/kol-component'

<LabeledControl size="md" label="Name" htmlFor="name" description="It shows on your profile.">
  <Input id="name" size="md" value={name} onChange={(e) => setName(e.target.value)} />
</LabeledControl>
```

`LabeledControl` gives a field its label and a line under it; every field on this page takes one. Use `onChange` to follow every key, or `onCommit` to get the text once, when the person is done. SearchInput is the Input you search with. A code typed one character to a box is an SegmentedField.
