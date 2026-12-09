# Session: Showcase on the docs frame, settings key, kol-folio package

**Date:** 2026-12-09
**Agent:** Claude (Grim)
**Summary:** The showcase frame matched to media, folio and fxr on Kolbox; ⌘, opens settings in three apps; five packages published; Folio lifted into `@kolkrabbi/kol-folio` 0.1.0.

## Changes Made

- Showcase frame (`ShellLayout`, `RailRow`, `RailSection`, workshop CSS): rails draw `NavRow`, Group by is a `TabsRow` track, the bar's tools are one joined icon group, the page sits on `--kol-page-ground`.
- The search window has a tab per space.
- `HubSettingsRail` takes `onOpen` and owns ⌘,; the showcase, media and folio dropped their own bindings (bare `,` gone there, kept on `AppHub`).
- Docs text style on the type ramp; docs cards and callouts on KOL roles; home hero and cards on the page ground.
- Gates run on his yes: 9 failing, all fixed, 43 clean. Retired code block header classes kept as deprecated with ledger rows; `MarkdownTable` left the framework barrel.
- Published: kol-theme 0.265.0, kol-component 0.416.0, kol-framework 0.81.0, kol-shell 0.144.0, kol-workshop 0.54.0.
- `packages/folio` is `@kolkrabbi/kol-folio` 0.1.0: Folio's screens moved out of `apps/folio`, which now mounts `<Folio client library />`. `kol-folio.css` carries its rules.
- Ticket `FolioFromPackage` filed to kol-website, receipt in `lobby/outbox/`.

## Current State

### Working
- All 43 gates clean. `apps/folio` runs on the package (library, a document, the writer checked in the browser).

### Known Issues
- At log time npm had accepted kol-workshop 0.54.0 and kol-folio 0.1.0 but was not serving them yet. Confirm with `npm view`.
- `apps/folio/src/lib` is NOT in the package: it is record's catalogue (client names, people, file names) and must never be published. The host passes it as `library`.
- `<Folio base>` (its own `BrowserRouter`) is not checked in a real host.
- `apps/folio`'s production build fails on a parse error in `src/fixture/client.js:187`, not from this work.

## Next Steps
1. Push (publish is done).
2. `.kol/llm-context/plan-2026-12-09-type-classes-follow-the-skin.md`: planned, three calls his.
3. kol-website acts on `FolioFromPackage`.

## Amended — 2026-12-09

- All six packages are live on npm, kol-workshop 0.54.0 and kol-folio 0.1.0 included (npm held both staged for about an hour). The first Known Issue above is closed.
