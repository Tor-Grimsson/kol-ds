---
title: Recap charts
type: log
status: active
created: 2026-12-30
updated: 2026-12-30
description: The recap's charts, built in kol-dashboards
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-29-tables|Tables]]"
  - "[[../../documentation/04-compositions/09-dashboards-system|Dashboards system]]"
---

# Recap charts

**Run:** 2026-12-30. **Plan:** `.kol/llm-context/plan-2026-12-30-leftovers-charts-and-figma.md`, W2, phases 2.1 to 2.4. **State:** built and measured, not published. **Shipped:** nothing yet; the changes stand under Unreleased in kol-dashboards.

Four tickets from kol-hq, all for kol-dashboards, so the recap can drop its own drawings. Each phase was read as a number from a test page in `_local/tmp/601-charts-lane-b/`.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 2.1 The entry | Every chart and `RankedList` take `play` and `hidden`. TrendChart draws its line, RankedList grows its bars, the rest uncover from the left on `--kol-motion-open` | 17 of 17 cases take `play` and are held by `hidden`; under reduced motion 17 roots and 974 elements read transition `none` and animation `none` |
| 2.2 CalendarHeatmap | `onPick`, `colorOf`, `year` and `bands`; the day's label takes a function; a counted day is a button | 365 tiles for `year={2026}`; 243 buttons for 243 counted days, 0 without `onPick`; 2 rows at 700 wide, 3 at 400 |
| 2.3 RadialBars | A new chart: `data`, `colorOf`, `shade`, `ticks`, `onPick`, `play`, with `Legend` under it and the hover label | 24 bars, the first at 12 o'clock, clockwise; inner radius 30.00% of the outer; `shade={[0, 6]}` one quarter slice; 7 and 12 rows draw |
| 2.4 LineageChart | A new chart: `chains`, `ends`, `colorOf`, `from`, `to`, `onPick`. One node an id at its earliest date, rows depth first; a name is cut by its measured width | on the recap's 2026 data: 34 ids, 34 rows; 43 crossings, 0 between links whose children have one parent; 0 names over a dot at 1200 and at 600; rows 34 apart at 19 nodes, 26 at 34 |

## Decisions

| Who | What |
|---|---|
| Him | A chart is a KOL part in kol-dashboards, with its CSS in kol-theme, its page in the showcase and its doc in the same change |
| Him | The publish of the packages is his |
| Agent | The entry came first, since CalendarHeatmap and RadialBars take the same `play` |
| Agent | CalendarHeatmap keeps its own depth steps, gap and quiet tile. The ticket's five square-root steps, 14% gap and `fg-06` tile were not taken, since the chart has other users. The return to kol-hq says so |
| Agent | RadialBars knows positions, not hours: the same part draws 24, 7 and 12 rows |
| Agent | LineageChart's layout is the recap's own `layOut` |

## Left

- No recording of the motion yet. Phase 2.1 closes on one.
- Not published: kol-dashboards and kol-theme wait on his word.
- The showcase pages for the four are in progress (phase 2.5).
- The four tickets are still open. Each closes with a version in its resolution, after the publish, and then kol-hq is told.
