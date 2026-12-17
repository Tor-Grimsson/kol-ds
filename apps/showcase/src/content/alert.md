---
title: Alert
description: A note on the page that asks for attention.
source: packages/component/src/molecules/Alert.jsx
parts:
  - Alert
examples:
  - basic
  - danger
  - action
  - no-icon
tags:
  - domain/components
---

```jsx
import { Alert } from '@kolkrabbi/kol-component'

<Alert title="Changes saved" description="Everyone with the link sees them now." />
```

An Alert stays on the page until what it says is no longer true. For a note that comes and goes, use a Toast.
