---
aka: [Drawer, Sheet, Sidebar]
title: Rail
description: A surface along an edge of the screen.
source: packages/component/src/organisms/Rail.jsx
parts:
  - Rail
examples:
  - basic
  - side
  - backdrop
  - push
  - docked
  - resize
  - rail-header
  - file
tags:
  - domain/components
---

```jsx
import { Rail, RailHeader } from '@kolkrabbi/kol-component'

<Rail side="right" open={open} onClose={close} header={<RailHeader title="Filters" />}>…</Rail>
```

A Rail enters from an edge over the page, pushes the page aside, or stays docked at its edge. Escape and a press on the scrim close one that is over the page.

`footer` is a row pinned under the body. Docked, the Rail draws the line over it and its room, so give it the controls alone.

The head of an open file is a RailHeader with `file`: its name, its menu and when it was saved.
