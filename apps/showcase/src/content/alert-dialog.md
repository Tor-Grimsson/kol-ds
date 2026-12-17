---
aka: [Alert Dialog]
title: AlertDialog
description: A window that asks before something happens and waits for the answer.
source: packages/component/src/organisms/AlertDialog.jsx
parts:
  - AlertDialog
examples:
  - basic
  - danger
tags:
  - domain/components
---

```jsx
import { AlertDialog } from '@kolkrabbi/kol-component'

<AlertDialog open={open} title="Leave without saving?" action="Leave" onCancel={close} onAction={leave} />
```

It does not close on a press outside: the person has to choose. Escape is the same as Cancel. For a window that does more than ask, use a ModalShell.
