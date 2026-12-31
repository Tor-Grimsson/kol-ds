---
title: MobileTools
description: A screen's tools on mobile, joined in one round bar.
related: [MobileWork, MobileStart, ToggleGroup, Menu]
source: packages/shell/src/MobileTools.jsx
parts:
  - MobileTools
examples:
  - basic
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/tools
---

```jsx
import { MobileTools } from '@kolkrabbi/kol-shell'

<MobileTools tools={[
  { icon: 'undo', label: 'Undo', onPress: undo },
  { icon: 'redo', label: 'Redo', onPress: redo },
]} />
```

Each tool is an icon, a word or both. `label` is its name for a screen reader and `text` stands beside the icon. A tool with `menu` opens it, and one with `pressed` is lit.
