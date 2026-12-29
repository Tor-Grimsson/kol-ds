---
title: Building one
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: Figures and charts over one period
sources:
  - apps/metric/src/demo7/DemoSeven.jsx
  - apps/folio/src/fixture/dashboard.jsx
  - packages/folio/src/FolioDashboard.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/dashboards
related:
  - "[[INDEX|Dashboard]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../10-products/04-metric/INDEX|Metric product]]"
  - "[[../../10-products/04-metric/01-overview|Metric overview]]"
---

# Building one

A page of figures and charts over one period. metric is the example.

![[../_assets/dashboard/metric.png]]

## Address

`/` in `apps/metric`. Inside Folio it is a host's page, `/dashboard`, drawn by `FolioDashboard` (`@kolkrabbi/kol-folio/dashboard`): the fixture and kol-website's record pass it data and draw nothing of their own. With `wall` the board is kol-dashboards' `DashboardWall`, one screen for a big monitor, under the same bar as every other tab; the keys 1 to 9 open the tabs with an `element`. It scrolls only when the window is too low for it. The fixture shows it.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Canvas | the figures across the top, then cards in a grid |
| Top bar | the period and the site, in metric |
| Windows | Settings and the shortcuts |
| Switcher | Folio's, when it is a page there; none when it stands alone |

## Host

The numbers, already counted. A chart takes rows and never fetches. `apps/metric/src/demo7/data.js` is the shape.

## Parts

Every chart and card: [[../../04-compositions/09-dashboards-system|Dashboards system]]. Pictures: [[../../03-components/families/06-dashboard|the Dashboard family]].

## Keys

⌘K and the window's own list, in metric.

## Search

metric searches its own pages and sources with kol-search. A dashboard with a list of things takes [[../../04-compositions/30-search-system|Search system]].

## Mobile

One column, in the same order. `FolioDashboard`'s wall stands on the page's own ground with the 16 margin, and 32 over Projects.

## States

A card with no rows says so in its own box; one failed source never empties the page.
