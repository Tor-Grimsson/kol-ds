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
| `fetchPulse`, `loadSettings`, `saveSettings` | `@kolkrabbi/kol-pulse` | Reading the feed and keeping the options |
| `frame`, `screen`, `spark` | `@kolkrabbi/kol-pulse` | Drawing an older feed's one screen |
| `run`, `bannerLines` | `@kolkrabbi/kol-pulse` | Running it in this terminal, and the load screen's large letters |
| `pulse`, `KEYS`, `FLAGS` | `@kolkrabbi/kol-pulse/program` | The dashboard as a program, for a terminal or a page, with its keys and flags |

## Running it

```sh
npx @kolkrabbi/kol-pulse
```

It runs in the terminal and needs Node 18 or newer. It reads `https://metric.kolkrabbi.io/api/pulse`.

| Flag | Does |
|---|---|
| `--view` | The screen it opens on |
| `--range` | The period |
| `--app` | One app alone |
| `--url` | Another feed |
| `--key` | A key for the feed |
| `--name` | The word in large letters on the load screen; it leaves when the numbers arrive |
| `--once` | One frame, then exit |

## Screens

| Key | Screen |
|---|---|
| `1` | Overview |
| `2` | Traffic |
| `3` | Audience |
| `4` | Apps |
| `5` | Deploys |
| `6` | Studio |
| `7` | Live |

`?` lists the keys. What each screen shows, every key, and each flag's variable and default: `packages/pulse/README.md`.

## Rules

| Rule | Why |
|---|---|
| A client's key shows only their sites, and a refused key exits 1 | One feed serves several clients |
| An answer is one screen, and only the screen on show is read | Seven screens would be some hundred questions every 30 s |
| A filter goes with every screen, and Esc takes it off | One question is asked of all of it |
| No number is shown under a period it is not from | A new period clears the screen until its answer is in |
| A feed with no `view` in its answer draws one screen | The package and the feed ship apart |
| Studio shows counts, never a file, folder or draft name | The studio's feed is open |
| The terminal is put back on `q`, Ctrl+C and a crash | A dashboard never leaves a broken screen |
| No runtime dependency beyond kol-terminal's plain modules | It starts from `npx` |

## Where

| What | Where |
|---|---|
| Flags, keys, what it shows, the feed | `packages/pulse/README.md` |
| The boxes of each screen | `packages/pulse/src/views.js` |
| The charts and the map | `packages/pulse/src/charts.js`, `world.js` |
| The rows, tabs and colours around them | `packages/pulse/src/frame.js` |
| The keys and the state | `packages/pulse/src/program.js` |
| An older feed's screen | `packages/pulse/src/draw.js` |
| The feed | kol-website, `apps/metric/api/pulse.js` and `src/pulse/views.js` |
| Its page, pulse.kolkrabbi.io | [[../../09-apps/08-pulse/01-pulse\|Pulse app]] |
| Its place among the packages | [[../../00-overview/01-package-topology\|Package topology]] |
| What it is built on | [[../06-terminal/INDEX\|Terminal]] |
| Its feed's dashboard | [[../04-metric/INDEX\|Metric]] |
