---
title: Statistics
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: The record in figures
sources:
  - apps/chess/src/screens/Stats.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/chess
related:
  - "[[INDEX|Chess]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-chess-home|Chess home]]"
  - "[[02-games|Games]]"
  - "[[03-board|Board]]"
---

# Statistics

The record in figures: results, ratings, openings, opponents.

![[../_assets/chess/statistics.png]]

## Address

`/a/stats`

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Statistics lit |
| Left rail | the sections; a press scrolls to one |
| Canvas | the figures, then the charts |
| Right rail | Time class, Date range, Colour, Rated only |
| Dock | none |

## Host

Nothing.

## Parts

kol-dashboards' charts, in [[../../03-components/families/06-dashboard|the Dashboard family]].

## Keys

⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

None of its own. ⌘K finds games, players, openings and screens from here.

## Phone

Under 768 the switcher goes. The canvas stands on top, the dock under it, and the rails under that in their own scroll.

## States

Loading: "Loading the full archive…". Failed: its reason. Filtered to nothing: "No games match."
