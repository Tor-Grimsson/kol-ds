---
title: Item
description: A row with a picture or an icon, a title, a description and actions.
was: [SpecList]
related: [Card, IconFrame, Divider]
source: packages/component/src/molecules/Item.jsx
parts:
  - Item
examples:
  - basic
  - open
  - list
  - filled
  - avatar
  - image
  - link
  - button-grip
  - step-list
tags:
  - domain/components
---

```jsx
import { Button, Item } from '@kolkrabbi/kol-component'

<Item
  icon="bell"
  title="New sign in"
  description="From a computer in Oslo."
  actions={<Button>Check</Button>}
/>
```

Use it for a list of things you can see at a glance and act on. Stack several in a column with a small gap, or with a Divider between them for a list of facts. A row with `href`, `onClick` or `children` lights on hover and darkens as it is pressed.
