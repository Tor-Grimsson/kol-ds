---
title: Tool pages
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: One page for each tool package
sources:
  - apps/tools/src/App.jsx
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

`/`, `/markdown`, `/search`, `/growth/orb`, `/growth/path`, `/growth/outline`, `/catalog`, in `apps/tools`.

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

None.

## Search

`/search` is where kol-search's reading of words is tried. The extreme cases are at `/app/search` in `apps/layouts`.

## Phone

One column.

## States

Each tool's own.
