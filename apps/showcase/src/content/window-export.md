---
title: WindowExport
description: The Export window: what to export, its format and its size, with a picture of the result.
related: [WindowFrame, WindowNew, ModalShell]
source: packages/component/src/organisms/WindowExport.jsx
parts:
  - WindowExport
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { WindowExport } from '@kolkrabbi/kol-component'

{open && <WindowExport engine={engine} onClose={() => setOpen(false)} />}
```

Draw it while it is open. `engine` is the app's own: it names what can be exported, draws the picture and writes the files. The window keeps the last choices for the next time it opens.
