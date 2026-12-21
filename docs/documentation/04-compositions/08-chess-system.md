---
title: Chess system
type: reference
status: canonical
created: 2026-07-31
updated: 2026-12-13
verified: 2026-07-09
description: The chess board and analysis apparatus
aliases:
  - chess
  - kol-chess
  - pgn
  - chessboard
sources:
  - packages/chess/src/index.js
  - packages/chess/README.md
  - showcase/src/sets/chess-apparatus.jsx
tags:
  - domain/compositions
  - domain/chess
related:
  - "[[../03-components/families/11-chess|Chess family]]"
  - "[[../00-overview/01-package-topology|package topology]]"
  - "[[09-dashboards-system|dashboards system]]"
---

# Chess system — `@kolkrabbi/kol-chess`

The parts, pictured in both Styles: [[../03-components/families/11-chess|Chess family]].

The chess board / play / analysis apparatus, lifted out of `kol-component` on 2026-07-09 because it's a shared capability with multiple consumers and versions on its own cadence. Two entry points: the components (`.`) and a bundled game-data adapter (`./data`).

```js
import { ChessAnalysisLayout, ChessBoard } from '@kolkrabbi/kol-chess'
import * as chessData from '@kolkrabbi/kol-chess/data'
```

## Component index

| Group | Exports | What it is |
|-------|---------|-----------|
| **Board + variants** | `ChessBoard`, `ChessBoardWithControls`, `ChessBoardWithSidebar`, `ChessBoardFullscreen` | the board and its four framings (bare / +controls / +sidebar / fullscreen); since 0.16.0 the board asks for the promotion piece, and `ChessBoardWithSidebar` with `tabs` is the analysis stage, the playable board beside `ChessSidebar` with those tabs |
| **Apparatus** | `ChessAnalysisLayout`, `ChessSidebar`, `NotationPanel`, `PlaybackControls`, `VariationTree`, `GameArchiveTable`, `AlternativeControlsMock` | the full analysis layout — move notation, playback transport, variation tree, and the archive table (the game picker is a DS `MenuDropdown` inside the controls since 0.2.0; the dead `GameSelector` export was deleted 2026-07-15; since 0.8.0 `NotationPanel` takes `decorate(entry) => node`, rendered trailing each SAN, so a consumer hangs a review `Badge` or an eval delta without re-authoring the move list) |
| **Readouts** | `ChessEval`, `ChessOpeningStrip`, `ChessReviewSummary`, `ChessClock`, `ChessAutopsyRow` | since 0.16.0: the engine's score, bar and lines; the opening's name and book status; a review's accuracy and move-class counts; one side's clock; one move of an opening's most-played road. Each draws what it is given, the engine and lookups stay with the app (apps/chess) |
| **Pieces** | `ChessPiece` | piece renderer + 3 bundled SVG sets (`chess-vector-set`, `chess-extra-set/set-1,2,3`) |
| **Hero** | `ChessHero` | landing / specimen hero |
| **State** | `ChessControlsProvider`, `useChessControls`, `createSnapshotsFromPgn` | context that drives board ⇄ notation ⇄ playback sync |
| **PGN engine** | `buildMoveTree` | parses PGN into a move tree (variations included) |

## Data adapter

The apparatus takes a **`chessData` prop** and never fetches on its own. This package ships a ready adapter at `@kolkrabbi/kol-chess/data` — pass it straight in:

```jsx
<ChessAnalysisLayout chessData={chessData} />
```

The adapter exposes `getSampleGames`, `getManifest`, `getMonthlySummary`, `getRandomMonth`, `loadMonthGames`, `getGamePgnByIdAsync`, and more. **Demo data** (manifest + monthly summary + a sample set, ~136 KB) is **bundled**; the full **27,200-game archive** is fetched on demand from the **Backblaze-B2 CDN** (`CDN_BASE` in `src/data/sample-games.js` — a single constant, swap it to repoint). This is the opposite of `kol-content` (per-repo CMS): chess is one canonical public dataset, so it ships bundled. Bring your own adapter of the same shape to serve different data.

## Consumer notes

- **Data is adapter-injected** via the `chessData` prop — components never fetch directly.
- **Shared primitives stay in `kol-component`** — this package depends on `kol-component` + `kol-icons` + `kol-theme`.
- **`chess.js` is a dependency** (move legality / FEN); `react` / `react-dom` are peers.
- **CSS** ships in `@kolkrabbi/kol-theme` (`kol-components-chess.css`) — this package ships JS + SVG assets only. Vite + Tailwind v4 consumer (`@source "…/node_modules/@kolkrabbi/kol-chess/src"` — Tailwind skips `node_modules`, or the utilities never generate).
- Live apparatus: `showcase/src/sets/chess-apparatus.jsx` — wraps the layout in the consumer's exact shell (`mx-auto max-w-[1232px] px-4 md:px-6`, mirroring `/demo`), so the set stage and the shipped kol-chess app render identical geometry. Exercises the brief-2.0 **`panel` seam**: a compact strip inside the provider reading `useChessControls()` (the stand-in for the consumer's app-side EnginePanel/OpeningStrip); `ChessAnalysisLayout` also takes a controlled **`externalGame`** that merges with archive loads (latest wins) and **activates** on the board.
