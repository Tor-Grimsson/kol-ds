---
aka: [Dialog]
title: ModalShell
description: A window over the page that asks for something and waits.
source: packages/component/src/molecules/ModalShell.jsx
parts:
  - ModalShell
examples:
  - basic
  - share
  - scrolling
  - move-and-resize
  - preview-window
  - in-place
  - modal
  - modal-header
  - fullscreen-overlay
  - login
tags:
  - domain/components
---

```jsx
import { ModalDialog } from '@kolkrabbi/kol-component'

<ModalDialog open={open} onClose={() => setOpen(false)} title="Rename file" footer={buttons}>…</ModalDialog>
```

ModalDialog opens a ModalShell over the page. Escape and a press outside close it, and the focus goes back to the button that opened it. `blocking={false}` takes the dim away and lets a press beside the window reach the page. `place`, `{ x, y }` in px, is where a window opens until it is moved.

To ask one question before something happens, use an AlertDialog.
