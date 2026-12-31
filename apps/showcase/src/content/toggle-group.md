---
aka: [Toggle Group, WorkViewToggle, Work View Toggle, ViewToggle, View Toggle, SegmentedToggle, Segmented Toggle]
title: ToggleGroup
kind: control
description: A choice that stays on, one or several.
was: [SegmentedToggle, ViewToggle]
source: packages/component/src/molecules/ToggleGroup.jsx
parts:
  - ToggleGroup
examples:
  - basic
  - outline
  - segmented
  - multiple
  - text
  - tiles
  - vertical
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

Use it to pick between a few choices that all fit on screen. For longer lists, use a MenuDropdown.

`columns` stands the choices as tiles, that many to a row, and `groups` puts them under titles. The arrow keys then move across and down, and a press picks.
