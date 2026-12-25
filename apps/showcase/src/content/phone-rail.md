---
title: PhoneRail
description: A phone's editing screen, with one rail over the picture.
related: [MobileScreen, ControlSlider, TabsRow]
source: packages/shell/src/PhoneRail.jsx
parts:
  - PhoneRail
  - PhoneTopBar
  - PhoneButton
  - PhoneCatalog
  - PhoneNav
  - PhoneHoldButton
examples:
  - phone-screen
  - phone-nav
tags:
  - domain/components
---

```jsx
import { PhoneRail, PhoneTopBar } from '@kolkrabbi/kol-shell'

<PhoneTopBar ref={bar} title="Orbit" onName={openCatalog} />
<PhoneRail rest={rest} onRest={setRest} top={bar} head={controls}>…</PhoneRail>
```

The rail lies over the stage and never beside it, so the picture never moves when the rail does. It rests at 163, at 45% of the screen, or up to the top bar's foot. The top bar has no band: the picture shows between its controls.

Everything in the rail takes `data-density="phone"`: controls 44, menu rows 44, list rows 48, type 16 over 20, icons 20, chevrons 16. Set the same attribute on any container to give its controls, and the windows opened from it, the same sizes.

PhoneNav is the bar at the foot of an app's own pages: its places, the icon over the name. An editing screen draws PhoneRail there and no PhoneNav.

A ControlSlider under a finger moves slower the further the finger is off the track: half at 40, a tenth at 120. While one is dragged only its row is drawn, so the whole picture shows. A tap on PhoneHoldButton runs its first action, a hold or the down arrow opens them all.
