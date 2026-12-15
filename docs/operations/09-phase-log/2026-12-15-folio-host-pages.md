---
title: Folio host pages
type: log
status: active
created: 2026-12-15
updated: 2026-12-15
description: Folio holds the host's own pages
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[../../documentation/04-compositions/29-chassis|Chassis]]"
---

# Folio host pages

**Run:** 2026-12-15. **Plan:** `_files/plan-2026-12-15-folio-host-pages.md`. **State:** published. **Shipped:** kol-folio 0.9.0, kol-component 0.449.0, kol-theme 0.287.0, kol-shell 0.167.0, kol-chess 0.19.0. **Ruling:** the frame that began in fxr is the Chassis; Kolbox is only its Style.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| W0 | The Chassis page: the map, the flow, the rules, four apps against it, how to build one, the wrong builds, six labelled pictures; the Kolbox page keeps the look | 13 regions, each with a KOL part, an fxr file and a state in all four apps; every link resolves |
| W1 | `HomeRail` takes counts, rows under rows and titled groups; Folio's sidebar is that rail; `<Folio pages>` and `<Folio account>` | `features.check.mjs` passes; fxr's and chess's rails draw as before |
| W2 | `apps/folio` mounts Folio at `/` with seven pages in his order; five folders of demo documents that never loaded now do | 149 books, was 146 |
| W3 | Walked in a browser, then the gates | 14 hops, 1 page load, Back returns every hop, 0 page errors; 51 of 51 gates |
| W4 | Finished tickets, receipts, pictures and rows moved to `.kol/llm-context/lobby-history/`; the rule in the ledger; the tool's half filed to dotfiles | 2905 files before and after; 0 live tickets, 18 receipts waiting or parked |

## Found

- A host page had no scrolling box of its own, so anything under the fold was cut off, Folio's Resume included.
- `pnpm validate:render` ran after the publish instead of before it. Its red lines are the chess app's pages only.
