# Handoff — 2026-12-26 00:16

## Goal of the current arc

Make the chess app's `/a` screens right inside the Chassis. A first run built everything (plan-2026-12-25-chess-board-rail, W1 to W17) and stopped before publishing; he reviewed the pictures and found it wanting. His corrections are one plan, ruled and ready to build: `.kol/llm-context/plan-2026-12-25-chess-second-pass.md`.

## Last actions taken (causal trail, newest first)

- Wrote his ten rulings into the second-pass plan and marked it READY. No question in it waits on him.
- Moved the Blocks toolbar out of the chess plan into its own draft: `.kol/llm-context/plan-2026-12-26-blocks-toolbar.md`. It runs after the second pass.
- Took Figma out of both plans on his order. Took back two rulings I had written into `figma/sync-verdicts.json` in his name (`ChessBoardSet`, `ChessPlayerBar`).
- Gave the database a docs home: `docs/documentation/10-products/01-database/` (overview, references, look, `_assets/references/` with twelve pictures). Docs gates clean on it. This is phase 9.1, the only built phase.
- Replaced the values I had guessed in the plan with ones the design system or the build already has (listed in the plan under "Values I guessed, now put right").
- Sorted `_local/screenshots/` into `001-before-888/` and `002-chess-board-rail-run/` on his order.
- First run closed: all eight `/a` screens load with no errors, chess tests 103 of 103, `pnpm validate` fails 2 of 56.

## Current state / open decision points

- Nothing is published, no version is bumped, no fxr ticket is filed. Nothing goes out until he has looked at the second pass.
- The first run's code is all in the working tree, unpublished: new package `packages/database`, new `ChessBoardSet` and `ChessPlayerBar`, redrawn default pieces, the reading pages, Statistics, the shared chart Tooltip.
- `pnpm validate` fails on two gates. figma-sync fails on 14 new parts with no ruling: leave it alone, do not write rulings, do not change the gate, do not ask him about it. He says when Figma is worked. comments fails on `scripts/lib/consumer-roots.mjs:20`, a file this work never touched.
- His chess dev server on port 5219 was started before `@kolkrabbi/kol-database` was linked and serves errors until he restarts it. Ports 5212, 5218, 5219 are his; never touch them.
- No server of mine is running. For a check, start a task-scoped copy on its own port (5392 was used: `npx vite --port 5392 --strictPort` in `apps/chess`), note the PID, kill that PID after.
- fxr ticket drafts, not filed: `_local/tmp/519-fxr-ticket-drafts/`.

## Next intended action

- Build `.kol/llm-context/plan-2026-12-25-chess-second-pass.md` in its written order: W1 Board, W2 Games, W3 Database, W4 leftovers, W7 Bot and Insights as docs, W8 Statistics, W9 the other six product folders. Wait for his go before starting; he may set a goal loop on it.
- Before building W3, read `docs/documentation/10-products/01-database/03-look.md` and `02-references.md`: that is the rule the database builds to.
- Before the Rail max width gate (3.4), list every existing rail wider than 380 for him.
- Before W8, read `apps/metric/src` for the real chart and tile values. I have not read it.

## Working memory not yet in AGENT-CONTEXT

- How he wants answers: short, plain, the answer first. Long lists and explanations make him furious. A question list is one line per question with one suggestion, nothing else.
- Never put a number in a plan without a source. He caught a guessed row height; every value must come from the design system or a measurement, and say which.
- When he sends references and says "give it a home", he means its own folder with its own `_assets/`, not a section in an existing page. Products live in `docs/documentation/10-products/`.
- Inside the Chassis, follow the Chassis and normal Mac app conventions: the app's face, shared windows, shared parts. The terminal look (mono, boxes, key bar) is for a terminal product. Today's mono database build is to be kept in `_local/retired/` as the start of a terminal version, not thrown away.
- Postico is a reference to learn from, not a model to copy.
- ⌘K is the Chassis search on every screen. `[` and `]` are the Chassis rails only. The database's query search is `Q`; the Board's game finder is `G`.
- Result colours: win green, draw yellow, loss orange. Red is for errors.
- Pictures in dark only. Pictures he is pointed to go in `_local/screenshots/`; the next free number is 916, in `002-chess-board-rail-run/` or a new folder for the second pass.
- Do not skip something because he has not answered a question about it. Decide by best practice and do it, or it is the failure.
- The build agents of the first run added things nobody asked for (a Records card, dropped Games columns, ⌘K taken by the database). Brief any agent with his verbatim points and forbid additions.
