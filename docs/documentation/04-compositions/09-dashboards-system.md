---
title: Dashboards system
type: reference
status: canonical
created: 2026-07-31
updated: 2026-12-30
verified: 2026-07-09
description: Hand-rolled SVG charts and the dashboard grid
aliases:
  - dashboards
  - kol-dashboards
  - metrics
  - charts
  - analytics
sources:
  - packages/dashboards/src/index.js
  - packages/dashboards/src/wall/DashboardWall.jsx
  - packages/dashboards/README.md
  - packages/dashboards/src/shared/useChartEntry.js
  - packages/dashboards/src/charts/Heatmap.jsx
  - packages/dashboards/src/charts/RadialBars.jsx
  - packages/dashboards/src/charts/LineageChart.jsx
tags:
  - domain/compositions
  - domain/dashboards
  - domain/layout
related:
  - "[[../03-components/families/06-dashboard|Dashboard family]]"
  - "[[../00-overview/01-package-topology|package topology]]"
  - "[[../10-products/04-metric/INDEX|Metric product]]"
  - "[[../10-products/04-metric/01-overview|Metric overview]]"
  - "[[../10-products/04-metric/03-look|Metric look]]"
  - "[[../../operations/09-phase-log/2026-12-30-recap-charts|Recap charts]]"
---

# Dashboards system: `@kolkrabbi/kol-dashboards`

The parts, pictured in both Styles: [[../03-components/families/06-dashboard|Dashboard family]].

The dashboards / analytics system: SVG visualisations, a card family and a responsive grid. Its rules: [[../10-products/04-metric/01-overview|Metric, Rules]]. Lifted out of `kol-component` on 2026-07-09 because it's consumed by every repo with a metrics/analytics view and versions on its own cadence.

```js
import { Card, StatTiles } from '@kolkrabbi/kol-dashboards'
```

## Component index

### The card set (0.9.0: metric's look)

Carried from metric's app code (DashboardCardSet, 2026-11-03). Where it applies and how it meets a phone: [[../10-products/04-metric/01-overview|Metric, Rules]].

| Component | Main props | What it is |
|-----------|-----------|-----------|
| `Card` | `title`, `tabs` + `tab` + `onTab` (a tab with `options` opens a `Menu`, `search` + `empty`), `controls`, `onExpand`, `footLeft`, `footRight`, `footPad` | the card, drawn as [[../10-products/04-metric/03-look\|Metric look]] has it. `Card.Head` is the header alone |
| `RankedList` | `rows` (`{ key?, label, value, icon?, display?, prev?, disabled? }`), `total`, `column`, `valueLabel`, `onPick(row)`, `limit` (9), `empty`, `loading`, `format` | ranked rows: a share bar behind the label, value right, share % on hover, trend arrow from `prev`; labels 14 under md, wrap to 2 lines |
| `StatTiles` | `items` (`{ key?, label, value, color?, note?, delta?, mark? }`, `mark` a node in the dot's place), `size` sm \| lg \| xl, `selected` + `onSelect`, `columns` | number tiles, static or selectable, any count: sm inside a card body (2 across under sm), lg as a section's head (2, 3, 6), xl a page's headline figures, 32 high with no lines (2, then 4 across); under 768 a tile's label wraps |
| `DetailsOverlay` | `open`, `onClose`, `title`, `columns` (`{ key, label, fmt? }`), `rows`, `loading` | the expanded view: FullscreenOverlay, search, sortable columns |

### The metric page's parts (0.12.0: apps/metric's own drawing, W5.1)

What apps/metric drew itself, now exported with props for its data and no baked fixture. `variant` only where the look differs.

| Component | Main props | What it is |
|-----------|-----------|-----------|
| `TopStats` | `variant` plausible \| colour, `columns` (colour: the tiles' own grid classes), `items`, `selected` + `onSelect`, `children` (the chart), `foot` (colour: a quiet line under the chart) | a section's head card: `StatTiles variant="metric"` (plausible) or `StatTiles size="lg"` flush to the top (colour) over the selected metric's chart |
| `ChartHead` | `title`, `view` + `views` + `onView`, `seriesOptions` (`{ key, label, color }`) + `picked` + `onPicked`, `seriesView` | a TopStats chart's header: the title on the rule, a chip row for the views, a ⋮ picking the combined series. On mobile the title keeps its row and three flat dots at its right end hold the views, and the series while `seriesView` (`combined`) is open |
| `DeltaBadge` | `kind` count \| duration \| rate, `now`, `then`, `lowerIsBetter`, `variant="canvas"` | a tile's change: % for counts, seconds for a session, points for a rate |
| `Behaviours` | `propertyOptions`, `funnels`, `children({ tab, property, funnel })` | the Goals / Properties / Funnels / Explore card; it owns the tab, the function returns the body |
| `TrendChart` | `metric` (`{ key, label, fmt }`), `series` (`[cur, prev]`), `multi`, `unit`, `period`, `onPick`, `color`, `height` (number or `fill`), `fit`, `loading` | a trend over time buckets: fitted y axis, faint comparison line, dotted unfinished period, tooltip (right click pins); without `onPick` a point is not a button |
| `SegmentBar` | deprecated alias of `ProportionBar` (2026-12-17) | use `ProportionBar` |
| `FunnelChart` | `title`, `steps` (`{ label, visitors }`), `loading` | steps as columns, the drop-off to the next on each chip, the conversion rate in the head |
| `JourneyExplorer` | `journeys` (`{ items, count }`), `loading` | where journeys go from a page or come from; three columns that open as a path is picked |
| `WorldMap` | `rows` (`{ key: ISO code, label, value, filter }`), `onFilter`, `loading`, `shapes`, `unit` | countries shaded by value, tooltip, click filters; Natural Earth 1:110m shapes built in |

Also exported: `formatCount`, `formatDuration`, `formatRange`, `formatBucket`, `formatTick` (the series formatters) and `REGION_NAMES` (ISO 3166-2 code to name).

The cards' type: [[../10-products/04-metric/03-look|Metric look]].

### The Workbox cards (0.10.0; off float in 0.22.0)

**Since kol-dashboards 0.22.0 (plan-2026-12-13-component-families 6.1):** the card ground (`_shared/card.js`) is radius 4 on the field fill with the focus ring, chips are `Tag`, and type is the Style-following `kol-mono-*`, so under Kolbox it draws the sans. The float recipe below is the history.

The float look on the card set and the card kinds the exploration added (float-everything W7 rows 95–114, 2026-11-04; the gap map in style-float--kol-ds-ui). One recipe, worn inline from kol-theme ≥ 0.211.0: a 20 sheet (`--kol-app-menu-r`) on the secondary surface, no rim, Inter through the `kol-float-*` roles with JetBrains Mono for numbers, a sunken pill or field in `--kol-app-well`, selection at fg-16, hover fg-08, the 2px `--kol-app-focus` ring. Rows a group card holds are `TaskCard size="sm"`.

| Component | Main props | What it is |
|-----------|-----------|-----------|
| `Card variant="float"` | `title`, `count`, `meta`, `description`, `value`, `controls`, `onCollapseV` + `collapsedV`, `addLabel` + `onAdd`, `tabs` + `tab` + `onTab`, `defaultCollapsedV`, `foot`, `radius` | the float sheet: its head, the body, the add row (+ label ↵); `collapsedV` keeps the head alone (`folded`, `onFold`, `defaultFolded` deprecated aliases, 0.17.0), the collapsed group. **The editor card** (0.13.0, plan-2026-11-05-float-editor W1.2): `tabs` draws the head as a tab row (the lit tab in the panel role on its 2px rule, the rest label role at fg-48, uppercase) with the chevron flush right at oq-64; `tab`/`onTab` or the card's own; `children` may be `(tab) => …`; `defaultCollapsedV` makes collapse-v the card's own; `foot` the slot 16 under the rows; `radius="window"` the 28 round. A stack is data: map it |
| `StatTiles variant="float"` | items add `spark` (numbers), `size` lg \| sm, `selected` + `onSelect` | lg: label, value in mono 32, `delta` + `note` with a `Sparkline` right; sm: label left, value in Inter 24 right, the window in mono under |
| `StatTiles variant="metric"` | `items` (`{ key, label, value, change?, range?, compare? { value, range }, exact? }`), `selected` + `onSelect` | the selectable metric row, a hairline between tiles, the comparison under each, the exact count on hover; 2, 3, 6 across |
| `RankedList columns` | `columns` (`{ label, value(row), width }`, `width` for a long one), `rows`, `onPick(row)`, `loading` | several numbers a row, a bar behind each label: Goals' Uniques, Total, CR; without `onPick` the rows are still |
| `RankedList variant="float"` | as the default | the rows in Inter, the share bar at the 8 list round, fg-16 on hover |
| `TaskCard` | `title`, `group`, `date`, `chip`, `done` + `onToggle`, `selected`, `onClick`, `size` lg \| sm | a task: checkbox, title, group, the date pill; sm is a group's row with a date or a size chip |
| `KanbanColumn` | `title`, `count`, children | a board lane in the well holding cards |

### Cards (the older family)

| Component | What it is |
|-----------|-----------|
| `DashMetricCard` | single-metric tile (value + delta + optional sparkline) |
| `DashStackedBarCard` | stacked-bar breakdown card |
| `DashChartCard` | a card's head, badge and foot around any chart, a kol-component `Table`, or its own rows (`items`, with `variant` text, meter or ratings); `metricLabel` and `currentValue` put the big number over the chart |

### Chart primitives (SVG, no d3)

| Component | What it is |
|-----------|-----------|
| `LineChart` | line / area series. `variant="float"` (W10 row 153, 0.10.0): the metric selector (`tabs` + `tab` + `onTab`), a `Legend` from `legend` + `interval`, the y scale with a grid rule per label (or `rules`), a `dashed` series for the previous period, `peak`; the record card form is `Card variant="float"` around it |
| `DonutChart` | donut / ring breakdown |
| `Sparkline` | inline trend line (`strokeWidth`); the stat tile's trend in `StatTiles variant="float"` (row 154) |
| `Legend` | a series key: a 16 × 2 swatch per `items` `{ label, color?, dashed? }`, `interval` at the end (row 157); `variant="dots"` a dot, the label and the item's `value`, for a card's foot or under a chart |
| `ProportionBar` | one 8px bar split into `segments` `{ value, color?, label? }` down the ink ladder (row 156). `variant="labelled"`: as tall as a control, the percent and label inside each part, 12 in from the ends, its corners `--kol-radius-8`, `label` and `count` on the line over it, a segment's `ink` for its text |
| `Heatmap` | grid heatmap; `variant="dots"` a dot a cell, its size the value |
| `CalendarHeatmap` | days as tiles, weeks as columns, Monday on top; the props are in the next section |
| `RadialBars` | counts around a dial (Unreleased); the props are in the next section |
| `LineageChart` | things on a time axis and the lines between them (Unreleased); the props are in the next section |
| `Histogram` | binned distribution, `current` one bar in the ink |
| `ScatterPlot` | XY scatter |

The number on a mark is kol-component's `Tooltip`, standing 18 from the pointer and following it (`packages/dashboards/src/shared/useChartLabel.jsx`, not exported). A tap on a mark opens it too, and the next press anywhere closes it. `LineChart`, `DonutChart`, `Heatmap`, `CalendarHeatmap`, `Histogram`, `ScatterPlot`, `RadialBars` and `LineageChart` use it. `DashTooltip` and `useChartTooltip` left (plan-2026-12-25-chess-board-rail 17.1).

### The entry and the recap's charts (Unreleased, 2026-12-30)

Built for kol-hq's recap (plan-2026-12-30-leftovers-charts-and-figma W2). Not published yet. The run: [[../../operations/09-phase-log/2026-12-30-recap-charts|Recap charts]].

**The entry.** Every chart and `RankedList` take the same two props.

| Prop | Default | What it does |
|------|---------|--------------|
| `play` | `false` | runs the chart's entry once, when it turns true |
| `hidden` | `false` | holds the chart at nothing until `play` is true |

| Part | Its entry |
|------|-----------|
| `TrendChart` | the line draws itself on `--kol-motion-open`; what stands beside it fades in |
| `RankedList` | each bar grows from the left on `--kol-motion-open` |
| `CalendarHeatmap` | the counted days fade in across the span, each on `--kol-motion-swap` |
| `RadialBars` | each bar grows outward from the ring on `--kol-motion-open` |
| `LineChart`, `DonutChart`, `Sparkline`, `Heatmap`, `Histogram`, `ScatterPlot`, `ProportionBar`, `FunnelChart`, `JourneyExplorer`, `WorldMap`, `LineageChart` | the shared one: the chart is uncovered from the left on `--kol-motion-open` |

**`CalendarHeatmap`.**

| Prop | Default | What it does |
|------|---------|--------------|
| `days` | an empty `Map` | the count of each day, by `YYYY-MM-DD` |
| `end` | today | the last day drawn; `weeks` run back from it |
| `weeks` | `53` | how many weeks |
| `year` | none | draws 1 January to 31 December of that year in place of `weeks` back from `end` |
| `bands` | `1` | breaks the weeks into rows; a number, or `auto`: one row from 800 wide, two from 480, three under 480 |
| `color` | `var(--kol-palette-blue)` | the one colour of the counted days |
| `colorOf` | none | `(key) => string`, the colour of one day in place of `color` |
| `label` | `deploys` | the unit after a day's count, or `({ key, date, value }) => string` for the whole label |
| `onPick` | none | `(key) => void`; a counted day becomes a button |
| `play`, `hidden` | `false` | the entry |

**`RadialBars`** (new).

| Prop | Default | What it does |
|------|---------|--------------|
| `data` | `[]` | `[{ key, label, value }]`, a bar each |
| `colorOf` | none | `(row, i) => string`, a bar's colour; `--kol-accent-primary` without it |
| `shade` | none | `[from, to]`, the shaded span, in positions |
| `ticks` | every quarter | which positions carry their number outside the dial; none when the count of rows does not divide by four |
| `label` | none | the unit after a bar's count, or `(row) => string` for the whole label |
| `legend` | none | `Legend`'s items, drawn as dots under the dial |
| `onPick` | none | `(row) => void`; a bar's whole slot is the button |
| `play`, `hidden` | `false` | the entry |

**`LineageChart`** (new).

| Prop | Default | What it does |
|------|---------|--------------|
| `chains` | `[]` | `[{ chain: [{ id, date }], note }]`, each a line through nodes, oldest first |
| `ends` | `[]` | `[{ id, date, into, label }]`, the nodes that ended and what took them |
| `colorOf` | none | `(id) => string`, a dot's colour; `--kol-oq-48` without it |
| `from` | the first date in the data | where the axis starts, a `Date` or a date string |
| `to` | the last date in the data | where the axis ends |
| `legend` | none | `Legend`'s items, drawn as dots above the chart |
| `onPick` | none | `(id) => void`; a node's dot and name are one button |
| `play`, `hidden` | `false` | the entry |

```jsx
import { CalendarHeatmap, RadialBars, LineageChart } from '@kolkrabbi/kol-dashboards'

<CalendarHeatmap days={days} year={2026} bands="auto" colorOf={colourOfDay} onPick={openDay} play={seen} hidden />
<RadialBars data={hours} shade={[0, 6]} label="commits" onPick={openHour} play={seen} hidden />
<LineageChart chains={chains} ends={ends} from="2026-01-01" to="2026-12-31" onPick={openRepo} play={seen} hidden />
```

How the entry runs (`packages/dashboards/src/shared/useChartEntry.js`, not exported): a chart with `hidden` and no `play` draws nothing. When `play` turns true it paints once at its start, moves, and then carries nothing of the entry. The run lasts the time in `--kol-motion-open`; CalendarHeatmap's lasts `--kol-motion-swap` longer. With `play` or `hidden` set, the root carries `data-chart-entry` with the phase: `hold`, `start`, `run` or `end`. Under reduced motion a played chart is at `end` at once and nothing moves.

`CalendarHeatmap`: a day's depth is its count, in four steps of the day's colour. With `onPick`, each counted day is a button with the day's label as its name; a day with no count is not a button, and without `onPick` no day is. With `year` the chart draws every day of that year, 365 or 366.

`RadialBars`: a bar a row, clockwise from 12 o'clock, its length its share of the busiest row. The ring's radius is 30% of the dial's. The dial knows positions, not hours: 24 rows are the hours of a day, 7 the days of a week, 12 the months of a year. A bar stands in the middle of its slot, so a tick marks the line between two slots. With `onPick` a slot takes Tab, Enter and Space, and shows the focus ring.

`LineageChart`: one node an id, a dot at its earliest date with its name to the right, and a link to each node that grew out of it. Rows run depth first, a node above what grew out of it, so only a node with two parents can cause a crossing. A node in `ends` runs out to its end date: to a bar, or into the row of the node in `into`. A name is cut by its measured width where it would reach the edge or the next dot on its row. Rows are 34 high, and 26 past thirty nodes. The layout follows its box up to 1200 wide. With `onPick` a node takes Tab, Enter and Space, and shows the focus ring.

### Layout, shared & compositions

| Export | What |
|--------|------|
| `DashboardBar` | the row over the cards: `lead` at the left, the filter, date and menu buttons as children at the right. On mobile it is always one row, each button the mobile one, 32 to the eye and 44 to the finger; `scroll` starts them at the left and scrolls sideways with a fade |
| `DashboardGrid`, `GridCard` | responsive grid (container queries) + grid cell |
| `useCountUp` | count-up animation hook |
| `formatMetric`, `formatCompact`, `formatPercent`, `formatDelta` | number formatters |
| `DashboardWall` | Folio's dashboard as one screen for a big monitor (Unreleased, plan-2026-12-16-small-kol-code 6.4). `lanes` (with `working` and `done` lane ids), `events` (`date`, `time`, `end`, `label`), `pulse` (`{ week: { visitors, before }, today, online, apps, deploys }`), `projects` (`{ title, done, all }`), `late` and `signedOut` per block, `pages` + `onPage` (the keys 1 to 9; the bar is the app's), `wallMode` + `onWallMode`, `now`; `onAdd(kind, item)`, `onEdit`, `onMove` and `onToggle` as `(kind, next, prev)`, `onRemove(kind, item)` after ten seconds to undo. Keys N, arrows, Enter, Space, `[` `]`, `-` `=`, Delete, ⌘Z, F, 1 to 9. Look: kol-theme `.kol-dash-wall-*` |
| `RANGES`, `DEPLOY_STATE_COLORS`, `DEPLOY_STATE_LABELS`, `TYPE_COLORS`, `PALETTE`, `MILESTONE_COLORS`, `formatB2Size`, `timeAgo` | view-level tokens + formatters |

## Consumer notes

- **Data and charts**: [[../10-products/04-metric/01-overview|Metric, Rules]].
- **Shared primitives stay in `kol-component`**: this package depends on `kol-component` + `kol-icons` + `kol-theme`.
- **Peers**: `react` / `react-dom` are the only ones.
- **CSS** ships in `@kolkrabbi/kol-theme` (`kol-components-dashboards.css`): this package ships JS only. Vite + Tailwind v4 consumer (`@source "…/node_modules/@kolkrabbi/kol-dashboards/src"`: Tailwind skips `node_modules`, or the utilities never generate).
- Live dashboard: `apps/metric`, which keeps its own `MetricsDashboard.jsx`.
