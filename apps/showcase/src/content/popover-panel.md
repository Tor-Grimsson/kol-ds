---
aka: [Popover]
title: PopoverPanel
description: A card that opens from a button, for content that is not a list.
source: packages/component/src/utilities/Popover.jsx
parts:
  - PopoverPanel
examples:
  - basic
  - placement
  - window
tags:
  - domain/components
---

```jsx
import { PopoverPanel, usePopover } from '@kolkrabbi/kol-component'

const popover = usePopover({ open, onOpenChange: setOpen })

<button ref={popover.refs.setReference} {...popover.getReferenceProps()}>Open</button>
<PopoverPanel popover={popover}>…</PopoverPanel>
```

`usePopover` takes `placement` and `offset`, and closes the card on Escape and a press outside.
