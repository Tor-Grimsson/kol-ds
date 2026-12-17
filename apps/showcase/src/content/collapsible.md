---
title: Collapsible
description: A heading that opens and closes what is under it.
source: packages/component/src/molecules/Collapsible.jsx
parts:
  - Collapsible
examples:
  - basic
  - corners
  - open
tags:
  - domain/components
---

```jsx
import { Collapsible } from '@kolkrabbi/kol-component'

<Collapsible label="Details">…</Collapsible>
```

It opens and closes the way an Accordion does. Use it for one part on its own; for a stack where one is open at a time, use an Accordion.
