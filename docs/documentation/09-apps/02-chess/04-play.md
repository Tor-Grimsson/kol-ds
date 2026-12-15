---
title: Play
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: A game against a human-like engine
sources:
  - apps/chess/src/screens/Play.jsx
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

# Play

A game against an engine that plays like a person of a chosen strength and time.

![[../_assets/chess/play.png]]

## Address

`/a/play`

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Play lit |
| Left rail | the opponents |
| Canvas | the board |
| Right rail | the clocks, Opponent, Engine strength, Show how it picks; Moves during a game |
| Dock | the game's buttons |

## Host

Nothing.

## Parts

`EditorShell`, `LabeledControlSection`, kol-chess's board and clocks.

## Keys

⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

None of its own. ⌘K finds games, players, openings and screens from here.

## Phone

Under 768 the switcher goes. The canvas stands on top, the dock under it, and the rails under that in their own scroll.

## States

Before a game: the board and New game. Until an opponent's book has loaded the engine picks the moves.
