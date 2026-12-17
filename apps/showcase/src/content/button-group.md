---
aka: [Button Group]
title: ButtonGroup
description: Buttons that belong together, in a row, a column or joined, and the split button.
related: [Button, ToggleGroup, Menu]
source: packages/component/src/molecules/ButtonGroup.jsx
parts:
  - ButtonGroup
  - ButtonSplit
examples:
  - basic
  - split
  - split-menu
  - split-icon
  - stack
  - joined
  - wrap
  - grid
tags:
  - domain/components
---

```jsx
import { Button, ButtonGroup, ButtonSplit } from '@kolkrabbi/kol-component'

<ButtonGroup>
  <Button tone="primary">Cancel</Button>
  <Button tone="inverted">Save</Button>
</ButtonGroup>

<ButtonSplit onClick={save} items={[{ label: 'Save a copy', onPress: saveCopy }]}>
  Save
</ButtonSplit>
```

A group holds actions. For a choice that stays on, use a ToggleGroup. A split button is two Buttons joined: the main action, and an arrow that opens a Menu of the others.
