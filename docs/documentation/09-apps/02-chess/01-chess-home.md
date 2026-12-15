---
title: Chess home
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: The start
sources:
  - apps/chess/src/screens/Home.jsx
  - apps/chess/src/screens/ChessHomeRail.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/chess
related:
  - "[[INDEX|Chess]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[02-games|Games]]"
  - "[[03-board|Board]]"
  - "[[04-play|Play]]"
---

# Chess home

The start: play, the latest game, and the state of the record.

![[../_assets/chess/home.png]]

## Address

`/a`

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Home rail | the title menu, the search field, every screen, Settings, Starred, the player at the foot |
| Top bar | Back, Forward, the path, New game and Paste game |
| Canvas | the Play card, the latest game, the next lesson, the top insight, Game history and Stats |
| Switcher | none |

## Host

Nothing; the games come from `lib/games.js`.

## Parts

`HomeRail`, `CatalogPage`, kol-dashboards' cards.

## Keys

⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

The field searches everything: games and players. See [[02-games|Games]].

## Phone

The rail stands over the cards.

## States

Loading: "Reading the archive…" in the tiles. A failed archive leaves them so and says why on Games.
