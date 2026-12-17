---
aka: [Label]
title: Field
description: One control with its label, its help and its error.
was: [LabeledControl, Label]
related: [Input, Textarea, Checkbox, Switch, RadioGroup, Dropdown]
source: packages/component/src/molecules/Field.jsx
parts:
  - Field
  - FieldLabel
  - FieldDescription
  - FieldError
  - FieldContent
  - FieldGroup
  - FieldSet
  - FieldLegend
  - FieldSeparator
examples:
  - form
  - description
  - textarea
  - select
  - slider
  - beside
  - checkbox
  - radio
  - switch
  - choice
  - group
  - error
tags:
  - domain/components
---

```jsx
import { Field, FieldLabel, FieldDescription, Input } from '@kolkrabbi/kol-component'

<Field>
  <FieldLabel>Email</FieldLabel>
  <Input type="email" />
  <FieldDescription>Only for the receipt.</FieldDescription>
</Field>
```

Field ties the parts together for you: the label points at the control, the help and the error are read out with it, and an error marks it invalid. Fields stand 8 apart inside, 16 apart in a FieldGroup, and sets stand 24 apart.
