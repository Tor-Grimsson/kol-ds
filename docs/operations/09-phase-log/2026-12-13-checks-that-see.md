---
title: Checks that see
type: log
status: active
created: 2026-12-13
updated: 2026-12-13
description: Page checks per Style, Database rebuilt
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-13-chess-ui-match|Chess UI match]]"
  - "[[2026-12-14-chess-held-to-fxr|Chess on fxr]]"
---

# Checks that see

**Run:** 2026-12-13. **Plan:** `.kol/llm-context/plan-2026-12-13-checks-that-see.md`. **State:** built. **Shipped:** kol-component 0.446.1, kol-shell 0.165.1, kol-folio 0.8.2, kol-chess 0.17.1, kol-hardware 0.13.4, kol-dashboards 0.23.3.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| W1 | `scripts/lib/style.mjs`: every capture sets its Style and reads it back | a page that ignores the Style fails, 0 pictures written |
| W2 | `validate:render` runs chess and every app in Default and Kolbox, light and dark; R4 faces, R5 surfaces and ink | planted faults fail R4 and R5; clean with 493 allowed over 328 page views |
| W2.4 | the release steps run `validate:render` first | green before this wave's publishes |
| W3 | `tone="grey"` and `"faint"` moved to `primary`; a gate refuses new uses | 0 in the tree; kol-mirror, kol-monitor and kol-website ticketed |
| W4 | `docs/documentation/00-overview/09-what-checks-see.md` | 51 source gates, 5 page checks |
| W5 to W7 | the chess Database as one screen on CollectionTable: schema Rail, CodeCell on KOL surfaces, column summaries, clicks that write SQL, lessons in the right Rail | 10 rows, 3 clicks write valid SQL, 26 queries run with 0 errors, Kolbox text 258 Inter and 8 mono code |
| W8 | CodeCell, TableColumnSummary and RailSchema in kol-component | previews, both Styles pictured (294 to 301) |
