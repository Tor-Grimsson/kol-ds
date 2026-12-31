---
aka: [Command]
title: CommandOverlay
description: The search window: find a page, a file or an action, and go.
source: packages/component/src/organisms/CommandOverlay.jsx
parts:
  - CommandOverlay
examples:
  - basic
  - long
  - tabs
tags:
  - domain/components
---

```jsx
import { CommandOverlay } from '@kolkrabbi/kol-component'

<CommandOverlay open={open} onClose={() => setOpen(false)} query={query} onQueryChange={setQuery}
  results={rows.filter((r) => r.label.toLowerCase().includes(query.toLowerCase()))} onSelect={go} />
```

You filter the rows; it draws them, moves the lit row with the arrows and hands the pick to `onSelect`. Bind ⌘K to open it; in an app's frame, `useFrameKeys` from kol-shell does. On a phone it is a full page with a close button beside the field.
