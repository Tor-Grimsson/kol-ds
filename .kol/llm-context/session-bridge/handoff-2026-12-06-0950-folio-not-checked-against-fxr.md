# Handoff — 2026-12-06 09:50

## Goal of the current arc
Folio (`pnpm folio`, localhost:5217) built on KOL parts, per `.kol/llm-context/plan-2026-12-06-folio-home.md`. He has rejected the result: folio's screens do not match fxr's, and phases were marked built without being compared to fxr.

## Last actions taken (causal trail, newest first)
- He reviewed and rejected four things (screenshots in `_local/tmp/159-folio/his/` 79 to 83):
  - the New document button: plus on the right;
  - the whole `/library` page: "nothing uses kolbox or fxr components";
  - the Fresh on your shelf cards;
  - the writer (`/new`): "not at all even close" to fxr's.
- W7 built (plan section W7):
  - 7.1: `ShellHeader variant="folio"` in kol-framework; folio's masthead and the three /mockups mastheads moved onto it; the old copies are in `_local/retired/161-folio-masthead/`.
  - 7.2: `SectionHero variant="folio"`, with `theme="light"`, on the home and the /landing hero.
  - 7.3: folio's borders moved to `border-folio-rule`.
  - 7.4: `Table variant="list"` sorts and links; `catalog` retired.
  - 7.5: `ContentCard variant="folio"`.
  - 7.6: verdict list at `_local/tmp/159-folio/7.6-verdicts.md`.
- Unpublished, under `## Unreleased`:
  - kol-component: Table list, SectionHero folio, ContentCard folio, TabsRow choice;
  - kol-framework: ShellHeader folio;
  - kol-theme: the CSS.

## Current state / open decision points
- 4.2 (the writer "built from fxr's writer code") is marked ✅ in the plan, but it is false. Reopen it.
- The `/library` page (`apps/folio/src/folio/FolioShelf.jsx`) was built from the Figma mockup and never compared against fxr's Home.
- The New document button (`FolioShelf.jsx:146`) uses `iconRight="plus"`. A KOL button puts its icon on the left.
- The Fresh cards (`FolioShelf.jsx:213`) are `ContentCard folio`. They look different because `meta` falls back to `book.call` for one-chapter books and long titles truncate.
- Waiting on his ruling:
  - the six items in `_local/tmp/159-folio/7.6-verdicts.md`;
  - `_local/tmp/159-folio/type-flags.md`.
- W6 (Figma) waits on his review of the code.

## Next intended action
- Do nothing until he says what. If he says to fix the writer, start here:
  - Screenshot fxr's writer and folio's `/new` at the same viewport.
  - Read kol-fxr `src/writer/` next to folio's `FolioWrite.jsx`, `EditorChrome.jsx` and `Rich.jsx`.
  - Give him the list of differences with file and line, before changing any code.

## Working memory not yet in AGENT-CONTEXT
- How the failure happened, which he named:
  - Phases were closed on numbers the agent picked (x positions, box sizes, token counts), never on a side-by-side look against fxr.
  - Things were reported as fixed before anyone looked at them.
  - The flag list stood in for actual fixes.
- fxr is a reference, not a law. His words: "fxr can be a good reference BUT NOT AS AN ABSOLUTE LAW".
- He calls the design-system tier KOL and the edge surfaces Rails. Don't propose; answer, then act on his word. He is out of patience: keep replies short and factual.
- The goal file `.kol/llm-context/.active-goal-279080bf-….md` is set to done.
- The lobby watch is still running in the background.
