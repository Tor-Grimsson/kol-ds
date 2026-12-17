---
title: Textarea
kind: control
description: A field for longer text, over several lines.
source: packages/component/src/atoms/Textarea.jsx
parts:
  - Textarea
examples:
  - basic
  - field
  - button
  - rows
  - disabled
tags:
  - domain/components
---

```jsx
import { Textarea } from '@kolkrabbi/kol-component'

<Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note" />
```

It starts at three lines and can be pulled taller. Give it a label with `LabeledControl`.
