---
title: Checkbox
kind: control
description: A box to tick.
was: [ToggleCheckbox]
source: packages/component/src/atoms/Checkbox.jsx
parts:
  - Checkbox
examples:
  - basic
  - description
  - group
  - invalid
  - disabled
tags:
  - domain/components
---

```jsx
import { Checkbox } from '@kolkrabbi/kol-component'

<Checkbox label="Send me news" checked={on} onChange={setOn} />
```

Use it to pick things in a list or a form. To turn a setting on right away, use a Switch.
