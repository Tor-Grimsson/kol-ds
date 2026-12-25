# Session: Library and code in sync, 132 parts cut

**Date:** 2026-12-25
**Agent:** Grim (Claude Fable 5.2)
**Summary:** Built plan-2026-12-25-library-code-sync to its close on his one go: the code was cut to the ruled list, the seven repos moved, the library and Code Connect caught up, and a check now holds the three lists together.

## Changes Made

- Code: 720 parts to 588 (68 dropped, 42 merged, 22 exports removed), retired under `_local/retired/323` to `328`; exact "write instead" forms in `docs/operations/01-release/04-retirements.md`.
- Published: kol-theme 0.306.2, kol-component 0.465.0, kol-framework 0.92.0, kol-dashboards 0.28.1, kol-hardware 0.15.0, kol-content 0.21.0, kol-shell 0.181.0, kol-workshop 0.61.0, kol-notes 0.4.0, kol-folio 0.19.0; from kol-branding, kol-styleguide 0.38.0 and kol-resume 0.4.0.
- Seven repos (kol-fxr, kol-branding, kol-monitor, kol-mirror, kol-atlas, kol-website, kol-chess) bumped and edited directly; each builds, none was opened in a browser.
- Library: 54 masters drawn, 35 masters without code resolved, 328 component masters and 888 icon masters; `play-large`, `pause-large`, `record` built as solid sets; the nine app marks restored with `IconIdentity` files.
- Grounds: library variables `ui/track`, `ui/track-active`, `ui/card` hold the code's values; code token `--kol-dash-card-bg` is now `--kol-ui-card`, no alias.
- New scripts: `scripts/write-figma-icons.mjs` (`pnpm figma:icons`), `scripts/validate-figma-sync.mjs` (`pnpm validate:figma-sync`, gate 56 of `pnpm validate`). A `-solid` drawing counts under its base icon's set.
- kol-atlas is off the consumer list (`FROZEN` in `scripts/lib/consumer-roots.mjs`).

## Current State

### Working
- `validate:figma-sync`: 588 parts, 282 drawn and linked, 0 violations. `pnpm validate`: 56 gates clean. Code Connect published, 0 failures.

### Known Issues
- The last Figma changes (three `ui/` variables, 26 rebound fills) wait on his publish of the file.
- kol-website and kol-chess must take kol-theme 0.306.2 and kol-dashboards 0.28.1 together.
- `pnpm validate:render` is red on failures that predate this work; `pnpm build:all` fails on root `showcase/` (its own plan).
- Agents' calls left standing: nine exemptions in kol-figma's `scripts/audit.js`, three `no-drawing` verdicts (Behaviours, ContentCollection, KindPreview), the document-tab bar bound to `ui/card`.
- `_local/tmp/507-parts-merged-snapshot/` is a 25 MB accidental copy.

## Next Steps
1. Root `showcase/` and `workbench/` catch up with the cut (separate plan).
