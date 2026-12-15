---
title: Insights
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: What the games say is weak
sources:
  - apps/chess/src/screens/Insights.jsx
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

# Insights

What the games say is weak, what is strong, and the evidence.

![[../_assets/chess/insights.png]]

## Address

`/a/insights`

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Insights lit |
| Left rail | the findings, each with its kind |
| Canvas | suggestions, the openings move by move, then each finding's table |
| Right rail | Time class, Date range, Colour |
| Dock | none |

## Host

Nothing.

## Parts

kol-dashboards' cards and tables.

## Keys

⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

None of its own. ⌘K finds games, players, openings and screens from here.

## Phone

Under 768 the switcher goes. The canvas stands on top, the dock under it, and the rails under that in their own scroll.

## States

Loading: "Reading the archive…". Failed: its reason. Filtered to nothing: "No games match."
