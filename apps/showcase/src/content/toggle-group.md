---
aka: [Toggle Group]
title: ToggleGroup
kind: control
description: Joined buttons where one stays on, or several.
was: [SegmentedToggle, ViewToggle]
source: packages/component/src/molecules/ToggleGroup.jsx
parts:
  - ToggleGroup
examples:
  - basic
  - single
  - text
  - vertical
  - track
  - icons
  - disabled
tags:
  - domain/components
---

```jsx
import { ToggleGroup } from '@kolkrabbi/kol-component'

<ToggleGroup
  ariaLabel="View"
  value={view}
  onChange={setView}
  options={[
    { value: 'grid', icon: 'grid', ariaLabel: 'Grid' },
    { value: 'list', icon: 'list-bullet', ariaLabel: 'List' },
  ]}
/>
```

Use it to pick between a few choices that all fit on screen. For longer lists, use a Dropdown.
