---
title: Database
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: The games as a table you can question
sources:
  - apps/chess/src/database/DatabaseHome.jsx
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

# Database

The games as a table you can question, by buttons or in SQL.

![[../_assets/chess/database.png]]

## Address

`/a/database`

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Home rail | its own places: Games, History, Lessons, Find games, Openings and Saved queries |
| Top bar | Back, Forward, the path, four ready questions, and a field for this place |
| Canvas | the filters, the SQL line and its rows |
| Right rail | a row's cog opens the game |

## Host

Nothing. DuckDB runs in the browser.

## Parts

`CatalogHome`, `CodeCell`, `Table`, `RailFile`.

## Keys

⌘K command, ⌘, settings, `S` shortcuts, `\` hides the switcher.

## Search

The rail's field searches everything and opens [[02-games|Games]]. The top bar's field filters the rows on show.

## Phone

The rail stands over the table.

## States

Loading: its status beside the list. A query that fails keeps its line and says why under it.
