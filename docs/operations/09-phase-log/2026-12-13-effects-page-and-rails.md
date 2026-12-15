---
title: Effects and rails
type: log
status: active
created: 2026-12-13
updated: 2026-12-13
description: One Style on the page, rails matched
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-13-tracker-to-green|Tracker to green]]"
---

# Effects and rails

**Run:** 2026-12-13. **Plan:** `.kol/llm-context/plan-2026-12-13-effects-page-and-rails.md`. **State:** built. **Shipped:** kol-theme 0.283.0, kol-workshop 0.58.0, kol-chess 0.15.0.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | the effects page draws the set Style and mode; a tile shows its token, hover shows the value, press copies `var(--token)`; the before tiles retired to `_local/retired/212-effects-page-before-tiles/` | 5 of 5 shadows match the token in all four Style and mode pairs; 0 raw values at rest |
| 2.1 | Styles, Effects, the four icon sets, Signal's five categories, Type roles and three docs folders named their own icons | 0 repeated icons in the Styles rail; 0 rows on the generic icon across all five spaces |
| 3.1 | `RailSection`'s chevron reads `--kol-app-chev-sm` | every left rail chevron 12 |
| 4.1 | the right rail shares the left's label padding, 16 inset, category rule and 18 icons; related docs carry the page icon; only This page keeps its line | row height 28, padding 7, gap 11, icon 18 on both rails |
| 5.1 | every kol-chess src file sorted into screen, part, engine, data or glue; KOL imports checked | 62 of 62 sorted |
| 5.2 | `apps/chess` on the workspace packages, fixtures by default (`pnpm chess`) | 8 routes in four Style and mode pairs, 0 page errors, 0 `.wasm` or `.onnx` requests |
| 5.3 | the screens on KOL parts and classes; GamePaste into kol-chess; consumption and shadows gates cover the app | 26 KOL classes written, all in the theme; 50 gates clean |
| 5.4 | Stockfish, the opponent, review and DuckDB each behind a module in `src/brains/` with a fixture twin; one line in `brains/mode.js` switches to live | 0 engine imports outside brains; live Review and a 6-move live game ran |
