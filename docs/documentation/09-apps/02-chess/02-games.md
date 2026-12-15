---
title: Games
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: Every game and every player
sources:
  - apps/chess/src/screens/Games.jsx
  - apps/chess/src/lib/search.js
tags:
  - domain/compositions
  - domain/app-shell
  - domain/chess
related:
  - "[[INDEX|Chess]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-chess-home|Chess home]]"
  - "[[03-board|Board]]"
  - "[[04-play|Play]]"
---

# Games

Every game and every player, filtered, and the results of any search.

![[../_assets/chess/games.png]]

## Address

`/a/games`, with the search in it: `/a/games?q=vahid`, `?by=vahidmasic&result=win`.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Home rail | as Home's, Games lit |
| Top bar | Back, Forward, the path, New game and Paste game |
| Canvas | the results view: a list, or cards with the last position |
| Right rail | a game's cog opens the Game rail over the list: its facts, Load on board, Star, Copy PGN |

## Host

Nothing.

## Parts

`CatalogSearch`, `useSearch`, `ContentCard`, `Table`, `RailFile`.

## Keys

⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

Types Games and Players. Filters By, Result, Colour, Time class, Opening and Month. Orders Newest, Date, Opponent and Opening. A player opens their games. The model is `apps/chess/src/lib/search.js`.

## Phone

The rail stands over the list; a new search scrolls to its results. The list keeps Opponent, Result and Date.

## States

Loading: "Reading the archive…". Failed: "Dataset came back empty". No match: the word, and Clear filters when a filter is the cause.
