---
title: Chassis overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-28
description: What Chassis is and where it is written
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Chassis]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/26-kolbox-system|Kolbox style]]"
  - "[[../../09-apps/INDEX|Apps]]"
---

# Chassis overview

## Parts

| Part | From | What it is |
|---|---|---|
| `CatalogHome` | kol-shell | Home, the app's first screen |
| `HomeRail` | kol-component | Home's rail: the places, the account |
| `BrowserTopBar` | kol-shell | The path and the create buttons over Home |
| `EditorShell` | kol-component | An editor screen's frame, the canvas in the middle |
| `RailSwitcher` | kol-component | The narrow rail that moves between screens |
| `LeftRail` | kol-component | Where you are in the file |
| `EditorRightRail` | kol-shell | Settings for the selection or the screen |
| `ToolRail`, `Transport` | kol-shell | The dock |
| `HubSettingsRail` | kol-shell | The settings window |
| `PhoneNav` | kol-shell | The bar at the foot under 768 |

The whole map, region by region: [[../../04-compositions/29-chassis|Chassis]].

## Adding it

The Chassis has no package of its own. Its parts come from two:

```sh
pnpm add @kolkrabbi/kol-component @kolkrabbi/kol-shell
```

Home:

```jsx
import { HomeRail } from '@kolkrabbi/kol-component'
import { CatalogHome } from '@kolkrabbi/kol-shell'

<CatalogHome sidebar={<HomeRail title="Chess" homeMenu={menu} items={places} account={account} />}
  topBar={bar} view="grid" cards={files} />
```

An editor screen:

```jsx
import { EditorShell, LeftRail } from '@kolkrabbi/kol-component'
import { EditorRightRail, ToolRail } from '@kolkrabbi/kol-shell'

<EditorShell docked left={<LeftRail />} right={<EditorRightRail />} toolbar={<ToolRail />}>
  {canvas}
</EditorShell>
```

The steps in order, and the form for a library of documents: [[../../04-compositions/29-chassis|Chassis, Building one]].

## Rules

- Kolbox is not the Chassis. [[../../04-compositions/26-kolbox-system|Kolbox]] is a Style, values only. An app that takes Kolbox's colours and not this frame is built wrong.
- Left is where you are. Right is settings. They never swap and never mix.
- One ground. Regions are parted by a 1px line, not by a gap, a card or a second fill.
- Only what floats has a shadow: the dock, a menu, a window.
- Nothing in a rail has a fill at rest. The open place is lit in `--kol-ui-selected`.
- A menu opens under its button, 4 below.
- A focus ring shows only once Tab is pressed, and an app writes none of its own: [[../../03-components/05-control-chrome|the control chrome law]].
- The app's keys open in the command window: `CommandOverlay` with `mode="shortcuts"`, the same list Settings shows. Never `ShortcutsOverlay` as a modal of its own.
- Which sections and rows a Rail holds, and their order, is the app's content. Set it by composition or a prop, never a fork and never a ticket. The look and the parts are KOL's.
- A rail is 240 wide and the switcher 49. An editor's rails resize by their canvas edge; Home's does not.
- A part a Chassis page names and KOL lacks is a ticket here, never a copy in the app.

## Where

| What | Page |
|---|---|
| The regions, the flow, the house rules and how to build one | [[../../04-compositions/29-chassis\|Chassis]] |
| Every app that stands in it, a page per feature | [[../../09-apps/INDEX\|Apps]] |
| A Style, which is values only and not the frame | [[../../04-compositions/26-kolbox-system\|Kolbox style]] |

## Its apps

| App | State |
|---|---|
| fxr | The origin |
| Folio | On it, partly on a phone |
| Chess | On it, on a phone too |
| record | Off it for Home, Home rail and top bar. The rest comes with Folio |

The name is for docs and speech. No component, class or package carries it. Its parts are in kol-component and kol-shell.
