---
title: Authoring an icon
type: reference
status: active
created: 2026-08-01
updated: 2026-11-28
description: The drawing rules, the keyline guide, and Graphic
tags:
  - domain/iconography
  - domain/content
related:
  - "[[INDEX|icons]]"
---

# Authoring an icon

The rules an icon is drawn to, the grid, and the separate loader for full-color artwork.

## Drawing rules

The rules for the iconset file (`iconset--kol-ds-ui`), set 2026-11-28; code takes the page's export as it is (`scripts/import-figma-icons.mjs`).

| Rule | What it means |
|---|---|
| A base is the whole shared shape | The complete shape a family shares (the page outline, the square, the circle), never the smallest common piece. A row holds only icons drawn on its base. |
| One component and its shapes | An icon is one component: its own shapes, or one base instance plus its marks. Multi-nested components are simplified to that. |
| Corners | Plain 2 px radius on straight points. No traced curves at a corner, no variables. |
| Stroke | 1.5 with round caps and joins (1.25 only for a mark drawn at 12). |
| Whole pixels | Every base and part sits on whole-pixel sizes and positions; a whole size beats an off-pixel original (16 by 20, not 14.7 by 18). |
| Outline only | The line drawing is the icon; a `-solid` cut exists only where the page draws one. |
| A second meaning is a tag | A second name for the same drawing is an alias in `aliases.json` or a tag in `tags.json`, never a second icon. |

## Tags

Every meaning a drawing stands for is a tag on its one icon in `packages/icons/src/tags.json`: the slash is `line`, tagged slash, divide, ascii slash; undo is a tag on `corner-down-left`. An old or second name becomes an alias and hands its tags to the icon. Every icon carries at least three tags (gate `icon-tags` checks that none is untagged).

## Keyline guide

The gallery's GRID toggle overlays the icon **keyline** (Material-style paint-by-numbers): dashed diagonals + three keyline rounded-rects + center circle on the 24×24 grid — yellow on dark, magenta on light. Shared component: `showcase/src/lib/icon-controls.jsx` (`KeylineBg` + the `SegGroup` BG · SIZE · GRID toggles) — consumed by the `/icons` v1 gallery.

## Graphics

`<Graphic category name>` (in **kol-component**, not the loader) is the illustration loader — same async-chunk model (`graphicData.js`, off the entry path), keys-only `GRAPHICS` inventory, missing assets render a labeled `AssetPlaceholder`.
