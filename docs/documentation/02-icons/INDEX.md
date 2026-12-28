---
title: Icons
type: reference
status: active
created: 2026-07-08
updated: 2026-12-27
description: The icon loader and the shipped sets
aliases:
  - icons
  - iconography
sources:
  - packages/icons/src/IconLoader.jsx
  - packages/icons/src/index.js
tags:
  - domain/iconography
  - domain/packages
related:
  - "[[../00-overview/INDEX|overview]]"
  - "[[01-inventory|icon inventory]]"
  - "[[06-survey|icon survey]]"
  - "[[../03-components/01-inventory|components]]"
  - "[[../09-apps/07-showcase/01-showcase|Showcase app]]"
---

# Icons: the loader, the set, and bring-your-own

`@kolkrabbi/kol-icons` ships one component (`IconLoader`; `Icon` is its deprecated alias since 2026-11-08) plus the inventories and the loader around it. It is its **own architectural tier** (`theme ← icons ← component ← framework`, ARCHITECTURE §3), not part of the component library. Two things live here: the **loader** (how a name resolves and streams) and the **sets**, `kol-icon-set-interface`, the general set for app chrome, `kol-icon-set-editor` (2026-11-22), the design-tool and type icons for the editor and folio, `kol-icon-set-signal` (≥0.25.0), the signal-flow vocabulary for instrument surfaces, and `kol-icon-set-external` (2026-10-31), flags and brands drawn by others, colour, never recoloured. `<IconLoader>` resolves interface → editor → signal → external → consumer; the name map is flat across both, so one name is one glyph. Browse live: the new showcase's [[../09-apps/07-showcase/01-showcase|Icons page]] at `/icons` (`pnpm showcase`), every icon of the four sets with a search; the old showcase (`pnpm showcase:all`) keeps its `/icons` gallery, grouped.

## The chapter

| Page | What it holds |
|---|---|
| [[01-inventory\|Icon inventory]] | Every name in the four sets, by group |
| [[02-loader\|Icon loader]] | The `<IconLoader>` component and the packaged set |
| [[03-custom\|Custom icons]] | `registerIcons`, the retired legacy trees, the promotion loop |
| [[04-authoring\|Authoring an icon]] | The keyline guide |
| [[06-survey\|Icon survey]] | Every repeating shape, the bases the workshop builds, the duplicates decided |

**Five pages beside the index** (2026-08-01; the survey 2026-11-21; app icons, 2026-10-09, left with the identity marks for kol-branding 2026-12-05): the chapter minimum is three.

## Icons page

The showcase's `/icons` lists every icon. The left rail holds the groups with their counts, the brands last; All leaves out the brands and the flags, which are drawn in colours of their own. The Keylines switch draws the [[04-authoring|keyline guide]] behind every tile. A pressed icon stands in the right rail, ready to copy.

## Glyph cut

`KOL_ICON_SET_INTERFACE` is the folder index (`{ group: names[] }`); **`KOL_ICON_SET_INTERFACE_META`** (kol-icons ≥0.24.0, IconSetCut) is per glyph, `{ name: { group, cut } }`, `cut` being how it is drawn, `stroke` | `solid` | `color` (an external glyph that keeps its own fills), derived from the markup at build (`pnpm extract:icons` → `src/cuts.json`; the `icon-cuts` gate fails when stale). A gallery filters by type from the package; nobody globs the SVG folder to learn what the set already knows.
