---
title: Composition gallery
type: reference
status: active
created: 2026-07-15
updated: 2026-12-28
description: How a slug page lists its components
aliases:
  - composition
  - set slug
  - composition gallery
tags:
  - domain/compositions
  - domain/media
related:
  - "[[01-blocks-and-sets|blocks & sets]]"
  - "[[../03-components/01-inventory|components]]"
---

# Slug pages & the composition gallery

The old showcase left the repo 2026-12-28 and is in `_local/retired/390-old-showcase/`, with `extract-composition.mjs`, its previews, blocks and sets. This page is the record of how its gallery worked; the showcase's own Blocks are in `apps/showcase`.

Every block and set has a dedicated page at `<basePath>/:slug` (`/sets/stack-blog`,
`/blocks/color-picker`, …), rendered by the **one** shared component
the old showcase's `lib/CollectionPage.jsx`. Change it once, every set and block
changes. The page has two halves:

1. **The live viewer** (`BlockViewer`): the composition itself, running, with
   Preview/Code + device toggles. See [[01-blocks-and-sets|blocks & sets]].
2. **The composition gallery**: **every component the composition uses,
   each rendered live in its own container, one after another.** This doc is
   about that half.

## Slugs

The slug **is the filename** (`sets-registry`/`blocks-registry` glob the folder
and `keyOf` = filename without `.jsx`). So the file must be kebab-case:
the old showcase's `sets/stack-blog.jsx` → `/sets/stack-blog`. No PascalCase files.

## The scanner

`scripts/extract-composition.mjs` derives the manifest **from source** (nothing
hand-authored, so it can't drift). For each block/set file it walks the import
graph **transitively** and sorts every reference into four buckets:

| bucket | what | example |
|---|---|---|
| `kol` | published `@kolkrabbi/*` components | `ArticleCard`, `Button`, `Table` |
| `local` | showcase-internal parts, grouped by area | `workshop/dashboards` → `DashMetricCard`, `LineChart` |
| `support` | hooks / utils (lowercase exports, local `.js`) | `useTilt`, `resolveCssVar` |
| `external` | third-party deps | `hls.js`, `gsap` |

**Transitivity is the point.** A set that imports only `ArticleCard` still
lists `Figure`, `Button`, `Avatar`, `Image`, … because the scanner resolves each
`@kolkrabbi/*` import through the package barrels (`packages/*/src/index.js`,
enumerated by the shared `scripts/lib/parse-barrel.mjs` across **every**
package: the `KOL_PKGS` list and the export map both derive from `packages/`
itself, so a new package can't fall out of the walk) to the real source file
and keeps walking. Since 2026-07-15 the manifest also surfaces at browse
level: every card and stage header on `/blocks` + `/sets` carries a
provenance badge (`N KOL · M local · external deps`) derived from it. That's
why `stack-blog`
shows **17** components, not the 4 it names directly.

Rules the scanner applies:

- Capitalised export → `kol` component; lowercase (`useX`, `resolveX`) → `support`.
- `UPPER_SNAKE` exports are data/consts, not components: skipped (`CANVAS_VIRTUAL_W`).
- New KOL packages/subpaths must be added to `KOL_PKGS` in the script.

**Output:** the old showcase's `usage/composition.json`
(`{ blocks: { <slug>: { kol, local, support, external } }, sets: { … } }`).
The registries attach `composition[slug]` to each item.

**Run it:** `node scripts/extract-composition.mjs` (or as the 3rd step of
`pnpm extract:docs`). ⚠ It does **not** touch `usage-index.json`, but do **not**
run the separate usage miner before a release; that regenerates `usage-index.json`
from mined apps and wipes the hand-seeded new-component entries.

## Rendering

`CollectionPage`'s `Composition` maps every `kol` name (then each `local` area)
through `ComponentSpecimen`, stacked vertically:

- **Header row**: the component name + a tag (`FUNCTION` for KOL, `LOCAL PART`
  for locals) + a `View →` link to `/components/<slug>` when the component has a
  page.
- **Body**: the component rendered **live** via `PREVIEWS[name]` (the one-file
  preview, through `PreviewStage`), wrapped in an `ErrorBoundary`. If no preview exists,
  a labelled fallback card shows the description and links out.

So the gallery is a live, top-to-bottom showcase of everything the set is built
from, the same treatment for **every** set (chess & metrics included: their
dashboard cards / board parts render live as `local` containers).

## Adding sets

1. Drop the old showcase's `<sets|blocks>/<kebab-name>.jsx`: default export + `meta`.
2. Make sure **every member component has a preview** at
   the old showcase's `previews/<ComponentName>.jsx` (name matches the export exactly),
   so its gallery container renders live rather than a labelled fallback.
3. `node scripts/extract-composition.mjs` to regenerate the manifest.
4. `pnpm build` + open the slug; confirm the gallery lists every component.

The registries auto-glob: no registry edits. The gallery, the transitive list,
and the live renders all follow from those four steps.
