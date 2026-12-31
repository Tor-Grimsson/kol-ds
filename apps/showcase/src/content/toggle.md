---
aka: [IconToggle, Icon Toggle]
title: Toggle
kind: control
description: A button that stays on until you press it again.
was: [IconToggle]
source: packages/component/src/atoms/Toggle.jsx
parts:
  - Toggle
examples:
  - basic
  - icon
  - primary
  - plain
  - boxed
  - disabled
tags:
  - domain/components
---

```jsx
import { Toggle } from '@kolkrabbi/kol-component'

<Toggle icon="bookmark" pressed={on} onChange={setOn}>Bookmark</Toggle>
```

Use it for one thing that is on or off. For a set of them, use a ToggleGroup.
