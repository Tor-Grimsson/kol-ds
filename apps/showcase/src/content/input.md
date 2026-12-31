---
aka: [SearchInput, Search Input, PasswordInput, Password Input, Plain Stepper, RailField, Rail Field]
title: Input
kind: control
description: A field for one line of text or a number.
was: [SearchInput, PasswordInput]
related: [LabeledControl, InputGroup, SegmentedField, Stepper, Textarea]
source: packages/component/src/atoms/Input.jsx
parts:
  - Input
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
  - rail
  - text-style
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

`LabeledControl` gives a field its label and a line under it; every field on this page takes one. Use `onChange` to follow every key, or `onCommit` to get the text once, when the person is done. `type="search"` is the field you search with, and `type="password"` brings the eye. A code typed one character to a box is a SegmentedField.

The looks are `primary`, the field's fill, `outline`, a line, and `ghost`, nothing until you type; while you type each has the blue line and no fill.

On mobile the text is 16 at every size, so the phone does not zoom into the field. A `prefix` stands on one line, as wide as its words.
