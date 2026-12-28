# Session: Pulse, seven screens, published

**Date:** 2026-12-28
**Agent:** Grim (Claude Opus 5.6)
**Summary:** Pulse went from one screen to seven, its feed in metric answers for each, and both are live.

## Changes Made

- kol-pulse 0.3.0: Overview, Traffic, Audience, Apps, Deploys, Studio, Live. Keys and clicks for the period, comparison, number, filters, find, zoom and colours; `--view`, `--range`, `--app`, `NO_COLOR`. Breaking: `load` and `save` hold the settings, `loadSettings` and `saveSettings` replace `loadHistory` and `saveHistory`.
- kol-terminal 0.8.0: `./run` takes clicks and the wheel for a program with `mouse: true`.
- `apps/pulse` and the showcase's Pulse page keep the settings; one sentence on the Pulse page rewritten for the seven screens.
- kol-website, `apps/metric`: `/api/pulse?view=`, in `api/pulse.js` and `src/pulse/views.js`; its answer without `view` is unchanged.
- Docs: the Pulse, terminal and Pulse app docs, both READMEs and changelogs, and metric's endpoints page in kol-website.
- Filed `RotMonoAtTiny` in kol-foundry: the `@` in TG Rot Mono is too small.

## Current State

### Working
- metric.kolkrabbi.io answers all seven views. It was deployed on its own from a scratch copy: the live version (`ws-1039`) plus three files, checked file by file. The version before it is `dpl_am93YV2oqk7cEFpjy8KVFABFtvFS`.
- `npx @kolkrabbi/kol-pulse@0.3.0` runs from npm. 0.2.0 works on the new feed, and 0.3.0 draws one screen on an older feed.
- Checks: the tests of pulse, terminal and database-cli, the feed's own, five text checks, a real terminal, and the pages at 1440 and 390 with 0 console errors.

### Known Issues
- The full `pnpm validate` and `validate:render` did not run, on his word: only what the code touched. kol-terminal was published with `--ignore-scripts`, which skips its full check.
- The feed's files are live but were deployed from disk. A kol-website push without `apps/metric/api/pulse.js`, `scripts/pulse.check.mjs` and `src/pulse/views.js` takes the views offline.
- `apps/metric` in kol-website holds other work from 25 December that is not live: the package bump and `ResizableHandle` in `Sections.jsx`.
- 123 of 244 visitors in 28 days are in Santa Clara, so much of the traffic looks automated.

## Next Steps
1. pulse.kolkrabbi.io and the showcase draw the new Pulse once this repo's work is on GitHub; then `PulseVercelToKolDsUi` in kol-website closes.
2. When kol-foundry fixes the `@`, copy the two TG Rot Mono woff2 files into `public/fonts/tg-typefaces/`.
3. Goals and funnels (W5 of `plan-2026-12-28-pulse-screens.md`) stay parked until events are recorded.
