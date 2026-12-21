---
aka: [CopyButton, Copy Button, CloseButton, Close Button, ActionButton, Action Button, RowMenuButton, Row Menu Button, ButtonDisclosure, Button Disclosure, Link]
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
  - secondary
  - inverse
  - accent
  - outline
  - ghost
  - danger
  - text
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

<Button variant="inverse" onClick={save}>Save</Button>
```

Set the look with `variant` and the height with `size`. With an `href` the button is a link.
