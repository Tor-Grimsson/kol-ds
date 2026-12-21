---
aka: [Radio Group]
title: RadioGroup
kind: control
description: A set of choices where only one can be picked.
source: packages/component/src/molecules/RadioGroup.jsx
parts:
  - RadioGroup
examples:
  - basic
  - description
  - choice
  - group
  - disabled
  - invalid
tags:
  - domain/components
---

```jsx
import { RadioGroup } from '@kolkrabbi/kol-component'

<RadioGroup options={['Small', 'Medium', 'Large']} value={size} onChange={setSize} aria-label="Size" />
```

Tab goes into the group and the arrow keys move the pick. For a long list, use a MenuDropdown.
