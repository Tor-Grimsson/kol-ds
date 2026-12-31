---
aka: [Label, Field, FieldLabel, Field Label, FieldDescription, Field Description, FieldContent, SettingsRow, Settings Row, SettingsSwitch, SettingsChoice]
title: LabeledControl
description: A label, a control, its help and its error, as one.
was: [Field, SettingsRow]
related: [FieldError, Input, Textarea, Checkbox, Switch, RadioGroup, MenuDropdown]
source: packages/component/src/molecules/LabeledControl.jsx
parts:
  - LabeledControl
  - LabeledControlSection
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
  - sentence
  - choice
  - group
  - error
  - readout
tags:
  - domain/components
---

```jsx
import { Input, LabeledControl } from '@kolkrabbi/kol-component'

<LabeledControl size="md" label="Email" description="Only for the receipt.">
  <Input size="md" type="email" />
</LabeledControl>
```

LabeledControl ties its parts together for you: the label points at the control, the `description` and the `error` are read out with it, and an error marks it invalid. `size="md"` is for a form and `sm` for a tool's rail. A row of settings takes `align`: `end` puts the control at the right end, `fill` lets it fill the row. LabeledControls stand 16 apart in a FieldGroup, and sets stand 24 apart.

A `sentence` row is for a rule that is on or off: the words wrap, the `description` follows them on the same line, and the switch stands at the end. A `readout` row is for a value that is read and not set: `label`, the value as `children`, and `hint` at the end. Put `readout` rows in a grid of three columns and their values line up.

```jsx
<div className="grid grid-cols-[1fr_auto_auto] gap-x-3 gap-y-1">
  <LabeledControl readout label="Stem" hint="from n">92</LabeledControl>
  <LabeledControl readout label="Cap height" hint="from H">700</LabeledControl>
</div>
```
