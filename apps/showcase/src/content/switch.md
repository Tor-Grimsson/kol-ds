---
title: Switch
kind: control
description: Turns a setting on or off right away.
was: [ToggleSwitch]
source: packages/component/src/atoms/Switch.jsx
parts:
  - Switch
examples:
  - basic
  - description
  - sizes
  - disabled
tags:
  - domain/components
---

```jsx
import { Switch } from '@kolkrabbi/kol-component'

<Switch label="Autosave" checked={on} onChange={setOn} />
```

Use it for a setting that works the moment it is turned on. For a choice that is saved with a form, use a Checkbox.
