---
title: Metric overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-28
description: What Metric is and where it is written
tags:
  - domain/compositions
  - domain/app-shell
  - domain/dashboards
related:
  - "[[INDEX|Metric]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../09-apps/03-dashboard/INDEX|Dashboard app]]"
  - "[[../../09-apps/03-dashboard/01-building-one|Building one]]"
  - "[[../../04-compositions/09-dashboards-system|Dashboards system]]"
---

# Metric overview

## Parts

| Part | From | What it is |
|---|---|---|
| `Card`, `StatTiles`, `RankedList`, `DetailsOverlay` | `@kolkrabbi/kol-dashboards` | The card set |
| `TrendChart`, `LineChart`, `DonutChart`, `Heatmap`, `WorldMap` | `@kolkrabbi/kol-dashboards` | Charts |
| `DashboardGrid`, `GridCard` | `@kolkrabbi/kol-dashboards` | The grid |
| `apps/metric` | this repo | The reference page that wires them |

Every part and its props: [[../../04-compositions/09-dashboards-system|Dashboards system]].

## Running it

From the repo root:

```sh
pnpm metric
```

No port is set, so it opens at Vite's default, `http://localhost:5173`, or the next free one; the terminal prints the address. It runs on fixture data.

## Rules

| Rule | Why |
|---|---|
| A card or chart never fetches. The app hands it the data and owns the fetch or mock adapter | The parts are presentation only |
| Import `RANGES` for the periods | The range to ms mapping has one source |
| Charts are hand-drawn SVG, no d3 | The package draws its own |
| One card set for every dashboard, its phone rules built in with min-width steps only | One look everywhere |

## Where

| What | Where |
|---|---|
| The app's page: regions, keys, search, states | [[../../09-apps/03-dashboard/01-building-one\|Building one]] |
| The app section | [[../../09-apps/03-dashboard/INDEX\|Dashboard app]] |
| The cards and charts | [[../../04-compositions/09-dashboards-system\|Dashboards system]] |
| The reference page, on fixture data | `apps/metric` |
| The parts | `@kolkrabbi/kol-dashboards` |
| The live dashboard and its endpoints | `kol-website/docs/documentation/07-metric/INDEX.md` |
| Its feed in the terminal | [[../07-pulse/INDEX\|Pulse]] |
