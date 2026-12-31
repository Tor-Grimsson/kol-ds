---
title: RailAct
description: A small icon button for a rail's head and its sections.
related: [RailAppearance, RailLayout, Button, Tooltip]
source: packages/component/src/organisms/RailSections.jsx
parts:
  - RailAct
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailAct } from '@kolkrabbi/kol-component'

<RailAct icon="plus" label="Add a fill" onClick={add} />
<RailAct icon="eye" label="Hide" reason="Nothing is selected" />
```

The icon is 16 and `label` is its name and its tip. With `reason` it cannot be pressed, and its tip says why.
