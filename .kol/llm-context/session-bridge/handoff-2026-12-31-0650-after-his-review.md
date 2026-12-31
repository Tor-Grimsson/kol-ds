# Handoff: 2026-12-31 06:50

## Goal of the current arc
Finish what the fills, effects and Tuner plan left open, make Generate and Tune open over the current file, make Clouds one, and move every part in fxr's Figma file into the KOL library.

## Last actions taken (causal trail, newest first)
- W5 of `plan-2026-12-31-after-his-review.md` rewritten on his ruling: every part in fxr's Figma file goes to the kol-ds-ui file, fxr's file keeps only screens. He holds the rack paste until 5.1's table exists.
- The plan was read against the code by the main thread and changed in nine places (marked Review). He stopped a Fable review agent: "review" means the main thread reads it.
- `plan-2026-12-31-after-his-review.md` written from his answers to the closing report. Status DRAFT, nothing built.
- `plan-2026-12-31-fills-effects-tuner.md` built. Released: kol-component 0.480.0, kol-theme 0.318.0, kol-shell 0.194.0, kol-hardware 0.19.0, all installed in kol-fxr. Pictures `_local/screenshots/1196` to `1200`.
- Its goal was closed with work still open. He called that out: a box is ticked only when its line is true.

## Current state / open decision points
- The new plan waits for his go. His go is also his word for one KOL release (4.2: kol-component, kol-theme, kol-icons).
- In the source, unreleased, under `## Unreleased` in `packages/component/CHANGELOG.md`: `PickerFill` has no type menu with one gradient kind; `RailTweaks` draws a select where three or four names would be cut.
- Three things in the plan are mine for him to strike: Water caustic made one like Clouds; the page offers Solid alone; the menu words Form… and Tune…; a Mouse switch on the new Clouds.
- Lobby inbox: `FigmaLibraryRebuildLostParts`, closes with his Publish click (5.4).
- kol-fxr's session did the release ticket and is told all folders are free (kol-fxr `session-log/2026-12-31-fills-effects-tuner.md`).

## Next intended action
- On his go: run `plan-2026-12-31-after-his-review.md`. Lanes A (4.1), B (1.1 to 1.3), C (2.1, 2.2) and E (5.1, by `kol-figma-agent`) start at once; D's row swap waits for the release. Agents on Opus, no checks per phase.

## Working memory not yet in AGENT-CONTEXT
- Driving kol-fxr with playwright: start vite alone (`node_modules/.bin/vite --port <p> --strictPort` in kol-fxr), open `/#/editor`, wait for `[aria-label="Rectangle"]`. Scripts are in `_local/tmp/620-plan-pictures/` (`fxr-drive.mjs` and `s*.mjs`).
- A click on the timeline closes the Fill picker; reopen with `[aria-label="Edit fill"]`.
- One oddity not explained: in script `s8.mjs` the first press on a shader row's diamond after a seek to 3.94 s read as not set, while ten cut-down runs of the same steps set it. The key was set by the edit that followed.
- Fixed by the main thread in kol-fxr after the agents: the shader canvas is cleared before each draw (`src/loops/shader/shaderPass.js`), Flatten and a saved pattern keep the new pattern settings (`compose/state.jsx`).
- Figma: fxr's file is `uaSKxmR49yOgWg9c3fTwpi`, the library `pkH8n7uJB7rIZltD92GtFk`; the library's Analog page (`60:2965`) ends with `XYPad`. He wants plain URLs, not links.
- `_local/tmp` next is 622, `_local/screenshots` next is 1201, `_local/retired` next is 439 (434, 436, 438 unused).
