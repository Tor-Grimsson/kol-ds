# Session: One mobile layout, and checks that size themselves

**Date:** 2026-12-29
**Agent:** Grim (Claude Opus 5.6)
**Summary:** The mobile plan was built start to end in one goal loop (34 of 34), nine packages were published and eight apps moved onto them. After it, the check commands were changed to run only what changed.

## Changes Made

### Files Modified
- `.kol/llm-context/plan-2026-12-29-vcap-and-interface-board.md`: the plan, every line ticked, choices noted under each phase
- `packages/`: published icons 0.88.0, theme 0.315.0, component 0.475.0, framework 0.97.0, dashboards 0.33.0, hardware 0.18.1, database 0.3.1, shell 0.191.0, folio 0.24.0
- `scripts/validate-app-head.mjs`: the waiting list holds only Mirror, Atlas and the two Branding apps
- kol-monitor `scripts/check.mjs`, kol-fxr `scripts/checks.mjs`: a check runs only when the files it covers changed
- dotfiles `claude/hooks/check-gate.sh`, `claude/settings.json`: a full check run is refused unless his last message asks

### Features Added/Removed
- KOL mobile views (`MobileHome`, `MobileFiles`, `MobileWork` and the rest), four places in the nav, round controls, a showcase page at `/blocks/mobile-views`
- `headApp` writes an app's viewport, icon, manifest and status bar lines; the eight hand-written manifests are retired
- Docs have full search and a Menu of places on mobile
- fxr, chess, Monitor, Metric and Media are on the views; Monitor has a patch screen (`/patch/<id>`)
- Lint repaired in Media and the website, which had old errors

## Current State

### Working
- All eight apps build on the release. Monitor's app, stage and rack checks, chess's tests and fxr's docs check pass.
- Monitor's rack does no measuring and no saving while it moves.
- `pnpm check` (Monitor) and `pnpm checks` (fxr): `--list` says what would run, a name runs one, `--all` runs everything and is his to ask for.

### Known Issues
- `pnpm validate:render` skipped every app as already clean at 04:00, so the later work was never measured by it. Mobile was measured with `tools/measure-mobile.mjs` and desktop by pictures.
- Not tried: the rack and the status bar on his iPhone, and Media against its live server.
- Monitor's docs site and Slit-Echo checks were recorded on this machine without being run on the release.
- fxr's full suite was not run on the installed release: the worker's run had 2 of 57 failing, both since fixed.

## Next Steps
1. He looks at the rack and the status bar on his iPhone; the apps are added to the home screen again first.
2. Parked in the plan: the name Classic, vcap in KOL, the Interface board in Labs.
3. Four lobby tickets wait for his word: DocsKbdInTables, DocsSiteWikilinksAndLongPaths, FolioTableWikilinks, FolioWriterCreatesTwice.

## Amended — 2026-12-29

- Dropdowns have no open state: the fill is off Zoom, Home's name, Home's menu buttons and the mobile work screen's name and More. The rule is in `docs/documentation/03-components/05-control-chrome.md`.
- A second press on the button that opened a menu closes it, in KOL's `Menu`. It was clicked on mobile Home and Files, Home and Labs on the desk, and Write; the desktop `...` buttons that open at the pointer were not clicked.
- `headApp` sets `<html>` to `100vh` in the installed app. An icon added with a see-through status bar got a screen one status bar short, and the nav stood too high. Mobile was only ever measured in a desktop browser, which does not show it.
- Chess's Home has Start with New game and Paste game; the fixed Play button is gone.
- Published: theme 0.315.1, component 0.475.1, framework 0.97.1, shell 0.191.1, folio 0.24.1. All eight apps are installed on them. `pnpm validate` was clean.
- Not checked: the nav on his iPhone, and a build of the seven apps other than chess.
- Next: he opens chess on his iPhone once it is online. If the nav is still high, the icon is removed and added again.
