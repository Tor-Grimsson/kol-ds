# Session: Chess leaves, the side rail, the old showcase retired

**Date:** 2026-12-28
**Agent:** Claude (Fable 5.2), with build and docs agents
**Summary:** `plan-2026-12-27-next-chess-move-side-rail-folders.md` built W1 to W9 and published, then three kol-monitor tickets built, published and closed.

## Changes Made

- Chess runs in `~/dev/projects/kol-chess` on the published packages, live data on, its parts as its own source (`src/chess/`). Here `apps/chess`, `public/chess`, `packages/chess` and the chess docs are in `_local/retired/385` to `387`. kol-chess ended at 0.23.0.
- Lighter apps: the workbench (`384`), `apps/tools` (`388`, four pages now at `/tools/...` in `apps/layouts`) and the old root `showcase/` (`390`) are retired. Its data lives in `scripts/data/`; the previews layouts mounts are in `apps/layouts/src/previews/`; 15 page scripts left with it.
- Stations: Folio has a Docs slot (`apps/folio/src/docs/`, kol-folio `frame: false`); new `apps/docs` (`pnpm docs:dev`); the rule is in `09-apps/INDEX.md` and ARCHITECTURE.
- Side rail: `NavRail preset="app"` is 256 open and 48 folded, rows 32 in sentence case, `groups`, `account`, `defaultOpen`, a collapse button, state in `kol-rail-open`. Three sidebar Blocks, `Tree guides`. Numbers on `06-research/14-reference-file.md`.
- Small faults: a menu takes its button's fill; the media preview has its star and tags; `tone="grey"`, `tone="faint"`, `MarkdownPage variant="site"` and 21 unused theme classes are out (`389`, `391`); the middot gate is back and reads docs, showcase content, READMEs and changelogs (1318 lines fixed).
- Product folders: six open with Parts, Adding it or Running it, Rules; chess is a pointer.
- Published: kol-theme 0.310.0, kol-component 0.469.0 then 0.470.0, kol-framework 0.95.0, kol-shell 0.185.0 then 0.186.0, kol-database 0.2.1, kol-folio 0.20.0.
- Tickets: `AppRailNewLook` filed to kol-mirror and kol-branding. From kol-monitor, built and closed: `DocsArticleRailsControlled`, `FileTableColumnsAsData`, `FloatingResizeFromEdges` (new `FloatingEdges` in utilities).
- Chess faults he saw, fixed: Docs is one row in the Home rail; `HomeRail` with no `accountMenu` draws the picture and name alone.

## Current State

### Working
- All plans dated 2026-12-27 are BUILT or SUPERSEDED. The Later list is empty.
- Apps here: showcase, layouts, folio, docs, media, metric.

### Known Issues
- `FileTable` with `onSettings` or `onRemove` was not compared box for box with 0.469.0 (one box unticked on the closed ticket).
- `figma-sync` does not read kol-chess and skips folders named `docs`, so `DocsRail` counts 0 users.
- Folio's search does not read its Docs pages.
- Chess: `/docs/insights` has its own route, so folders shut by hand may reset there.
- `figma-owed.md` holds 41 verdict rows removed with chess, the recount's four proposed retires and the `FloatingEdges` verdict.

## Next Steps
1. `ShowcaseCliTab` is the one ticket in the queue, on his word.
