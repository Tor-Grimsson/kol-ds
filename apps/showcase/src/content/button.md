---
title: Button
kind: control
description: Starts an action, or goes to a page when it has an address.
related: [ButtonGroup, Toggle]
source: packages/component/src/atoms/Button.jsx
parts:
  - Button
examples:
  - basic
  - primary
  - outline
  - secondary
  - ghost
  - destructive
  - link
  - icon
  - with-icon
  - rounded
  - spinner
  - with-a-tick
  - group
  - size
  - as-link
tags:
  - domain/components
---

```jsx
import { Button } from '@kolkrabbi/kol-component'

<Button variant="primary" onClick={save}>Save</Button>
```

Set the look with `variant` and the height with `size`. With an `href` the button is a link.
