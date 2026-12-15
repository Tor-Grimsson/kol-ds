---
title: Chess sitemap
type: reference
status: active
created: 2026-12-14
updated: 2026-12-14
audience: internal
description: What lives where in the chess app
tags:
  - domain/chess
  - domain/workflow
  - audience/agency-internal
aliases:
  - chess-sitemap
related:
  - "[[INDEX|Apps tier]]"
  - "[[11-kolbox-audit|Kolbox audit]]"
  - "[[13-chess-review|Chess review]]"
  - "[[../../documentation/04-compositions/08-chess-system|Chess system]]"
  - "[[../../documentation/04-compositions/17-settings|Settings]]"
  - "[[../../documentation/04-compositions/19-rails|Rails]]"
---

# Chess sitemap

Every screen of `apps/chess`, where it lives, how you get to it and what each region holds: the frame kol-fxr draws (its docs: `01-frame/01-app-strip-and-addresses`, `02-rails`, `05-search-and-shortcuts`, `06-windows`, `02-home-and-library/01-home`), built by plan-2026-12-14-database-on-fxr W7 on 2026-12-14; A reworked and B restored by plan-2026-12-14-chess-home-dashboard the same day (his review: [[13-chess-review|Chess review]]).

## Lookup

| Screen | A address | B address | fxr's kind of screen | Left rail | Right rail | Dock |
|---|---|---|---|---|---|---|
| Home | `/a` | `/b` (the live site's landing) | Home (no switcher) | `HomeRail`: the chess screens as its places | none | none |
| Games | `/a/games` | `/b/database` | Home (no switcher) | `HomeRail` | the Game rail over a dim, from a row | none |
| Board | `/a/analysis` | `/b/analysis` | an editor screen | Games: the game list, the loaded game left out | tabs Controls (the record block: setup, pieces, game picker, material, notation, playback), Engine (engine, opening, the openings folded to 5 rows and More), Review | the transport, flip, Setup position |
| Play | `/a/play` | `/b/play` | an editor screen | the lobby: opponents | Properties: Opponent, Clock, Engine strength | the game's keys |
| Database | `/a/database` | `/b/database` | A: Home's browser; B: an editor screen | B: Queries, Tables | B: Query and Column tabs: Filter, Sort, Group, SQL | B: Run, Save, Paste game |
| Statistics | `/a/stats` | `/b/stats` | an editor screen | the sections | Properties: the filters | none |
| Insights | `/a/insights` | `/b/insights` | an editor screen | the findings | Properties: the filters | none |
| The bot | `/a/bot` | `/b/bot` | an editor screen | the sections | Properties: the bot's settings | none |
| Settings | `/a/settings` | `/b/settings` | the Settings window, over the screen beneath | none | none | none |

Routes: `apps/chess/src/main.jsx`. **A is Kolbox** (`screens/Frame.jsx`, `useStyle('kolbox')`; the Settings window's Style row can change it): Home is the dashboard (Play card with time controls, Start game, Play the bot, Play an engine; the latest game, next lesson and top insight tiles; Your games; Game history; Stats), Games is the list. **B is the live site** (chess.kolkrabbi.io), restored into `apps/chess/src/b/` on its own `Shell`, as the reference A migrates from. B retires to `_local/retired/` when A holds everything B does, on his word. Both read one data set (`data/sample-games.js`, 27,200 games in the full archive). Focus rings show on the keyboard only (`installPointerFocus`), nothing on the board selects as text, and the page does not overscroll.

## Frame

| Region | What it is | KOL part | fxr doc |
|---|---|---|---|
| Switcher | 49 wide column, far left | `RailSwitcher` | switcher and addresses |
| Wave mark | top tile: the main menu | `RailSwitcher` mark + `Menu` | the wave mark's menus |
| Screen tiles | Board, Play, Database, Statistics, Insights, The bot; the lit one is the screen on show | `RailSwitcher` items | switcher and addresses |
| Settings tile | the foot: opens the Settings window, never lit | `RailSwitcher` foot | windows |
| Left rail | 240, the screen's own things, header `sm` with the screen's name | `LeftRail variant="editor"`, `RailHeader size="sm"` | rails |
| Canvas | the work: board, table, dashboard | `EditorShell` `children` | rails |
| Right rail | 240, "Properties": the rail head, then the screen's sections | `RightRailTop`, `EditorRightRail`, `LabeledControlSection` | rails |
| Rail head | row one: account chip, Preview, Export; row two: the screen's own tabs | `RightRailTop` with its `row` | rails |
| Dock | floats at the canvas's bottom centre, 12 above the foot | `ToolRail variant="dock"` | dock and timeline |

**The main menu** (wave mark), four groups as fxr's: 1 Home (to Overview); 2 Actions… (Cmd+K); 3 the screen's own menus (Board: File, View; Database: File, Query); 4 About (the window's About tab), Settings… (Cmd+,).

## Overview

fxr's Home: the file system, so no switcher; the rail starts at the window's left edge.

| Region | Holds |
|---|---|
| Rail head | the title, Chess, as a menu: Elsewhere (Blog post, Chess set in the KOL, GitHub), Settings… (Cmd+,); an icon button at its right |
| Search | the field; a press opens the recent searches |
| Places | the chess screens, as chess's own side rail already holds them: Overview (lit here), Board, Play, Database, Statistics, Insights, The bot; Settings last, opening the window |
| Starred | the games you starred, in the order starred |
| Rail foot | the account chip (the chess.com player) |
| Top bar | Back, Forward, the breadcrumb (the place), the create pills at the right: New game (to Play), Paste game (to Board) |
| List row | the filters, Dropdowns over the games: Result (wins, losses, draws), Colour, Time class (bullet, blitz, rapid, daily), Month; the grid and list buttons |
| Browser | every game, newest first, as a list (opponent, result, colour, time class, rating, date) or as cards (the final position) |
| Game rail | a row's cog: the game's Name, Opening, Result, Date, Ratings; foot Load on board, Star, Copy PGN |

The landing page's words (the headline, the figures, the four steps, Built with) are in Settings › About. The browser shows the newest 500 games of a filter; the count line says so.

## Board

| Region | Holds |
|---|---|
| Left rail head | the game's name (White vs Black) as a split button with the File menu (Open game, Paste game, Copy PGN, Flip board); the date under it; Minimize UI |
| Left rail | Moves (the notation, two columns), Variations (the tree), Games (the archive list, a search) |
| Canvas | the board on the canvas colour |
| Right rail head | account chip, Preview, Export (PGN); row two Engine and Review tabs |
| Right rail | Engine (score, bar, best lines, depth), Review (accuracy, the move classes as dots, word in a tooltip), Opening (name, ECO, one help line, the most-played road) |
| Dock | the transport: play, pause, step back, step forward, start, end, move count; then Flip, Setup, Paste game |

Keys: ← → step, Space plays, Home and End jump, F flips.

## Play

| Region | Holds |
|---|---|
| Left rail | the lobby: the opponent profiles by era and rating band, each a row; New game |
| Canvas | the board |
| Right rail | Opponent (era, rating band, time class, "show opponent internals"), Clock (your time, theirs), Engine strength out of book |
| Dock | Resign, Takeback, Flip board, New game |

The left rail's `+` and the dock's New game open the New game dialog (You play White, Black, Random; Time control; Opponent); an opponent row opens it with that opponent picked. Right rail order: Clock (in a game), Opponent, Engine strength, Show how it picks.

## Database

**How you get there:** the Database tile on the switcher, Cmd+K › Pages › Database, Overview's Database place. From a game anywhere, Load on board goes to Board.

**A** is fxr's Home browser: rail places Games, History, Lessons, Find games, Openings, the Saved queries group; the top bar with the suggestions (Win rate by colour, Most-played opponents, Games per year, Blitz rating march); the facet Dropdowns write the WHERE; a one-line SQL cell over the table; a header press adds ORDER BY; a row's cog opens the Game rail.

**B** is fxr's Editor:

| Region | Holds |
|---|---|
| Left rail head | Database as a split button with the File menu (New query, Save query, Run query); the subtitle "games table, N rows" |
| Left rail | Queries (the 22 lessons, the saved ones, `+`), Tables (games and its columns with their types) |
| Canvas | the result grid, "N rows, N ms" above it |
| Right rail head | account chip, Preview, Export (CSV); row two Query and Column |
| Query tab | the lesson's line (two lines at most), Filter `+`, Sort `+`, Group `+`, SQL (the cell, wraps) |
| Column tab | the column's summary: type, distinct, nulls, top values |
| Dock | Run, Save, Paste game |

Engine: DuckDB-WASM in the browser (`brains/duck.fixture.js`); clicks write SQL through `database/sqlClicks.js`; the lessons are `database/lessons.js`.

## Statistics

| Region | Holds |
|---|---|
| Left rail | the sections, a click scrolls to it: Games played, Win rate, Rating over time, Results, By colour, Time classes, How games end, Activity, Openings as White, Openings as Black, Most frequent opponents |
| Canvas | the dashboard: the figures, then the charts in cards |
| Right rail | Time class, Date range, Colour, Rated only |

## Insights

| Region | Holds |
|---|---|
| Left rail | the findings, each with its kind (Weakness, Strength, Note) |
| Canvas | Suggestions, the opening autopsy (the two pillars walked move by move), the engine sample, each finding's evidence table |
| Right rail | Time class, Date range, Colour |

## The bot

| Region | Holds |
|---|---|
| Left rail | every block of the write-up, The short version to Status; a click scrolls to it |
| Canvas | the write-up: "Everything here is checkable", the evidence tables |
| Right rail | the bot's settings: rating band, era, engine strength |

## Settings

fxr's Settings window (`HubSettingsRail frame="window"`), centred over the screen beneath, never a rail and never a page.

| Tab | Holds |
|---|---|
| Settings | Display: Mode, Mono; Board: piece set, board colours; Engine: depth |
| Shortcuts | the screen's keys (Board's above, Cmd+K, Cmd+, and S) |
| About | what the app is (the Overview's words today), the kol-scrape credit, Blog post, Chess set in the KOL, GitHub |

Opens by: Cmd+, on every screen and in a field; the switcher's Settings tile; the main menu's Settings…; Home's Settings place and its menu; the address `/b/settings` (the window over Overview). Holds app preferences only: a screen's own controls are its right rail.

## Keys

| Key | Does |
|---|---|
| Cmd+K | the search window (`CommandOverlay`): tabs Overview, Actions, Pages; groups Games (player vs opponent, month), Openings (name, ECO), Pages (every screen), Actions (Paste a game, Light or Dark mode, Keyboard shortcuts) |
| S | the shortcuts sheet |
| Cmd+, | the Settings window |
| `\` | hide or show the switcher |

## Code map

| File | Holds |
|---|---|
| `apps/chess/src/main.jsx` | the routes, A and B |
| `apps/chess/src/screens/Frame.jsx` | the frame: the switcher, the main menu, Cmd+K, the Settings window, the keys |
| `apps/chess/src/screens/Home.jsx` | Overview |
| `apps/chess/src/screens/Analysis.jsx` | Board |
| `apps/chess/src/screens/Play.jsx`, `play/` | Play, the New game dialog, the opponent engine |
| `apps/chess/src/database/DatabaseHome.jsx`, `screens/Database.jsx` | Database, A and B, `useDatabase.jsx` shared |
| `apps/chess/src/screens/Stats.jsx`, `stats/StatsPage.jsx` | Statistics |
| `apps/chess/src/screens/Insights.jsx`, `insights/` | Insights |
| `apps/chess/src/screens/Bot.jsx`, `play/BotPage.jsx` | The bot |
| `apps/chess/src/lib/prefs.js` | board, engine and bot settings, starred games |
