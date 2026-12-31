---
aka: [Popover, PopoverEffect, AboutButton, About Button]
title: PopoverPanel
description: A card that opens from a button, for content that is not a list.
source: packages/component/src/utilities/Popover.jsx
parts:
  - PopoverPanel
  - AboutButton
examples:
  - basic
  - placement
  - window
  - effect
  - about-button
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

A window with an `anchor`, or `variant="window"`, opens beside it. On a phone's screen it stands at the foot, 8 from the sides.
