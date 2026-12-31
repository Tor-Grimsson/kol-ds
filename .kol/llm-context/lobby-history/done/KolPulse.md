---
component: KolPulse
source: ~/.dotfiles/lobby/inbox/pulse-metric-dashboard.md (the working Python version, full source inside) + kol-website/apps/metric/api/pulse.js (the feed)
staged: 2026-12-21
status: draft
deps: [@kolkrabbi/kol-terminal]
---

# KolPulse

## Purpose
A new package, `@kolkrabbi/kol-pulse`: a terminal dashboard of a site's live visitors and deploys, for the user's clients. They run `npx @kolkrabbi/kol-pulse` and see their own sites. A working version exists in Python (the dotfiles ticket above, running on the Atlas VM as `pulse`); this is its real form in Node.

## What it shows (match the Python version)
- Header: the client's name as a kol-terminal banner (TG Gullhamrar, hatch shadow, `cellsAnsi`), small; the time; `offline` in red when a fetch fails.
- Now: today, live, this week, and the change against the week before.
- A sparkline of today and live over every reading kept (`~/.cache/kol-pulse/<host>.json`, last 500), so it grows across runs.
- This week's visitors per app as bars, biggest first.
- The last deploys: state dot (green ready, red error or cancelled, yellow otherwise), project, source, age. Only from 90 columns.
- Keys: `q` quits, `r` refreshes now. Refresh every 30 s. All text clips to the window; resizes redraw.

## The feed (the contract)
GET a URL, JSON in the shape kol-website's metric `/api/pulse` answers today:
`{ at, today, live, week: { visitors, before }, apps: [{ id, label, visitors, before }], deploys: [{ id, project, state, created, source }] }`.
- `--url` / `KOL_PULSE_URL`: default `https://metric.kolkrabbi.io/api/pulse` (the studio's own, public).
- `--key` / `KOL_PULSE_KEY`: sent as `Authorization: Bearer <key>`. A client's key gets only their own sites; kol-website builds that side (its plan `2026-12-21-pulse`).
- `--name`: the banner text (default: the URL's host).

## Rules
- Node, no React, no runtime dependencies beyond kol-terminal's plain modules (`cells.js`, `figlet.js`, the fonts). Raw ANSI and the alternate screen; restore the terminal on exit, Ctrl+C and a crash.
- `npx` must work with nothing installed but Node.
- A `--once` flag that prints one frame and exits, for checks and for piping.

## Definition of done
- [ ] `npx @kolkrabbi/kol-pulse` draws the studio's live numbers; `--once` output matches the Python version's sections.
- [ ] `--url` and `--key` read another feed; a 401 says "that key is not valid" and exits 1.
- [ ] the terminal is restored after `q`, Ctrl+C and a thrown error.
- [ ] published; the version returned to kol-website's receipt.

## ✅ RESOLUTION — 2026-12-21 · kol-pulse@0.1.0

New package @kolkrabbi/kol-pulse 0.1.0: npx @kolkrabbi/kol-pulse draws the studio's live numbers with the Python version's sections (banner in TG Gullhamrar 8 with the hatch shadow when the rows allow, now, sparklines kept per host in ~/.cache/kol-pulse/<host>.json, apps as bars, deploys from 90 columns). --url/KOL_PULSE_URL, --key/KOL_PULSE_KEY as a Bearer token, --name, --once. A 401 or 403 prints 'that key is not valid' and exits 1. q, Ctrl+C and a crash restore the terminal (checked under a pty). Node only, its one dependency kol-terminal 0.3.1, which now exports /cells and /figlet and has kol-theme as an optional peer; npx from an empty folder works.

**Remainder here:** none — kol-website bump kol-pulse@0.1.0.

