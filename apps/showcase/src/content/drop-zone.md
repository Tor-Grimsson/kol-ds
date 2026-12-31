---
aka: [Drop Zone, Dropzone, File drop, Upload]
title: DropZone
description: A place to drop files on, laid round what is already there.
related: [VariableLoader, Files, AssetGrid]
source: packages/component/src/molecules/DropZone.jsx
parts:
  - DropZone
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { DropZone } from '@kolkrabbi/kol-component'

<DropZone label="Drop to import" onDrop={(data) => add(data.files)}>
  <Library />
</DropZone>
```

While files are held over it, a frame and the `label` say what a drop does. Only files from the computer count: a row or a layer dragged inside your app shows nothing and goes on to its own target. Without `onDrop` it takes nothing, as while an import runs.

`onDrop` gets the drop's `DataTransfer`, and the event after it for the place it landed. Read a dropped folder from `items` before your function returns. A drop has no keyboard form, so keep a Button beside it that opens the file picker.
