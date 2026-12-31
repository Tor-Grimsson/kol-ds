---
title: MobileWork
description: A screen on mobile where one thing is made.
related: [MobileTools, PhoneRail, ChassisEditor]
source: packages/shell/src/MobileWork.jsx
parts:
  - MobileWork
examples:
  - mobile-work
  - mobile-work-tools
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/work
---

```jsx
import { MobileWork } from '@kolkrabbi/kol-shell'

<MobileWork zoom title="Harbour" sub="Drafts" onBack={back} rail={{ tools, rows }}>
  <img src={picture} alt="" />
</MobileWork>
```

MobileWork is where one thing is made. The picture fills the screen behind the controls and starts below the top row. With `zoom` KOL moves it; without, the app moves its own and says so with `moved`. The controls stand in a `rail`, or as `tools` in a bar.
