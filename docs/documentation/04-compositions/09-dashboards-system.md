---
title: Dashboards system
type: reference
status: canonical
created: 2026-07-31
updated: 2026-12-17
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
  - showcase/src/sets/metrics-dashboard.jsx
tags:
  - domain/compositions
  - domain/dashboards
  - domain/layout
related:
  - "[[../03-components/families/06-dashboard|Dashboard family]]"
  - "[[../00-overview/01-package-topology|package topology]]"
  - "[[08-chess-system|chess system]]"
---

# Dashboards system — `@kolkrabbi/kol-dashboards`

The parts, pictured in both Styles: [[../03-components/families/06-dashboard|Dashboard family]].

The dashboards / analytics system — hand-rolled SVG visualisations (**no d3**), a card family and a responsive grid. Lifted out of `kol-component` on 2026-07-09 because it's consumed by every repo with a metrics/analytics view and versions on its own cadence.

```js
import { Card, StatTiles } from '@kolkrabbi/kol-dashboards'
```

## Component index

### The card set (0.9.0 — metric's look)

One card system for every dashboard, carried from metric's app code (DashboardCardSet, 2026-11-03). Phone rules are built in, min-width steps only.

| Component | Main props | What it is |
|-----------|-----------|-----------|
| `Card` | `title` · `tabs` + `tab` + `onTab` (a tab with `options` opens a `Menu`, `search` + `empty`) · `controls` · `onExpand` · `footLeft` · `footRight` · `footPad` | the card: the title or tab row ON the header's rule, controls right, a body that fills, a foot. `Card.Head` is the header alone |
| `RankedList` | `rows` (`{ key?, label, value, icon?, display?, prev?, disabled? }`) · `total` · `column` · `valueLabel` · `onPick(row)` · `limit` (9) · `empty` · `loading` · `format` | ranked rows: a share bar behind the label, value right, share % on hover, trend arrow from `prev`; labels 14 under md, wrap to 2 lines |
| `StatTiles` | `items` (`{ key?, label, value, color?, note?, delta? }`) · `size` sm \| lg · `selected` + `onSelect` · `columns` | number tiles, static or selectable, any count — sm inside a card body (2 across under sm), lg as a section's head (2 · 3 · 6) |
| `DetailsOverlay` | `open` · `onClose` · `title` · `columns` (`{ key, label, fmt? }`) · `rows` · `loading` | the expanded view: FullscreenOverlay, search, sortable columns |

### The metric page's parts (0.12.0 — apps/metric's own drawing, W5.1)

What apps/metric drew itself, now exported with props for its data and no baked fixture. `variant` only where the look differs.

| Component | Main props | What it is |
|-----------|-----------|-----------|
| `TopStats` | `variant` plausible \| colour · `items` · `selected` + `onSelect` · `children` (the chart) | a section's head card: `StatTiles variant="metric"` (plausible) or `StatTiles size="lg"` flush to the top (colour) over the selected metric's chart |
| `ChartHead` | `title` · `view` + `views` + `onView` · `seriesOptions` (`{ key, label, color }`) + `picked` + `onPicked` | a TopStats chart's header: the title on the rule, a chip row for the views, a ⋮ picking the combined series |
| `DeltaBadge` | `kind` count \| duration \| rate · `now` · `then` · `lowerIsBetter` · `variant="canvas"` | a tile's change: % for counts, seconds for a session, points for a rate |
| `Behaviours` | `propertyOptions` · `funnels` · `children({ tab, property, funnel })` | the Goals / Properties / Funnels / Explore card; it owns the tab, the function returns the body |
| `TrendChart` | `metric` (`{ key, label, fmt }`) · `series` (`[cur, prev]`) · `multi` · `unit` · `period` · `onPick` · `color` · `height` (number or `fill`) · `fit` · `loading` | a trend over time buckets: fitted y axis, faint comparison line, dotted unfinished period, tooltip (right click pins) |
| `SegmentBar` | deprecated alias of `ProportionBar` (2026-12-17) | use `ProportionBar` |
| `FunnelChart` | `title` · `steps` (`{ label, visitors }`) · `loading` | steps as columns, the drop-off to the next on each chip, the conversion rate in the head |
| `JourneyExplorer` | `journeys` (`{ items, count }`) · `loading` | where journeys go from a page or come from; three columns that open as a path is picked |
| `WorldMap` | `rows` (`{ key: ISO code, label, value, filter }`) · `onFilter` · `loading` · `shapes` · `unit` | countries shaded by value, tooltip, click filters; Natural Earth 1:110m shapes built in |

Also exported: `formatCount` · `formatDuration` · `formatRange` · `formatBucket` · `formatTick` (the series formatters) and `REGION_NAMES` (ISO 3166-2 code to name).

**The cards' text follows the Style (2026-12-15, plan-2026-12-15-metric-on-kolbox 2.3).** `Card`, `StatTiles`, `RankedList`, `DeltaBadge`, `TrendChart`, `Heatmap`, `CalendarHeatmap`, `SegmentBar` and `WorldMap` draw their labels, heads, rows, values, axis and foot in `.kol-dash-text` (`kol-components-dashboards.css`: Default's `kol-helper-12`, with `--sm` for the 10, `--lg` for the 14, `--caps` and `--tab` for the capitals), the stat figure in `.kol-dash-figure` (the tile's `--n-size`, the title weight). Each value falls back to Default's, so Default is unchanged; Kolbox gives Inter 11 / 16 at its label weight, no capitals, `--kol-ui-meta-ink` for meta and `--kol-ui-row-ink` for rows and values. Lines read `--kol-kolbox-line`, bars `--kol-kolbox-field`, the segment track `--kol-kolbox-track`, each with Default's `fg-08` behind it. The tab underline is unchanged.

### The Workbox cards (0.10.0; off float in 0.22.0)

**Since kol-dashboards 0.22.0 (plan-2026-12-13-component-families 6.1):** the card ground (`_shared/card.js`) is radius 4 on the field fill with the focus ring, chips are `Tag`, and type is the Style-following `kol-mono-*`, so under Kolbox it draws the sans. The float recipe below is the history.

The float look on the card set and the card kinds the exploration added (float-everything W7 rows 95–114, 2026-11-04; the gap map in style-float--kol-ds-ui). One recipe, worn inline from kol-theme ≥ 0.211.0: a 20 sheet (`--kol-app-menu-r`) on the secondary surface, no rim, Inter through the `kol-float-*` roles with JetBrains Mono for numbers, a sunken pill or field in `--kol-app-well`, selection at fg-16, hover fg-08, the 2px `--kol-app-focus` ring. Rows a group card holds are `TaskCard size="sm"`.

| Component | Main props | What it is |
|-----------|-----------|-----------|
| `Card variant="float"` | `title` · `count` · `meta` · `description` · `value` · `controls` · `onCollapseV` + `collapsedV` · `addLabel` + `onAdd` · `tabs` + `tab` + `onTab` · `defaultCollapsedV` · `foot` · `radius` | the float sheet: its head, the body, the add row (+ label ↵); `collapsedV` keeps the head alone (`folded` · `onFold` · `defaultFolded` deprecated aliases, 0.17.0) — the collapsed group. **The editor card** (0.13.0, plan-2026-11-05-float-editor W1.2): `tabs` draws the head as a tab row (the lit tab in the panel role on its 2px rule, the rest label role at fg-48, uppercase) with the chevron flush right at oq-64; `tab`/`onTab` or the card's own; `children` may be `(tab) => …`; `defaultCollapsedV` makes collapse-v the card's own; `foot` the slot 16 under the rows; `radius="window"` the 28 round. A stack is data — map it |
| `StatTiles variant="float"` | items add `spark` (numbers) · `size` lg \| sm · `selected` + `onSelect` | lg: label · value in mono 32 · `delta` + `note` with a `Sparkline` right; sm: label left, value in Inter 24 right, the window in mono under |
| `StatTiles variant="metric"` | `items` (`{ key, label, value, change?, range?, compare? { value, range }, exact? }`) · `selected` + `onSelect` | the selectable metric row, a hairline between tiles, the comparison under each, the exact count on hover; 2 · 3 · 6 across |
| `RankedList columns` | `columns` (`{ label, value(row) }`) · `rows` · `onPick(row)` · `loading` | several numbers a row, a bar behind each label: Goals' Uniques, Total, CR |
| `RankedList variant="float"` | as the default | the rows in Inter, the share bar at the 8 list round, fg-16 on hover |
| `TaskCard` | `title` · `group` · `date` · `chip` · `done` + `onToggle` · `selected` · `onClick` · `size` lg \| sm | a task: checkbox, title, group, the date pill; sm is a group's row with a date or a size chip |
| `KanbanColumn` | `title` · `count` · children | a board lane in the well holding cards |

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
| `Legend` | a series key — a 16 × 2 swatch per `items` `{ label, color?, dashed? }`, `interval` at the end (row 157); `variant="dots"` a dot, the label and the item's `value`, for a card's foot or under a chart |
| `ProportionBar` | one 8px bar split into `segments` `{ value, color?, label? }` down the ink ladder (row 156) |
| `Heatmap` | grid heatmap |
| `Histogram` | binned distribution, `current` one bar in the ink |
| `ScatterPlot` | XY scatter |

### Layout, shared & compositions

| Export | What |
|--------|------|
| `DashboardGrid`, `GridCard` | responsive grid (container queries) + grid cell |
| `DashTooltip`, `useChartTooltip` | shared hover tooltip + hook |
| `useCountUp` | count-up animation hook |
| `formatMetric`, `formatCompact`, `formatPercent`, `formatDelta` | number formatters |
| `DashboardWall` | Folio's dashboard as one screen for a big monitor (Unreleased, plan-2026-12-16-small-kol-code 6.4). `lanes` (with `working` and `done` lane ids), `events` (`date`, `time`, `end`, `label`), `pulse` (`{ week: { visitors, before }, today, online, apps, deploys }`), `projects` (`{ title, done, all }`), `late` and `signedOut` per block, `pages` + `onPage`, `status`, `wallMode` + `onWallMode`, `now`; `onAdd(kind, item)`, `onEdit`, `onMove` and `onToggle` as `(kind, next, prev)`, `onRemove(kind, item)` after ten seconds to undo. Keys N, arrows, Enter, Space, `[` `]`, `-` `=`, Delete, ⌘Z, F, 1 to 9. Look: kol-theme `.kol-dash-wall-*` |
| `RANGES`, `DEPLOY_STATE_COLORS`, `DEPLOY_STATE_LABELS`, `TYPE_COLORS`, `PALETTE`, `MILESTONE_COLORS`, `formatB2Size`, `timeAgo` | view-level tokens + formatters |

## Consumer notes

- **Data is injected** — a card or chart never fetches; the consumer supplies the adapter, and importing `RANGES` keeps the range→ms mapping single-sourced.
- **Shared primitives stay in `kol-component`** — this package depends on `kol-component` + `kol-icons` + `kol-theme`.
- **No d3** — every chart is hand-rolled SVG; `react` / `react-dom` are the only peers.
- **CSS** ships in `@kolkrabbi/kol-theme` (`kol-components-dashboards.css`) — this package ships JS only. Vite + Tailwind v4 consumer (`@source "…/node_modules/@kolkrabbi/kol-dashboards/src"` — Tailwind skips `node_modules`, or the utilities never generate).
- Live dashboard: `apps/metric`, which keeps its own `MetricsDashboard.jsx`.
