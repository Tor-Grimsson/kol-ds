---
component: CalendarHeatmapPickAndColour
source: kol-hq/apps/recap/src/scenes/Wall.jsx#L1-L99
staged: 2026-12-29
status: draft
deps: [useChartLabel]
---

# CalendarHeatmapPickAndColour

## Purpose
Three things `CalendarHeatmap` (kol-dashboards) lacks, which keep kol-hq's recap on a hand-drawn wall of the year. The wall is the year as a calendar: a tile a day, its depth the sessions logged, its colour the busiest repo of that day, and a press opens that day's sessions.

## Anatomy
- the year's weeks as columns, Monday on top, a month name over the first week of each month
- a quiet tile for every day, a coloured tile over it for a day with a count
- under 800 wide the year breaks into two bands, under 480 into three

## Variants
None new. These are props on the chart that exists.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `onPick` | `(key: 'YYYY-MM-DD') => void` | none | a day becomes a button (Enter and Space too) and calls this |
| `colorOf` | `(key) => string` | none | the colour of one day, in place of the one `color`; the depth steps still apply |
| `year` | `number` | none | draws 1 January to 31 December of that year in place of `weeks` back from `end` |
| `bands` | `number \| 'auto'` | `1` | breaks the weeks into rows when the box is narrow |

## Styling
- quiet tile: `fill-current text-fg-06`; counted tile: the day's palette token with `fill-opacity` in five steps, `ceil(sqrt(n / busiest) * 5) / 5`
- month names: `kol-helper-12 text-fg-64`
- gap is 14% of a cell
- entry: tiles fade in across the year over `--kol-motion-open`, each on `--kol-motion-swap`, off under reduced motion
- DROP: the app's own `useBoxWidth` and its SVG; the chart's grid of spans does this

## States & interactions
A counted day: hover and keyboard focus show a ring in `--kol-focus-ring`, `--kol-focus-w` wide. Its label reads `12 March, 4 sessions logged, mostly kol-ds-ui`. A day with no count is not a button.

## Dependencies
`useChartLabel` for the hover label, as the chart has now.

## Recreation notes
Extend `CalendarHeatmap` in `packages/dashboards/src/charts/Heatmap.jsx`; no new component. `label` already takes the unit; the day's label should take a function too, so a caller can add the busiest repo.
