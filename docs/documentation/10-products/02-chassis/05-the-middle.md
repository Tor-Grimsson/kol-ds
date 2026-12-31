---
title: What the middle may hold
type: reference
status: active
created: 2026-12-26
updated: 2026-12-30
description: What the app may put between the rails
aliases:
  - the middle
  - what the middle may hold
  - parts bigger than a rail
sources:
  - packages/shell/src/DocsArticle.jsx
  - packages/hardware/src/frames/ModuleBody.jsx
  - packages/hardware/src/frames/ModuleUnit.jsx
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Chassis]]"
  - "[[04-phone|Chassis on mobile]]"
  - "[[../INDEX|Products]]"
  - "[[../../INDEX|KOL documentation]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../05-chess/INDEX|Chess product]]"
  - "[[../../09-apps/06-monitor/01-monitor|Monitor app]]"
  - "[[../08-docs/INDEX|Docs, the product]]"
---

# What the middle may hold

The [[../../04-compositions/29-chassis|Chassis]] owns the frame. The canvas in the middle is the app's.

| What | Whose it is | The rule | Chess's example |
|---|---|---|---|
| The frame: rails, bar, dock, their sizes and rows | The Chassis | The app fills them and resizes nothing | the switcher, Home's rail, `PhoneNav`, `PhonePage` and `PhoneRail` (kol-shell) |
| The middle (the canvas) | The app | It may hold parts bigger than any rail: a board set, a card grid, a written page, a table | Board, Games, The bot, Statistics |
| A big part | KOL in its own package, or the app when no other app would use it | Built from KOL tokens and smaller KOL parts | `ChessDeskSet`, chess's own (`kol-chess/src/chess/`) |
| A rail's limits: 380 wide, rail rows | The rails | They hold on rails only; nothing in the middle is squeezed to them | the board is 756 wide at 1440 by 900 |
| An app file | The app | It lays parts out and draws nothing itself | `kol-chess/src/screens` |

The phone side is [[04-phone|Chassis on mobile]].

## Worked case

| Screen | Part | Package | Its job |
|---|---|---|---|
| Board and Play, at a desk | `ChessDeskSet` | the app's own | The set wired: the player bars, the board, the panel with its cells, foot, small actions and the gear |
| Board and Play, on a phone | `ChessPhoneSet` | the app's own | A player's row, the board edge to edge, the other row; what is left under them is the rail's |
| Games, Statistics | `ChessResultBar` | the app's own | Wins, draws and losses as one bar, the count of games over it |
| Games | `ChessHoverBoard` | the app's own | A position on a small board, in a white card at the pointed row's end |
| Board, Explore | `ChessPanelRow`, `ChessExploreRow`, `GameArchiveOverlay` | the app's own | A fixed row of the desk panel, a move played from here, the archive over the desk board |
| Home | `CardSection` | kol-component | One section of the page in a box |
| Docs | `DocsArticle` | kol-shell | A written page beside the rail of its chapters, with the breadcrumb and On this page |
| Statistics | `TopStats`, `Card`, `CalendarHeatmap`, `RankedList`, `ProportionBar`, `Legend` | kol-dashboards | Figures, charts and ranked lists on cards |
| Statistics | `PageDocked` | kol-shell | The page's ground, its title and the controls beside it |
| Every screen | `Text` | kol-component | A line of words no other part draws |

Board at a desk:

![[_assets/middle-board-desk.png]]

Games:

![[_assets/middle-games.png]]

A written page:

![[_assets/middle-written-page.png]]

## Monitor, counted

kol-monitor on 2026-12-26: 140 hits, 88 of them in its dev pages, so 52 count.

| Hits | What | Goes onto |
|---|---|---|
| 7 | The open field's module frame, body and closed unit | `ModuleFrame variant="outline"`, `ModuleBody`, `ModuleUnit` (kol-hardware) |
| 5 | The field's level path, Group and Ungroup | `Breadcrumb` and `Button size="xs"` (kol-component) |
| 7 | The canvas ground on four screens | `ChassisEditor docked`, with `canvasBg` for another ground |
| 5 | The rack's case | `RackCase` and `RackRow` (kol-hardware) |
| 2 | The cables | `PatchCableOverlay` (kol-hardware) |
| 4 | The patch table's rail that no screen opens | Out of the app; the docked one is on KOL parts |
| 3 | The output frame, the dock's divider, the framerate | `OutputFrame`, `ToolRail` (kol-shell), `FpsChip` (kol-component) |
| 6 | Two links and a centred figure in the walkthrough, a parameter's name, two fades on the stage | `Text` for the words; the fades have no part |

## The check

The count of hand-made markup in the app's files is 0.

| Counts as a hit | Looked for |
|---|---|
| A plain element with a look | `div`, `span`, `p`, `li`, `ul`, `a`, `section`, `h1` to `h6`, `aside`, `header`, `footer`, `label`, `strong`, `em` or `small` carrying a colour, type, border, radius, shadow, opacity or ring class |
| A plain control | `button`, `input`, `select`, `table` or `textarea` |
| A look in a style | a `style` that sets a colour, background, border, shadow, font, radius or opacity |

1. Count every `.jsx` file under the app's `src`, leaving out tests, retired routes and dev pages (Monitor's `/dev`): pages no visitor can reach.
2. Count each element, control and style on its own, so one line may be several hits.
3. Layout classes (flex, grid, gap, padding, size) are not hits.
4. Chess's counter is `_local/retired/408-component-versions/528-chess-handmade/count.py`, run from the repo root. It reads line by line, so a tag split over two lines is not seen.
5. The number is the TOTAL it prints, not its lines: one line may be several hits.

A hit goes onto a KOL part or token. Where no part does the job, make it in the package it belongs to, never in the app.

That count does not see a KOL part in the wrong place. `tools/chassis-check.js` does, on live screens at desk width, and its total is 0:

```sh
node _local/retired/418-phone-check-runner/run.mjs tools/chassis-check.js <address> <screens.json>
```

| Counts as a hit | Looked for |
|---|---|
| A bar inside a bar | a `ToolRail`'s root inside another's, which is what a `Transport` in a `ToolRail` draws |
| A rail width set by the app | `--kol-rail-docked-w`, `--kol-editor-left-w` or `--kol-editor-right-w` set by anything but the theme or the rail's own drag |
| The settings window's rows in a rail | a `SettingsSections` inside a docked `Rail` |
| A Home with one view | a `ChassisHome` with its own `list`, no `controls.onView` and no `switch={false}` |

1. The screens are a JSON list of `{ name, at, open, wait }`, as the phone check's. The showcase's is `tools/chassis-showcase.json`.
2. The process ends on 0 only at total 0.
3. `ToolRail`, `SettingsSections` and `ChassisHome` say the same in the console in dev, once each.
4. A setting in the dock (a menu, a switch) is not counted: the page does not say which toggle is a tool.

## Wrong builds

| Build | Do this |
|---|---|
| The board squeezed into rail sizes | Give it the middle, at the size the canvas allows |
| A ground painted on a box inside the canvas | None: `ChassisEditor docked` paints `--kol-ui-canvas`. Another ground is its `canvasBg` |
| A look written on a plain element in the app | Use the KOL part or token; where none exists, make it in a package |
| A part that only one screen can use because it reads app files | Pass what it needs as props (`settings`, `labels`, `pages`) and move it into a package |
