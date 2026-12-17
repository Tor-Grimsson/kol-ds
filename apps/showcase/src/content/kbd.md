---
title: Kbd
description: A key to press, drawn as a small cap.
source: packages/component/src/atoms/Kbd.jsx
parts:
  - Kbd
  - KbdKeys
examples:
  - basic
  - keys
  - button
tags:
  - domain/components
---

```jsx
import { Kbd, KbdKeys } from '@kolkrabbi/kol-component'

<KbdKeys keys="⌘K" />
```

`Kbd` is one key. `KbdKeys` takes a whole shortcut and draws a cap for each key in it.
