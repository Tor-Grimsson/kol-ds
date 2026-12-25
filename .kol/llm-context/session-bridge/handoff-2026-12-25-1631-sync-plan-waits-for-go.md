# Handoff — 2026-12-25 16:31

## Goal of the current arc
A lighter design system: skim and merge parts in code, then make code, the Figma library and Code Connect agree, with a check that stops drift. Plan: `plan-2026-12-25-library-code-sync.md`.

## Last actions taken (causal trail, newest first)
- The apps work (workbench, old root showcase, tools, layouts) split into `plan-2026-12-25-lighter-apps.md`. It is TALK, not approved; only "chess stays" is ruled.
- Checks before the cut done: kol-chess imports `Dropdown` (2 files) and `DashTableCard` (2 files); FieldSeparator and MenuFlyout stay, RailActions merges.
- He ruled the verdicts: yes, with CurveEditor and the six Docs set parts kept.
- Table and verdicts built; Code Connect published to the new library; library renamed `❖ kol-ds-ui--library`.

## Current state / open decision points
- Sync plan: 1.1 and 1.2 done. 1.3, 1.4, W2, W3, W4, Close wait for his one go. He does not want a go per phase.
- Verdicts live in `figma/sync-verdicts.json` (68 retire, 68 merge of which 23 are export-only, 279+2 keep, 305 no-drawing). Reasons: `_local/tmp/505-sync-verdicts/verdicts.md`.
- Goal file `.active-goal-…` is `blocked`, waiting on that go.

## Next intended action
- On his go, run 1.3 with kol-build-agent in batches (retire, then merges, then the 23 exports), publish once per package, then 1.4 directly in the other repos, no tickets.

## Working memory not yet in AGENT-CONTEXT
- 1.4 is direct edits in mirror, monitor, atlas, branding, fxr, website, chess: old names to their replacements, bump packages. Branding takes Chip, SectionHeader and Graphic (53 drawings) home as local files.
- FolioDashboard must be redrawn without TopControlsBar, FooterStrip, DocumentCapsule; the website's record app shows it.
- Usage counts treat files in `apps/` as users; root `showcase/` and `workbench/` are not counted. 24 parts are alive only through a demo app.
- The publish hook runs validate; new parts need a row in `showcase/src/nav/placements.js` and inks as role classes, or the publish is refused.
- Figma refuses Code Connect for a second library on his plan; the active one is set in Figma's admin settings.
- `ICON-WORK.md` and `PAGE-SETUP.md` in the kol-figma skill still give page addresses in the old file.
- Not looked at in a browser: sign-in, hub landing, StudioCreate, StudioDetail, MediaLibrary at phone width, fxr's Home, Library and phone bar.
- He wants short replies, plain words, one proposal, no lists that explain why.
