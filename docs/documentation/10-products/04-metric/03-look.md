---
title: Metric look
type: reference
status: active
created: 2026-12-26
updated: 2026-12-29
description: How Metric looks
tags:
  - domain/compositions
  - domain/app-shell
  - domain/dashboards
related:
  - "[[INDEX|Metric]]"
  - "[[01-overview|Overview]]"
  - "[[02-references|References]]"
---

# Metric look

| Part | Rule |
|---|---|
| Frame | The figures across the top, then cards in a grid |
| Card | One card set for every dashboard: title or tabs on the header's rule, controls right, a body that fills, a foot |
| Charts | Hand-drawn SVG, no d3 |
| Type | Follows the Style (`.kol-dash-text`, `.kol-dash-figure`) |
| Mobile | `MobileBrowse`: the title in the condensed type, the sites as a split button and Settings on one row, the search under it, the buttons' row, then one column in the same order. The search field opens the search of ⌘K, which finds a metric, a page, a site or a source and goes to it. A tablet held upright is mobile too, its figures three in a row |
| Mobile's row | `DashboardBar`: the dot and the number alone at the left, Filter, the date and the dots as chips at the right, never two rows. The dots lie flat. The steps back and forward and the comparison's period are in them |
| Mobile's chart | `ChartHead`: the title, and at its right end three flat dots with the views and the series |

## Type

**The cards' text follows the Style (2026-12-15, plan-2026-12-15-metric-on-kolbox 2.3).** `Card`, `StatTiles`, `RankedList`, `DeltaBadge`, `TrendChart`, `Heatmap`, `CalendarHeatmap`, `SegmentBar` and `WorldMap` draw their labels, heads, rows, values, axis and foot in `.kol-dash-text` (`kol-components-dashboards.css`: Default's `kol-helper-12`, with `--sm` for the 10, `--lg` for the 14, `--caps` and `--tab` for the capitals), the stat figure in `.kol-dash-figure` (the tile's `--n-size`, the title weight). Each value falls back to Default's, so Default is unchanged; Kolbox gives Inter 11 / 16 at its label weight, no capitals, `--kol-ui-meta-ink` for meta and `--kol-ui-row-ink` for rows and values. Lines read `--kol-kolbox-line`, bars `--kol-kolbox-field`, the segment track `--kol-kolbox-track`, each with Default's `fg-08` behind it. The tab underline is unchanged.

## Picture

![[../../09-apps/_assets/dashboard/metric.png]]

The parts are on [[../../04-compositions/09-dashboards-system|Dashboards system]].
