---
title: Chess on fxr
type: log
status: active
created: 2026-12-14
updated: 2026-12-14
description: Chess Database and B rebuilt on fxr
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-13-checks-that-see|Checks that see]]"
---

# Chess on fxr

**Run:** 2026-12-14. **Plan:** `.kol/llm-context/plan-2026-12-14-database-on-fxr.md`. **State:** built. **Shipped:** kol-component 0.447.0. **Ruling:** fxr is the origin; ask how fxr deals with it (ARCHITECTURE §12).

## Phases

| Phase | What was done | Measured |
|---|---|---|
| W1 | fxr's Home and Editor read region by region, from its docs and source, Folio second | two tables, 0 regions without a part, Folio-vs-fxr differences listed |
| W2 | A's Database is fxr Home: HomeRail, fxr's top bar, the list row with facet Dropdowns writing the WHERE, the table, the file rail per row | facets and header sort write SQL whose rows equal the list; 22 lessons and 4 suggestions run with 0 errors |
| W3 | B's Database is fxr Editor: Queries and Tables in the LeftRail, Query and Column tabs, Filter, Sort and Group with `+`, the dock; the old layout retired to `_local/retired/216-database-own-layout/` | each row writes SQL whose rows equal the grid |
| W4 | R6 in `validate:render`: a page keeps its fxr screen's regions, B's switcher included | planted copies of the old layout fail; fxr's own Home and Editor pass |
| W5 | every chess route mapped to its fxr screen; B gets fxr's frame (RailSwitcher, the account chip, the file head, one dock) | R6 0 on every chess route; pictures beside fxr (302 to 305, A 306 to 337, B 370 to 385) |
| W6 | release and docs | 51 gates clean, render clean (one media row-height reading did not repeat on its own run) |

## Questions

Statistics, Insights and the Play lobby have no fxr screen; whether `BrowserTopBar` moves into kol-shell; the kol-scrape credit in Settings › About; A's Settings as the window.
