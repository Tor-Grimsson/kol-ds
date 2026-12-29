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
  - PhonePage
  - PhoneRow
  - PhoneRailPage
  - PhoneDeskOnly
examples:
  - phone-screen
  - phone-nav
  - phone-page
tags:
  - domain/components
---

```jsx
import { PhoneRail, PhoneTopBar } from '@kolkrabbi/kol-shell'

<PhoneTopBar ref={bar} title="Orbit" onName={openCatalog} />
<PhoneRail rest={rest} onRest={setRest} top={bar} head={controls}>…</PhoneRail>
```

On a narrow screen the rail lies over the stage, so the picture never moves when the rail does. It rests at its head or tabs, at 45% of the screen or under the part `half` names, or up to the top bar's foot. With no `head` there is no head row and the tabs stand under the grip. The top bar has no band: the picture shows between its controls.

On an upright tablet the rail stands at the right side, 360 wide, from the top bar to the foot. It has no handle and no drag there, and every rest is the same height, so draw a rail that comes and goes only while it is open, and close it with the press that opened it. `--kol-phone-rail-w` is its width there and 0 elsewhere: PhoneNav, PhonePage and PhoneScreen end where it begins, and your stage can do the same.

Everything in the rail takes `data-density="phone"`: controls 44 with a corner of 8, menu rows 44, list rows 48, type 16 over 20, icons 20, chevrons 12. Set the same attribute on any container to give its controls, and the windows opened from it, the same sizes.

PhoneNav is the bar at the foot of an app's own pages: its places, the icon over the name.

PhonePage is a list screen: the large title, then one column of PhoneRow on the margin of 16. PhoneRailPage is a window: a title, Done and a form or list, in the rail's `catalog`. PhoneDeskOnly stands in for a screen a phone does not carry.

A ControlSlider under a finger moves slower the further the finger is off the track: half at 40, a tenth at 120. While one is dragged only its row is drawn, so the whole picture shows. A tap on PhoneHoldButton runs its first action, a hold or the down arrow opens them all.
