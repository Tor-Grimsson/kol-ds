---
aka: [Sonner]
title: Toast
description: A short message that floats up for a moment.
related: [Alert]
source: packages/component/src/molecules/Toast.jsx
parts:
  - Toast
examples:
  - basic
  - in-place
tags:
  - domain/components
---

```jsx
import { ToastHost, toast } from '@kolkrabbi/kol-component'

<ToastHost />
toast({ message: 'Saved', action: 'Show in Files', onAction })
```

Mount one ToastHost at the root of the app, then call `toast()` from anywhere. One shows at a time, for four seconds, and a new one takes its place.
