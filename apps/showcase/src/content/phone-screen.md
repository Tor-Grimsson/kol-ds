---
title: PhoneScreen
description: A phone's full screen, and the parts its pages are made of.
related: [PhoneRail, MobileScreen, Table]
source: packages/shell/src/PhoneScreen.jsx
parts:
  - PhoneScreen
  - PhoneLayout
  - PhoneTitleBar
  - PhoneFootBar
  - PhoneHero
  - PhoneTabs
  - PhoneCard
  - PhoneFigures
  - PhoneTable
  - PhoneValueRow
  - PhoneChips
  - PhoneStepper
  - PhoneSection
  - PhoneStrip
  - PhoneStack
  - PhonePress
  - PhoneListRow
  - PhoneCaption
  - PhoneWindow
  - PhoneWindowRail
examples:
  - phone-data
  - phone-start
  - phone-layout
tags:
  - domain/components
---

```jsx
import { PhoneScreen, PhoneTabs, PhoneCard, PhoneTable } from '@kolkrabbi/kol-shell'

<PhoneScreen bar={{ title: 'League', start: 'back', onStart: back }} foot={[{ icon: 'chevron-left', label: 'Back', onClick: back }]}>
  <PhoneTabs tabs={tabs} value={tab} onChange={setTab} />
  <PhoneCard title="Standings" flush><PhoneTable dense rows={rows} columns={columns} /></PhoneCard>
</PhoneScreen>
```

PhoneScreen is a screen that owns the whole phone: the title bar under the status band, the page, and a foot bar of its own. A screen with a foot bar does not show the app's places; one without passes `nav` and clears them.

An app's screen wires its data to these parts and holds no layout of its own. Every part stands on the phone's margin of 16 and its type scale, so two screens built from them line up without either naming a size. An app's own part takes the same type from `PHONE_TYPE`: `title`, `line1`, `line2` and `label` are the sizes, `regular` and `strong` the weights, `sans` the family, each a class string.

PhoneLayout is the frame round an app's screens: its title or title bar, the places bar at the foot, and one rail for menus and settings. The app passes its places and its content. `data-phone-bars-hidden` on it hides the places bar and a PhoneTopBar or PhoneRail inside it.

PhoneTitleBar is 44 high: the title centred, back or close at the left, a press or a menu at the right. PhoneFootBar is PhoneNav with `tools`: a round bar of up to five presses, the icon over its name, or icons alone with `footLabels={false}`.

A data page is PhoneTabs (37 high, a line under the lit one), PhoneChips (pills 32 high, round buttons before them), then PhoneCard after PhoneCard, 8 apart. In a card: PhoneFigures for the headline numbers in one outlined box, PhoneTable for rows (60 high, or 46 `dense` with every other row tinted), PhoneValueRow for a name and its value (48 high, a chevron when it opens a choice), PhoneStepper for one step either way.

PhoneTable's first column holds its place and takes the room left; the others have fixed widths and scroll sideways when they do not fit.

A start page is PhoneHero, then PhoneStack of PhonePress, 44 high: `field` for a choice that opens a window, `tone="accent"` for the screen's one filled press. PhoneSection names a run with its count and a press at the right; PhoneStrip scrolls cards sideways from the margin. PhoneListRow is a row of a full-screen list, 56 high, with `value` at its right. `variant="tile"` puts it on a fill of its own, the lit one inside the accent line; stand those in a PhoneStack.

PhoneWindowRail is a window over the screen: it comes up from the foot to just under the status band, 8 round it, and a swipe down or its cross closes it. PhoneWindow is its page, for a rail an app draws itself. PhoneCaption names what follows it.
