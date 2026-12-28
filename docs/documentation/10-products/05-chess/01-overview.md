---
title: Chess overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-28
description: What Chess is and where it is written
tags:
  - domain/compositions
  - domain/app-shell
  - domain/chess
related:
  - "[[INDEX|Chess]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../08-docs/INDEX|Docs, the product]]"
---

# Chess overview

| What | Where |
|---|---|
| A page for each feature | `kol-chess/docs/documentation/05-app/INDEX.md` |
| The board and analysis parts | `kol-chess/docs/documentation/06-parts/01-chess-system.md` |
| What the board screen is read against | `kol-chess/docs/documentation/06-parts/03-look.md` |
| Its phone pictures, measured | `kol-chess/docs/documentation/06-parts/05-phone-measures.md` |
| The app | `kol-chess/src/` |
| The parts | `kol-chess/src/chess/`; the package `@kolkrabbi/kol-chess` ended at 0.23.0 on 2026-12-28 |
| The frame it stands in | [[../../04-compositions/29-chassis\|Chassis]] |
| Its database viewer | [[../01-database/INDEX\|Database]] |
| Its written pages | [[../08-docs/INDEX\|Docs]] |

## Screens

Seven places, at the root: the switcher holds them in this order.

| Screen | For |
|---|---|
| Home | Play, the latest game, the state of the record |
| Games | Every game and player, filtered and searched |
| Board | Replay, analyse and review one game |
| Play | A game against an engine that plays like a person |
| Database | The games as a table, by buttons or SQL |
| Statistics | Results, ratings, openings, opponents |
| Docs | The written pages: The bot (how the opponent works), Insights (what the games say is weak and strong) and the database how-tos |
