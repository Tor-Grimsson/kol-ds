---
title: SwitcherTools
description: A screen's own buttons in the switcher, under the spaces.
related: [RailSwitcher, TypeScreenChrome, ToolRail]
source: packages/component/src/organisms/RailSwitcher.jsx
parts:
  - SwitcherTools
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailSwitcher, SwitcherTools } from '@kolkrabbi/kol-component'

<RailSwitcher items={spaces} value={space} onSelect={pick} />
<SwitcherTools items={[{ value: 'font', icon: 'font', label: 'Font home' }]} value={tool} onSelect={(row) => setTool(row.value)} />
```

Draw it anywhere on a screen that has a RailSwitcher, and its rows stand in the switcher. With no switcher on the screen it draws nothing.
