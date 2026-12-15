# Handoff — 2026-12-14 04:06

## Goal of the current arc
Chess built the way fxr builds its screens: every chess screen in fxr's frame (Home with HomeRail, the rest with the switcher, a left rail, a right rail of Properties, the dock), Settings as fxr's window. Spec: `docs/operations/07-apps-tier/12-chess-sitemap.md`. Plan: `.kol/llm-context/plan-2026-12-14-database-on-fxr.md` W7 (W1 to W6 built).

## Last actions taken (causal trail, newest first)
- Sitemap fixed on his word: Home's places are the chess screens (Overview, Board, Play, Database, Statistics, Insights, The bot, then Settings); results, colour, time class and month are the browser's filter Dropdowns, never places. W7 7.1 says the same.
- Wrote `docs/operations/07-apps-tier/12-chess-sitemap.md` (no sitemap existed), INDEX row, sibling link from 11-kolbox-audit, linked from W7 7.1.
- Read fxr docs in full (01-home, switcher and addresses, rails, search, windows, wave-mark menus) and KOL 17-settings, 19-rails, 26-kolbox-system, 08-chess-system; wrote them into W7 7.0.
- W7 written: every route in fxr's two rails; 7.2 is NO CHECKS (his ruling); Settings stays the window.
- Shipped this session: kol-theme 0.285.0 (new TG Rot roman and italic, TG Rot Mono behind `data-mono`), kol-shell 0.166.0 (Mono row in the settings window), kol-component 0.447.0 (chess W1 to W6). Tickets `TgRotMono-fxr`, `-website` (closed), `-branding`, `-hq`. Showcase `/foundations/mono` specimen. ARCHITECTURE §12: fxr is the origin.
- Phase log `docs/operations/09-phase-log/2026-12-14-chess-held-to-fxr.md` (title "Chess on fxr").

## Current state / open decision points
- W7 not started. A and B: Overview, Statistics, Insights, The bot, Play still have no fxr rails (B has only the switcher; `_local/screenshots/370` to `385`).
- His rulings this arc, binding: NO CHECKS (no new checks, no R6 changes, no tables, no picture rounds; one picture per route at the end only). fxr is read first, Folio second. Settings is the window, never a rail. Places are screens, never views over games.
- My calls in the sitemap not yet ruled by him: Overview becomes Home and its landing words move to Settings › About; per-screen right rail contents (Statistics: time class, date range, colour, rated; Play: opponent, clock, engine strength; The bot: rating band, era, strength).
- Still his: `BrowserTopBar` into kol-shell; A's Settings as the window.
- TG Rot Mono swap (mono plan W4) parked on his word.

## Next intended action
- Build W7 from the sitemap, region by region, reading the fxr doc for each region before drawing it. No checks. Then one picture per route for him, and publish.

## Working memory not yet in AGENT-CONTEXT
- He is out of patience: every suggestion must be checked against fxr's docs and the chess app as it already is before it is said; don't invent structure (the "places = wins/losses" proposal nearly derailed the plan).
- The export's CHANGELOG has no line for the 2026-12-14 TG Rot italic; collect.sh needs a rerun on his side.
- One `validate:render` media R1 reading did not repeat on its own run (flake).
- Goal file for this session is `status: done`; set a new one for W7.
