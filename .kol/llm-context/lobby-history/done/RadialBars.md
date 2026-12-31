---
component: RadialBars
source: kol-hq/apps/recap/src/scenes/Clock.jsx#L1-L90
staged: 2026-12-29
status: draft
deps: [useChartLabel, Legend]
---

# RadialBars

## Purpose
A chart kol-dashboards lacks: counts around a dial. kol-hq's recap draws prompts by the hour of the day on it, midnight at the top, with the night shaded.

## Anatomy
- svg, square, the dial centred
  - one shaded slice between two positions (the night, 0 to 6)
  - a ring at the inner radius
  - a label at each quarter (0, 6, 12, 18)
  - a bar a position, standing in the middle of its slot, growing outward by its share of the busiest

## Variants
None (single form).

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `data` | `[{ key, label, value }]` | `[]` | a bar each, clockwise from the top |
| `colorOf` | `(row, i) => string` | accent | a bar's colour; the recap groups the hours in four quarters |
| `shade` | `[from, to]` | none | the shaded span, in positions |
| `ticks` | `number[]` | every quarter | which positions carry a label outside the dial |
| `onPick` | `(row) => void` | none | a bar's whole slice is the button |
| `play` | `boolean` | `false` | grow the bars from the ring once |

## Styling
- inner radius 30% of the outer; a bar 70% of its slot's arc at the ring
- shaded slice `text-fg-06`, ring `stroke-current text-fg-24`, labels `kol-helper-12 text-fg-64`
- bars at 80% opacity, 100% on hover
- entry: `scaleY` from the ring on `--kol-motion-open`, off under reduced motion
- max width 640, `max-h-[80svh]`
- DROP: the app's `useBoxWidth`, `useEntry` and `press` helpers

## States & interactions
A slot: hover lifts its bar to full opacity, focus draws the slot's outline in `--kol-focus-ring`. Label `04:00, 1,222 prompts`.

## Dependencies
`Legend` under it for the groups. `useChartLabel` for the hover label in place of the SVG `title`.

## Recreation notes
A chart in `packages/dashboards/src/charts/`. Positions are generic (24 hours, 7 days, 12 months); nothing in it should know about hours.

## ✅ RESOLUTION — 2026-12-31 · kol-dashboards@0.34.0

RadialBars is new: bars round a dial, the first at 12 o'clock and clockwise, inner radius 30 percent, with data, colorOf, shade, ticks, onPick, play, label and legend. It knows positions, not hours.

**Remainder here:** none — kol-hq bump kol-dashboards to 0.34.0; drop the recap's own dial.

