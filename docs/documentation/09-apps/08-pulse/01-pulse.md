---
title: Pulse app
type: reference
status: active
created: 2026-12-28
updated: 2026-12-28
description: The page at pulse.kolkrabbi.io
sources:
  - apps/pulse/src/App.jsx
  - apps/pulse/index.html
  - apps/pulse/vite.config.js
tags:
  - domain/compositions
  - domain/dashboards
related:
  - "[[INDEX|Pulse page]]"
  - "[[../INDEX|Apps]]"
  - "[[../../10-products/07-pulse/01-overview|Pulse overview]]"
  - "[[../../10-products/06-terminal/01-overview|Terminal overview]]"
---

# Pulse app

The page for `npx @kolkrabbi/kol-pulse`. Run it with `pnpm pulse` (port 5199). It moved here from kol-website on 2026-12-28.

## Address

| What | Where |
|---|---|
| Live | `https://pulse.kolkrabbi.io` |
| Host | Vercel `kol-pulse`, Root Directory `apps/pulse`. It builds from this repo since 2026-12-28 |

## Regions

One column, in this order: the banner, what it is, the line to run with a copy button, the dashboard running, and how a client gets a key.

## Host

| Its own | File |
|---|---|
| The banner: Kolkrabbi in TG Gullhamrar 16, cut out of the octopus, on a canvas | `src/App.jsx` |
| The period, comparison, number and colours this browser keeps, under `kol-pulse-settings` | `src/App.jsx` |
| Light or dark from the system, before the first paint | `index.html` |
| Its icons | `public/pulse/` at the repo root |
| Its `robots.txt` and `sitemap.xml`, written at build over the showcase's | `vite.config.js` |

Its numbers come from `https://metric.kolkrabbi.io/api/pulse`, read with no key. The feed is kol-website's, `apps/metric/api/pulse.js`.

The banner is on a canvas because a browser's font does not join block characters. Each cell is one column wide and two half-block pixels high, and a braille cell is its 2 by 4 dots. The page takes KOL's colours and text styles only (`src/index.css`): the order of its imports matters, and the component styles stay out.

## Parts

| KOL part | Package | Where it draws |
|---|---|---|
| `pulse` | kol-pulse | the dashboard, the same program the terminal runs |
| `TerminalWindow` | kol-terminal | the window it runs in |
| `figletLines`, `shadowCells`, `composeUnder`, `OCTOPUS` | kol-terminal | the banner |

## Keys

In the window, once it is clicked: `?` lists them, `q` quits, Ctrl+] gives the keys back to the page. A click works on every tab, box and row.

## Search

None.

## Phone

The dashboard takes the columns that fit, and Screen, Box, Tab, Period and Back are buttons under it.

## States

When the feed does not answer, the dashboard says `offline` and why, and keeps the last numbers it had.
