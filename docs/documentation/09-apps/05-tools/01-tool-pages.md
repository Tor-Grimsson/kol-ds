---
title: Tool pages
type: reference
status: active
created: 2026-12-15
updated: 2026-12-28
description: One page for each tool package
sources:
  - apps/layouts/src/App.jsx
  - apps/layouts/src/tools/markdown/App.jsx
  - apps/layouts/src/tools/search/App.jsx
  - apps/layouts/src/tools/growth/App.jsx
  - apps/layouts/src/tools/catalog/App.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/tools
related:
  - "[[INDEX|Tools]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
---

# Tool pages

One page for each tool package, to try it alone: Markdown, Search, Growth and Catalog.

![[../_assets/tools/tools.png]]

## Address

`/tools/markdown`, `/tools/search`, `/tools/growth/orb`, `/tools/growth/path`, `/tools/growth/outline` and `/tools/catalog`, in `apps/layouts` (`pnpm layouts`). They are rows under Tools in that app's rail. The terminal is in the showcase, at `/components/terminal`.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Canvas | the tool |
| Top bar | its name |
| Switcher | none, the pages are not one app |

## Host

Nothing; each page has its own made-up data.

## Parts

kol-markdown, kol-search, kol-growth and kol-shell's `CatalogPage`. The frame is [[../../04-compositions/16-app-anatomy|App anatomy]].

## Keys

`S` opens the keys on Search and Markdown, in `CommandOverlay mode="shortcuts"`.

## Search

`/tools/search` is where kol-search's reading of words is tried. The extreme cases are at `/app/search`.

## Mobile

One column.

## States

Each tool's own.
