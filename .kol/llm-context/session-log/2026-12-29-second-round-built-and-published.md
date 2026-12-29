# Session: The second round, built and published

**Date:** 2026-12-29
**Agent:** Claude Opus 5.6 (Grim), working from kol-ds-ui
**Summary:** P10 and P24 to P48 built with agents across KOL and six apps, published, and taken by fxr, Monitor, chess, Media, Metric and Record.

## Changes Made

- Published: kol-theme 0.313.0, kol-component 0.473.0, kol-framework 0.96.0, kol-shell 0.189.0, kol-dashboards 0.31.0, kol-folio 0.22.0, kol-terminal 0.10.0. The changelogs carry the breaking exports.
- New: the mobile rule, `AppLanding` with four variants, the rail at an upright tablet's side, `DashboardBar`, the writer on mobile with drawings, and the showcase's Mobile and file types pages.
- `tools/try.mjs` runs an app of another repo on the packages here before a release. He does not want it as the way he looks: publish, then he looks in the apps.
- `figma/masters-owed.json`: masters waiting for Figma work, skipped by the check. The log is `.kol/llm-context/figma-owed.md`.
- The checks: an app page's section is Mobile, not Phone; a video's segments pass by the playlist beside them.

### Read this for the why

- `~/dev/projects/kol-ds-ui/docs/operations/14-reviews/02-2026-12-29-second-round.md`: every point in his words, the pictures, and what is open. The first round is `01-…` beside it.
- The mobile rule: a window under 768, or a tablet held upright, gets the mobile layout (`useMobile()` from kol-component, `mobile:` and `desk:` in Tailwind). A tablet on its side gets the desktop. Say mobile, not phone.

## Current State

### Working
- All 53 checks clean at the publish. The six apps and Pulse build on the published packages.

### Known Issues
- P49: he does not want `AppLanding` as a page in the showcase. Logged only.
- P51 and P52: the places bar too high and the title faded, on his iPhone. Logged only.
- P50: an interface board in fxr's Labs, parked.
- Not run: the render check. Not tried: a real iPad or Pencil.

## Next Steps
1. Wait for his look. Nothing under "His look" in the document is built until he says go.
2. Never start Figma work without his word: an agent was started for one master on this day and he stopped it.

## Amended: 2026-12-29

- A short log of the second round stands in fxr, Monitor, chess and kol-website too, so an agent there has the context.
- His next wishes for chess are logged in that repo, nothing built: `kol-chess/docs/operations/03-play-coach-and-database.md` (the opponent's name and rating, bot and strength, a coach, lessons, game review, new games).
- Told the fxr session that nothing is left to build in `AppFloatNavToPhoneNav`, `CatalogPageBrowserToCatalogFrame` and `KnobSeamDefaultSize`; it cleared the first two. Their 1px position checks were never run.
- kol-website cleared its lobby; `PulseVercelToKolDsUi` is in its `.kol/llm-context/lobby-archive/2026-12-29-cleared/`. Lobby movement that needs nothing from him is not told to him.
