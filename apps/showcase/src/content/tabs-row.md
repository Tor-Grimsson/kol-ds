---
aka: [Tabs]
title: TabsRow
description: A row of tabs that switches what a page shows, with the one you are on lit.
related: [TabsDocument, ToggleGroup]
source: packages/component/src/molecules/TabsRow.jsx
parts:
  - TabsRow
examples:
  - track
  - fill
  - choice
  - basic
  - chip
  - text
  - cell
tags:
  - domain/components
---

```jsx
import { TabsRow } from '@kolkrabbi/kol-component'

<TabsRow
  value={tab}
  onChange={setTab}
  tabs={[{ id: 'overview', label: 'Overview' }, { id: 'files', label: 'Files' }]}
/>
```

Use tabs to switch between views of the same page. Arrow keys move between them. For a choice that sets a value, use a ToggleGroup, or `variant="track"` with `choice` for two or three short options.

`variant="cell"` is for the few main views of one column: filled cells that share its width, each an icon over its word. The lit cell is on the ground behind the row, the unlit ones on a darker one.
