---
title: Chess UI match
type: log
status: active
created: 2026-12-13
updated: 2026-12-13
description: Chess parts matched to KOL, B built
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-13-effects-page-and-rails|Effects and rails]]"
---

# Chess UI match

**Run:** 2026-12-13. **Plan:** `.kol/llm-context/plan-2026-12-13-chess-ui-match.md`. **State:** built. **Shipped:** kol-theme 0.284.0, kol-component 0.445.0, kol-shell 0.165.0, kol-chess 0.16.0.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| W1 | every kol-chess part scanned against KOL | 13 matches, 9 near, 7 none |
| 2.1 | `LabeledControlSection` is the name again, `ControlSection` the alias | 0 `ControlSection` uses in KOL but the alias |
| 2.2 | `Icon` and `MenuDropdownItem` kept; six repos ticketed | ledger rows name the repos |
| 2.3 | the analysis column is not called Rail | 0 non-KOL Rails in the app |
| W3 | near matches on KOL parts: ChessSidebar tabs, promotion asks, Avatar, vertical ButtonGroup, SectionText, SpecList | 8 routes, 0 page errors |
| W4 | ChessEval, ChessOpeningStrip, ChessReviewSummary, ChessClock, ChessAutopsyRow | 5 new exports with previews |
| W5 | the Database games list on read-only CollectionTable | 10 rows, Rail with 4 fields, 0 inputs |
| W8 | chess B at `/b`: EditorShell frame, Kolbox, Command | 16 routes, 0 page errors; a live game on `/b/play` |
| W6 | every chess part in both Styles; chess CSS on theme tokens; B's doubled labels and overflow fixed | 140 pictures (147 to 286); 0 clipped elements |
| W7 | published, docs | 50 gates clean |
