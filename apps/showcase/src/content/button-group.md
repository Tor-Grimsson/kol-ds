---
aka: [Button Group, MobileActionsPill, Mobile Actions Pill]
title: ButtonGroup
description: Buttons that belong together, in a row, a column or one bar of icons, and the split buttons.
related: [Button, ToggleGroup, Menu]
source: packages/component/src/molecules/ButtonGroup.jsx
parts:
  - ButtonGroup
  - ButtonSplit
  - ToolSplit
  - ButtonExpand
examples:
  - basic
  - split
  - split-menu
  - tool-split
  - expand
  - stack
  - icons
  - wrap
  - columns
  - columns-icons
tags:
  - domain/components
---

```jsx
import { Button, ButtonGroup, ButtonSplit } from '@kolkrabbi/kol-component'

<ButtonGroup>
  <Button variant="primary">Cancel</Button>
  <Button variant="inverse">Save</Button>
</ButtonGroup>

<ButtonSplit onClick={save} items={[{ label: 'Save a copy', onPress: saveCopy }]}>
  Save
</ButtonSplit>
```

A group holds actions. For a choice that stays on, use a ToggleGroup: buttons joined in one bar, one of them lit, are its [Segmented](/components/toggle-group#segmented) example. A split button is two Buttons joined: the main action, and a chevron that opens a Menu of the others. A ToolSplit is an icon with a narrow chevron, for a tool bar or a play button. With no menu it has no chevron. A ButtonExpand opens sideways to what is in it: an Input, a Slider or more Buttons.
