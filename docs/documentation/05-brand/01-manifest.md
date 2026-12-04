---
title: Brand manifest
type: reference
status: active
created: 2026-08-01
updated: 2026-12-03
description: The schema every brand instance conforms to
tags:
  - domain/brand
  - brand/assets
related:
  - "[[INDEX|brand kit]]"
---

# Brand manifest

The contract a brand is expressed in — the schema, and what generates from it.

`@kolkrabbi/kol-brand-template` defines `BrandManifest` (JSDoc-typed): `meta` (declared identity) · `identity` (role→ramp bindings — which stop is primary/secondary + the ink pairs) · `colors.anchors` · `ramps` (literal hex per stop) · `type` (families + cuts + scale) · `logos` (package-relative SVGs) · `clearspace` · `stationery` · `graphics` (names from kol-component's set by category, `{ abstract, patterns }` — kol-styleguide's Assets page draws them, 2026-10-27) · `presence` (observed footprint, scraper-fed) · `press` · `timeline`.

**Every field is optional** — fill or leave empty; renderers must degrade gracefully. `defineBrand()` is the type anchor; `validateBrand()` checks types of present fields only.

**House defaults + generator.** `withHouseDefaults()` bakes the shared KOL baseline — the fixed 10-stop grey ramp, the seven house hues + cream, the house type (Special Gothic, Inter and JetBrains Mono since kol-brand-template 0.5.0), and the default Kolkrabbi `identity` binding — so a client declares only its deltas (a hue, the identity lines, an overriding `type.families`). `emitBrandColorCss(manifest)` then projects the manifest into the de-facto **4-section `kol-brand-color.css`** skeleton — palette primitives (`--kol-color-*` / `--grey-*`) → brand roles (`--brand-*`) → accent rebind (`--kol-accent-*`) → Tailwind `@theme` contract — ending the hand-authored per-client color file.
