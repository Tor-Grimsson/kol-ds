---
title: WindowNew
description: The New file window: the kinds of file, their sizes as tiles, and the picked size to change before Create.
related: [WindowFrame, WindowExport, ModalShell]
source: packages/component/src/organisms/WindowNew.jsx
parts:
  - WindowNew
examples:
  - basic
  - name-and-shapes
tags:
  - domain/components
---

```jsx
import { WindowNew } from '@kolkrabbi/kol-component'

<WindowNew open={open} onClose={close} kinds={kinds} kind={kind} onKind={setKind} groups={sizes} onCreate={create} />
```

A double click on a tile creates, and so does Enter. Escape closes. With `onSaveMine` there is a Save button, and the user's own sizes come first as My presets.

With `name` and `onName` there is a name field over the size fields, and Create is off while the name is empty or `nameError` is set. With `multiple` a press on a tile adds it or takes it away, there is no Width, Height or swap, and `onCreate` gets `sizes`, the picked ones with their ids.
