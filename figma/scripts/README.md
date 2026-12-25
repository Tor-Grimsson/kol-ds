# Figma library scripts

The KOL Figma library (`kol-ds-ui--library`, pkH8n7uJB7rIZltD92GtFk) mirrors the showcase (plan `.kol/llm-context/plan-2026-11-03-figma-mirrors-showcase.md`). Its pages, tiers and cards come from the showcase's own data. Nothing is laid out by hand.

| Step | Command / file | What it does |
|---|---|---|
| 1 | `pnpm figma:manifest` | Writes `showcase/src/usage/figma-manifest.json`: every component the showcase lists, with tier, package, description, props, used-by, nested text styles and sets. |
| 2 | `figma/scripts/kol-card.js` | Card builder (paste into a `use_figma` call). Define `CARDS` and `TARGET` first: the target is the tier section's card row. It draws one card per master, with a labelled grid, props, used-by and the master itself under "Component". |
| 3 | `figma/scripts/kol-sheet.js` | Foundations sheet builder. Define `SHEETS` first. Section titles follow `showcase/src/nav/page-sections.json`, and every swatch is bound to its variable or style. |

## The masters snapshot

`figma/masters.json` lists every master and icon in the library. Retake it after a master is added, renamed or trashed.

1. Paste `kol-masters-snapshot.js` into a `use_figma` call with `PART = 0`. It only reads, all pages in one go. The first line of the result says how many parts there are.
2. Run it again for each further part, with nothing edited in between.
3. Run `node figma/scripts/kol-masters-join.mjs <session transcript .jsonl>`, or give it one text file per part. It stops if a part is missing.

## Re-sync after a new component

1. Run `pnpm figma:manifest`.
2. Draw the new master on the Components page.
3. Run `kol-card.js` with its manifest row and the row of its tier: Atoms, Molecules, Organisms, Utilities, or Modules on the Modules page.
4. Widen the row until its section is no taller than it is wide.

## The one gotcha

Scripts cannot load PP Right Grotesk.
- Every builder runs with the `type` collection set to Schibsted on the pages it touches, plus every node pinned to Right Grotesk.
- When it finishes, it restores those nodes and clears the page modes.
- An instance is created on the current page, so set the target page current first.
- Scripts also cannot delete pages: mark them `DELETE —` and remove them in the app.
