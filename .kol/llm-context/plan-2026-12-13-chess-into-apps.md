# Plan — Chess rebuilt in `apps/chess` on the current Styles

**Raised:** 2026-12-13, his words: *"take it in and build it in DS apss/chess develop it there, make it take the new styles and process everything that relates to it, then we decide if we take and ship the ai engine and everything, the database and the opponent engine, the review etc. … if we do then chess repo from their end just builds it again, like how fxr builds or record using folio."*
**Status:** MOVED 2026-12-13 to plan-2026-12-13-effects-page-and-rails W5, on his word. Kept for the record; read that plan. Starts after plan-2026-12-13-shadows-and-effects is done (agreed: *"its own plan after this one agreed"*). Not yet shaped into phases.
**Shape:** W › phase › list, written when it starts.

## Agreed so far

- The source is `~/dev/projects/kol-chess`, the latest chess. It runs kol-component 0.152 and kol-theme 0.121 against today's 0.443 and 0.281, so it is rebuilt in `apps/chess` against the current packages, not washed in place.
- First in: the screens (play, lobby, stats, review, settings), on `packages/chess` and the current Styles, shadows and glass.
- Behind a boundary: Stockfish, the trained opponent model (`onnxruntime-web`, `train/`), the DuckDB database. `apps/chess` runs them from fixtures, as Folio runs from its fixture vault.
- Decided later, piece by piece: whether the engine, the database, the opponent and the review ship in the package. If they do, kol-chess builds from the package as fxr and record do.
- The 68 old chess classes leave with shadows-and-effects W0; kol-chess does not use them.

## W0 — The read (first, before any phase is written)

- Only kol-chess's dependency list and folder layout have been read. Its code is read in full, and the phases are written from that.

## Open for the chess talk (his words, 2026-12-13)

- *"are the images from shocase not supposed to be in this doc? system tracker? … I think the docs is kinda messy tbh … we should connect the componnet names in whatever doc its in to the _assets images of those components via wikilinks. right? … log this as open for when we talk about chess migration"*
- Where it stands: not cancelled. It is plan-2026-12-13-family-pages 2.1 (showcase pictures per component into `docs/documentation/03-components/_assets/families/`) and 2.2 (family pages with the pictures wikilinked), still DRAFT and unbuilt. It does not yet reach the system tracker or the other docs that name a component, and `docs/operations/03-showcase/` is a separate pile of audit docs to sort.

**The ship talk now lives in** plan-2026-12-16-chess-ship (PARKED).

## Waiting for the talk after W5 (taken out of the build plan 2026-12-13)

- What ships, piece by piece: the engine, the opponent, the database, the review. Each yes goes into `packages/chess` or its own package; each no stays in the kol-chess repo.
- After that: the kol-chess repo drops its own screens and builds from the package, as kol-fxr and record build from theirs.
