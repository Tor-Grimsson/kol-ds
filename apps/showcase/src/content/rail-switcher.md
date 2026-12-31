---
title: RailSwitcher
description: The narrow rail at the far left that switches between the spaces of an app.
related: [SwitcherTools, HomeRail, LeftRail, Rail]
source: packages/component/src/organisms/RailSwitcher.jsx
parts:
  - RailSwitcher
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailSwitcher } from '@kolkrabbi/kol-component'

<RailSwitcher value={space} onSelect={(row) => setSpace(row.value)} onMark={openMenu}
  items={[{ value: 'file', icon: 'file', label: 'File' }, { value: 'home', icon: 'home', label: 'Home' }]} />
```

From the top: the mark, which opens your main menu, a line, then the spaces. `foot` is the rows at the bottom. The lit row is `value`, and every row is named in a tooltip at its right.
