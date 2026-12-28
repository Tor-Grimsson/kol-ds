---
title: Pulse overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-28
description: What Pulse is and where it is written
tags:
  - domain/compositions
  - domain/app-shell
  - domain/dashboards
related:
  - "[[INDEX|Pulse]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../00-overview/01-package-topology|Package topology]]"
  - "[[../../09-apps/08-pulse/01-pulse|Pulse app]]"
---

# Pulse overview

## Parts

| Part | From | What it is |
|---|---|---|
| `kol-pulse` | the package's command | The dashboard in the terminal |
| `fetchPulse`, `loadHistory`, `saveHistory` | `@kolkrabbi/kol-pulse` | Reading the feed and keeping its history |
| `frame`, `screen`, `spark` | `@kolkrabbi/kol-pulse` | Drawing it |
| `run`, `bannerLines` | `@kolkrabbi/kol-pulse` | Running it in this terminal, and the banner |
| `pulse`, `KEYS`, `FLAGS` | `@kolkrabbi/kol-pulse/program` | The dashboard as a program, for a terminal or a page, with its keys and flags |

## Running it

```sh
npx @kolkrabbi/kol-pulse
```

It runs in the terminal and needs Node 18 or newer. It reads `https://metric.kolkrabbi.io/api/pulse`.

| Flag | Does |
|---|---|
| `--url` | Another feed |
| `--key` | A key for the feed |
| `--name` | The banner text |
| `--once` | One frame, then exit |

`q` quits and `r` refreshes. Each flag's variable and default: `packages/pulse/README.md`.

## Rules

| Rule | Why |
|---|---|
| A client's key shows only their sites, and a refused key exits 1 | One feed serves several clients |
| The terminal is put back on `q`, Ctrl+C and a crash | A dashboard never leaves a broken screen |
| No runtime dependency beyond kol-terminal's plain modules | It starts from `npx` |

## Where

| What | Where |
|---|---|
| Flags, keys, what it shows, the feed | `packages/pulse/README.md` |
| The frame it draws | `packages/pulse/src/draw.js` |
| Its page, pulse.kolkrabbi.io | [[../../09-apps/08-pulse/01-pulse\|Pulse app]] |
| Its place among the packages | [[../../00-overview/01-package-topology\|Package topology]] |
| What it is built on | [[../06-terminal/INDEX\|Terminal]] |
| Its feed's dashboard | [[../04-metric/INDEX\|Metric]] |
