---
title: Board
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: One game on a board
sources:
  - apps/chess/src/screens/Analysis.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/chess
related:
  - "[[INDEX|Chess]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-chess-home|Chess home]]"
  - "[[02-games|Games]]"
  - "[[04-play|Play]]"
---

# Board

One game on a board: replay it, look for better moves, review it.

![[../_assets/chess/board.png]]

## Address

`/a/analysis`

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Board lit; its main menu has File and View |
| Left rail | the other games, with a field that filters them |
| Canvas | the board |
| Right rail | Controls, Engine and Review |
| Dock | the transport, Flip, Setup position |

## Host

Nothing. A game arrives through `lib/gameHandoff.js`.

## Parts

`EditorShell`, `LeftRail`, `EditorRightRail`, `ToolRail`, kol-chess's board. The parts are in [[../../04-compositions/08-chess-system|Chess system]].

## Keys

← → step, Space plays, Home and End jump, `F` flips. ⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

The left rail's field filters its own list. None of its own. ⌘K finds games, players, openings and screens from here.

## Phone

Under 768 the switcher goes. The canvas stands on top, the dock under it, and the rails under that in their own scroll.

## States

Empty: the starting position. A PGN that does not parse falls back to it.
