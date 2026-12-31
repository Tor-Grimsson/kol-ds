---
title: PhoneRail
description: A phone's editing screen, with one rail over the picture.
related: [MobileScreen, ControlSlider, TabsRow]
source: packages/component/src/organisms/PhoneRail.jsx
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

An upright tablet gets the same rail, from the foot, 8 off the sides.

Everything in the rail takes `data-density="phone"`: round controls 32 high with a press of 44, tabs 40, fields and big buttons 44, menu rows 44, list rows 48, type 16 over 20, icons 20, chevrons 12. Set the same attribute on any container to give its controls, and the windows opened from it, the same sizes.

PhoneNav is the bar at the foot of an app's own pages: its places, the icon over the name. It is round at both ends and stands 21 above the foot of the screen, as wide as its places. Past four places it has three and More. A place's `menu` opens its pages over the bar, and `tools` makes it a working screen's bar.

PhonePage is a list screen: the large title, then one column of PhoneRow on the margin of 16. PhoneRailPage is a window: a title, Done and a form or list, in the rail's `catalog`. PhoneDeskOnly stands in for a screen a phone does not carry.

A ControlSlider under a finger moves slower the further the finger is off the track: half at 40, a tenth at 120. While one is dragged only its row is drawn, so the whole picture shows. To hide the bars yourself, put `data-phone-bars-hidden` on an element round them: PhoneTopBar, PhoneRail and PhoneNav are gone until you take it off. A tap on PhoneHoldButton runs its first action, a hold or the down arrow opens them all.
