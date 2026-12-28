---
title: Blocks & sets
type: reference
status: active
created: 2026-07-30
updated: 2026-12-28
description: The two composition layers above components
aliases:
  - blocks
  - sets
tags:
  - domain/compositions
  - domain/editor
related:
  - "[[../03-components/01-inventory|components]]"
  - "[[02-shells|reference shells]]"
  - "[[03-slug-composition-gallery|slug pages & the composition gallery]]"
  - "[[../00-overview/05-names|names]]"
---

# Blocks & sets: composed layers above components

The old showcase left the repo 2026-12-28 and is in `_local/retired/390-old-showcase/`: the one-file blocks, the sets and their pages below are its. The showcase's Blocks are in `apps/showcase`.

> **Two axes, one chapter (2026-09-30).** Blocks and sets are not two steps of one ladder. A block is
> **Composition** (grouped by size), and a set is **Collection** (grouped by belonging, a family by
> purpose that may cross packages). This chapter holds both for history; the words are in
> [[../00-overview/05-names|names § The tree]]. A set that was only one package's family is that
> package's page now.

Two layers sit between raw components and full apps, both on the showcase:

| Layer | What | Examples | Route |
|---|---|---|---|
| **Blocks** | UI compositions: bigger than a component, smaller than a page. Copy the source, keep the wiring. | sidenavs (docs / KOL / workshop), inspector panel, settings form, filter bar | `/blocks` |
| **Sets** | Full-apparatus compositions: an app-like thing you drop in whole. | chess board (metrics dashboards later) | `/sets` |

## Blocks model

- **One file = one block** (the old showcase's `blocks/<Name>.jsx`) exporting `meta = { title, description, category, featured? }`: it renders live AND ships its own `?raw` source. Drop a file in, it appears everywhere.
- **The viewer stage** (`lib/BlockViewer.jsx`) is a **body, not a card** (2026-07-30). The frame, seam, radius, tab bar and Code tab all come from `lib/PreviewCard.jsx`: THE card for every preview surface in the showcase. BlockViewer keeps only what is genuinely different: the iframe, the device presets and the drag handle.

  Until this sweep there were two cards for one job, disagreeing on seven axes: 960 vs 1574px wide, radius 4 vs 8, `--kol-oq-08` vs `border-fg-12`, authored `Preview`/`Code` labels vs lowercase strings CSS-capitalised, `CodeBlock` vs a hand-rolled `<pre>`. **The width cap is now a prop, not a fork:** component pages pass `cap="panel"`, blocks and sets pass `cap="shell"`, both reading `--kol-content-*`. Page-level compositions are shell-wide by nature; that is the distinction, and neither side improvises a pixel.

  What the stage still owns: Preview/Code, device breakpoints (desktop flush full-width, tablet/mobile anchored **left** over a dot-grid with a **drag handle**), open-standalone, refresh, copy-source. One persistent iframe: device switches never reboot the app inside. The frame is **800px tall** (a real device height, dvh-budgeted layouts like the chess board need it), or a component preview's own `frame` height and presets **scale-to-fit, never lie**: each renders at its true device width (desktop = 1280 when the card sits under the lg breakpoint) and shrinks visually via transform, so the iframe's media queries always fire at the width the chip claims.
- **Three routes per block**: the landing stage (`/blocks`, category tabs + browse-all list/grid), a dedicated page (`/blocks/:slug`), and the bare **product view** (`/blocks/preview/:slug`, full-bleed, no chrome; also the iframe src).

## Contracts

1. **Blocks never self-frame**: no fixed height, border, or rounding on the block root (`h-full w-full`; the container owns the frame). This is what makes the same file work in the stage, the thumbnail, and full-bleed standalone.
2. **Category** from the block's meta drives the tab strip (`sidenav`, `panel`, `form`, `toolbar`, …). Naming: **sidenav**, never "sidebar".
3. **Framework `SideNav` is router-coupled**: a block can't nest a `<Router>`; sidenav blocks are presentational recreations on the real `.kol-sidenav*` / `shell-*` chrome.

## Sets

Same one-file mechanics (the old showcase's `sets/*.jsx`, `lib/sets-registry.js`), listed on `/sets` with the docs-shell treatment. A set's page (`pages/SetPage.jsx`) draws In use first, in BlockViewer on `/sets/preview/:slug` (ruled 2026-12-15), then The set as one closed fold, then Source. BlockViewer also stages every component preview that exports `frame` (see [[../../operations/03-showcase/07-component-pages|Component pages]]). A set may carry its own deps (chess uses `chess.js`): sets are showcase-local compositions, not package material.
