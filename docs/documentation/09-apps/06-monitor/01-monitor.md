---
title: Monitor app
type: reference
status: active
created: 2026-12-26
updated: 2026-12-27
description: Its frame, Home and working screens
sources:
  - packages/shell/src/ChassisHome.jsx
  - packages/shell/src/PhoneNav.jsx
  - packages/shell/src/OutputFrame.jsx
  - packages/component/src/organisms/RailFile.jsx
  - packages/component/src/organisms/RailModules.jsx
  - packages/component/src/organisms/RailRack.jsx
  - packages/component/src/utilities/ChassisEditor.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/hardware
related:
  - "[[INDEX|Monitor]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/13-controls-system|Hardware system]]"
  - "[[../../04-compositions/30-search-system|Search system]]"
  - "[[../../10-products/02-chassis/05-the-middle|What the middle may hold]]"
---

# Monitor app

Patches are built on Create, played in Rack, on Stage or on the open Field, and kept on Home. On the Chassis since 2026-12-26.

![[../_assets/monitor/home.png]]

![[../_assets/monitor/rack.png]]

## Address

| Screen | Address | Stands |
|---|---|---|
| Home (Recents) | `/` | beside Home's rail |
| Saved | `/saved` | beside Home's rail |
| Search results | `/search` | beside Home's rail |
| Library, a patch, a module | `/library`, `/library/patch/:name`, `/library/module/:type` | beside Home's rail |
| Create | `/create` | beside the switcher |
| Rack | `/rack`, `/rack/preset/:name`, `/rack/patch/:id` | beside the switcher |
| Stage | `/stage`, `/stage/:name` | beside the switcher |
| Field | `/field`, `/field/preset/:name` | beside the switcher |

Settings is a window. `/settings` opens it over Home.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Home rail | the title menu (Walkthrough, links, Shortcuts, Settings), the search field, Recents, Saved, every screen, Media when signed in, Settings, the account at the foot |
| Top bar | Back, Forward, the path, New Rack |
| Switcher | the mark, Home, Library, Create, Rack, Stage, Field; Media when signed in and Settings at the foot |
| Left rail | Create, Rack and Field: the modules, in Edit, Rack and Library. Stage: the stages, or the modules in edit mode |
| Canvas | the rack in its case, the stage's monitor, or the open field |
| Right rail | Create: the case. Rack and Field: View, Patch table, Presets. Stage: its settings or the patch table |
| Dock | run, mute, lock, cables, show, output, add a module; each screen has its own list |
| Output | the patch's picture at the bottom right, on Rack and Field |
| Windows | Settings, shortcuts, sign-in |

## Host

The modules and their registry, the routing, the render loop, the presets and saved patches, and which module's picture is the output. None of it is in KOL.

## Parts

The frame: `RailSwitcher`, `HomeRail`, `ChassisHome`, `CatalogFrame`, `BrowserTopBar`, `PhoneNav`, `CommandOverlay`, `HubSettingsRail frame="window"`, `WindowSignIn`, `RailFile`, `MediaLibrary`.

The working screens: `ChassisEditor docked`, `RailModules`, `RailRack`, `ToolRail`, and kol-hardware's module faces and controls.

The output and the open field: `OutputFrame` (kol-shell, moves and resizes), `ModuleFrame variant="outline"`, `ModuleBody` and `ModuleUnit` (kol-hardware). The rails take their sections as children: [[../../03-components/01-inventory|inventory]].

The files are in `kol-monitor/src`: the frame in `chassis/`, the screens in `pages/`, `rack/`, `stage/` and `field/`.

## Keys

| Key | Does |
|---|---|
| Alt and 1 to 6 | goes to a screen |
| ⌘K | the search modal; on Create, Rack and Field it adds a module |
| `,` | Settings |
| `S` | shortcuts, in `CommandOverlay mode="shortcuts"` |
| `\` | hides the switcher |
| `[` and `]` | the left and the right rail |

The rack's and the stage's own keys are in the app's shortcuts window.

## Search

One kol-search model over saved patches, shipped patches, stages and modules. Home's field, the results place and ⌘K all read it. The rules are on [[../../04-compositions/30-search-system|Search system]].

## Mobile

Under 768 the switcher gives way to `PhoneNav` with every screen and Settings. The phone layout of the working screens is not built.

## States

Signed out it works and keeps saves in the browser. Signed in, saves sync and Media opens. The style is Kolbox unless Classic is saved.
