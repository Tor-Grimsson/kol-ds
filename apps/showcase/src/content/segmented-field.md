---
aka: [Input OTP]
title: SegmentedField
kind: control
description: A code typed one character to a box, such as the one a sign-in sends by email.
related: [Input, LabeledControl]
source: packages/component/src/molecules/SegmentedField.jsx
parts:
  - SegmentedField
examples:
  - basic
  - digits
  - separator
  - disabled
  - controlled
  - invalid
  - four-digits
  - form
tags:
  - domain/components
---

```jsx
import { SegmentedField } from '@kolkrabbi/kol-component'

<SegmentedField digits value={code} onChange={setCode} onComplete={signIn} aria-label="Code" />
```

It is one field drawn as boxes: type, paste a whole code, go back with Backspace, and move between the boxes with the arrow keys. For values that belong together, such as X and Y, use two Inputs side by side.

`invalid` marks a wrong code in red and `valid` a right one in green. `groups` splits the boxes, as many groups as you like, with a bridge between.
