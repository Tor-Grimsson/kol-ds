---
title: MobilePlaces
description: An app's places as a list on mobile.
related: [HomeRail, MobileHome, PhoneRail, NavRow]
source: packages/shell/src/MobilePlaces.jsx
parts:
  - MobilePlaces
examples:
  - basic
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/places
---

```jsx
import { MobilePlaces } from '@kolkrabbi/kol-shell'

<MobilePlaces places={places} currentPath={path} onNavigate={go} onPicked={close} />
```

Its rows take what HomeRail's take, so an app hands the same data to its rail on the desktop and to this in a rail from the foot. Give it rows, or groups of them with a `label`. The row with the open `path` is lit.
