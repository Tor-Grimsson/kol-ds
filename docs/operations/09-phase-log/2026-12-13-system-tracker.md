---
title: System tracker
type: log
status: active
created: 2026-12-13
updated: 2026-12-13
description: Every component measured against the one-system test
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-13-component-families|Component families]]"
---

# System tracker

**Run:** 2026-12-13. **Plan:** `_files/plan-2026-12-13-system-tracker.md`. **State:** built; nothing to publish (scripts and docs).

## How

Every roster export gets a kind; only components are measured. Each law of the one-system test is read from the gate that owns it where one exists, and checked by a pattern over the component's JSX and its theme rules where none does. A law the code cannot decide is "unknown", never a pass. The page is generated and gated, so it cannot go stale.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | `showcase/src/nav/kinds.js`: component, alias, showcase, no UI, page | 640, 44, 10, 19, 26 = 739; roster gate |
| 2.1 | `scripts/extract-system.mjs`: eight laws per component | variant 34 files against the grep's 37 (3 not components) |
| 3.1 | `docs/documentation/00-overview/08-system-tracker.md`, `validate:system` | 502 on, 108 failing, 30 unknown; a broken part moves its row, totals and the gate |
| 3.2 | the hand table in `06-one-system.md` replaced by a link | 0 names left |
| 4.1 | families from who renders a part; rule 9 for basic parts | 210 rule 8 down to 60, each rendered by nothing |

## Decisions

| Decision | Who | When |
|---|---|---|
| A log of progress, not hand lists | him | 2026-12-13 |
| Icons are assets, not components; parts with no UI are counted apart | him (asked), agent (defined) | 2026-12-13 |
| A part nothing renders is the unused audit's, not a family question | agent, on review | 2026-12-13 |
