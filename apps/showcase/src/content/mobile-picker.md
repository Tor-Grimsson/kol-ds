---
title: MobilePicker
description: A press on mobile that opens a list in a rail.
related: [MobileFiles, PhoneScreen, PhoneRail, MenuDropdown]
source: packages/shell/src/MobilePicker.jsx
parts:
  - MobilePicker
examples:
  - basic
  - icon
  - groups
tags:
  - domain/components
  - pattern/mobile-screen
---

```jsx
import { MobilePicker } from '@kolkrabbi/kol-shell'

<MobilePicker label="Period" value={period} onPick={setPeriod} options={[
  { value: 'all', label: 'All time' },
  { value: '2026', label: '2026' },
]} />
```

The list rises from the foot of the screen, and a pick closes it. Use it on mobile where a desk has a MenuDropdown.
