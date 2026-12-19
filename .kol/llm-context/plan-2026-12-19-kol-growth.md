# Plan — kol-growth, one growing-line engine

**Raised:** 2026-12-19, out of `plan-2026-12-19-tighten-packages.md` W3. His words: "its the page loader we made. we should check if fxr has this in labs, it probably does right?"; "lets leave kol-growth alone for now, park for another session".
**Status:** PARKED, for another session.
**Shape:** W › phase › list.
**Laws carried:** never delete, retire to `_local/retired/NNN-<what>/` with an INDEX row; a package version bump lands in the same edit as its change; a consumer is ticketed before an export it uses goes; no git.
**How a phase closes:** on its measurable acceptance line.

## W1 — kol-growth — PARKED

### 1.1 — One growing-line engine — PARKED
- Found: kol-growth (since 2026-10-30) is fxr's differential-growth engine carried here, drawn on a page by kol-component's `GrowthLineStage` (the page loader) and apps/tools.
- fxr does not import it: fxr still runs its own `src/loops/growth/engine.js`, and the two copies already differ.
- My proposal: keep kol-growth as the one engine and ticket kol-fxr to import it in place of its copy, since the loader is KOL's.
- Acceptance once ruled: growth engines across `~/dev/projects` outside `_local`: 1.
