---
title: The bot
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: How the human-like opponent works
sources:
  - apps/chess/src/screens/Bot.jsx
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

# The bot

How the human-like opponent works, written out with its evidence.

![[../_assets/chess/bot.png]]

## Address

`/a/bot`

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | The bot lit |
| Left rail | the parts of the text; a press scrolls to one |
| Canvas | the text and its tables |
| Right rail | rating band, era, engine strength |
| Dock | none |

## Host

Nothing.

## Parts

`EditorShell`, `LeftRail`, `LabeledControlSection`.

## Keys

⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

None of its own. ⌘K finds games, players, openings and screens from here.

## Phone

Under 768 the switcher goes. The canvas stands on top, the dock under it, and the rails under that in their own scroll.

## States

With no trained model it says so in place of the figures.
