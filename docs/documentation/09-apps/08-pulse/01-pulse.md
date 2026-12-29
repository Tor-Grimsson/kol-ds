---
title: Pulse app
type: reference
status: active
created: 2026-12-28
updated: 2026-12-29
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
  - "[[../../04-compositions/33-landing-pages|Landing pages]]"
---

# Pulse app

The page for `npx @kolkrabbi/kol-pulse`. Run it with `pnpm pulse` (port 5199). It moved here from kol-website on 2026-12-28.

## Address

| What | Where |
|---|---|
| Live | `https://pulse.kolkrabbi.io` |
| Host | Vercel `kol-pulse`, Root Directory `apps/pulse`. It builds from this repo since 2026-12-28 |

## Regions

One screen, nothing scrolls: [[../../04-compositions/33-landing-pages|Landing pages]], Stage (B). The mark, what it is with the line to run and a copy button, the dashboard running the full width, and in the footer how a client gets a key and the Node version.

## Host

| Its own | File |
|---|---|
| The words, and its mark | `src/App.jsx` |
| The period, comparison, number and colours this browser keeps, under `kol-pulse-settings` | `src/App.jsx` |
| Light or dark from the system, before the first paint | `index.html` |
| Its icons | `public/pulse/` at the repo root |
| Its `robots.txt` and `sitemap.xml`, written at build over the showcase's | `vite.config.js` |

Its numbers come from `https://metric.kolkrabbi.io/api/pulse`, read with no key. The feed is kol-website's, `apps/metric/api/pulse.js`.

The page takes KOL's colours, text styles and the styles of the small parts, file by file (`src/index.css`): the order of its imports matters. `vite.config.js` points `@kolkrabbi/kol-shell` at `packages/shell`, until it is in `package.json`.

## Parts

| KOL part | Package | Where it draws |
|---|---|---|
| `pulse` | kol-pulse | the dashboard, the same program the terminal runs |
| `AppLanding` | kol-shell | the page |
| `TerminalWindow` `frameless` | kol-terminal | the box the dashboard runs in |

## Keys

Once the dashboard is clicked: `?` lists them, `q` does nothing here, Ctrl+] gives the keys back to the page. A click works on every tab, box and row.

## Search

None.

## Mobile

The dashboard takes the columns that fit, and Screen, Box, Tab, Period and Back are buttons under it.

## States

When the feed does not answer, the dashboard says `offline` and why, and keeps the last numbers it had.
