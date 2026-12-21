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

Its looks are `primary`, the field's fill, and `outline`, a line with no fill; while you type it has the blue line and no fill. The size sets the text and spacing, never the width.
