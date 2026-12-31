---
title: WindowFrame
description: The one window, with a list at the left, the output at the right and its buttons at the foot.
related: [Output, WindowExport, WindowNew, ModalShell, Stepper]
source: packages/component/src/organisms/WindowFrame.jsx
parts:
  - WindowFrame
examples:
  - basic
  - generator
  - motion
  - color-modes
  - export
  - export-shape
  - export-clip
  - library
tags:
  - domain/components
---

```jsx
import { WindowFrame } from '@kolkrabbi/kol-component'

{open && (
  <WindowFrame title="Export" kind="Frame" onClose={close} output={{ title: 'Preview', src: picture }} footer={buttons}>
    {controls}
  </WindowFrame>
)}
```

Draw it while it is open. `kind` is a quiet word after the title. Its content is KOL controls in `LabeledControlSection variant="window"`, or a spec drawn by `RailTweaks`.

`output` is the column at the right, as data: `Output`'s props, and what stands under the picture. Leave it out and there is no column. `aside` takes a node in its place.

With `steps` a list of them stands at the left. A step may have an `icon`, a group is `{ label, items }`, and `search` puts a field over them. On mobile it shows `phone` in a rail from the foot. Without one the window stands in a single column there, and scrolls as one.
