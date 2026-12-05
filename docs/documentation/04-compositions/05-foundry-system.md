---
title: Foundry system
type: reference
status: canonical
created: 2026-07-31
updated: 2026-12-04
verified: 2026-07-09
description: The type-specimen apparatus in kol-foundry
aliases:
  - foundry
  - kol-foundry
  - type specimen
sources:
  - packages/foundry/src/index.js
  - packages/foundry/src/specimenAliases.js
  - packages/foundry/src/useFontMetrics.js
  - packages/foundry/README.md
  - showcase/src/sets/foundry-specimen.jsx
tags:
  - domain/compositions
  - domain/typography
related:
  - "[[../00-overview/01-package-topology|package topology]]"
  - "[[06-store-system|store system]]"
---

# Foundry components — `@kolkrabbi/kol-foundry`

The type-specimen apparatus — the component set a type foundry's site is built from. **Every component renders, inspects, or manipulates a live font**; the commercial chrome (pairings, licensing, CTAs, descriptor cards) was cut on 2026-07-09 (see below). A distinct content domain (typefaces, glyph metrics, variable-font axes — **not** Sanity CMS) with its own consumer (kolkrabbi.io/foundry) and versioning cadence. Graduated from the `component/foundry` subpath.

```js
import { TypefaceHero, VariableFontSection } from '@kolkrabbi/kol-foundry'
```

## Component index

| Component | What it is | Key inputs |
|-----------|-----------|-----------|
| `TypefaceHero` | specimen hero — typeface name, style list, live sample | typeface meta, sample text |
| `VariableFontSection` | live weight/axis playground (drives `useAxisAnimation`) | axis defs, `SpecimenSampleText` |
| `GlyphMetricsGrid` | parsed-metric glyph inspector — fetches the font, best-effort parses via **optional** `opentype.js` (degrades gracefully if absent) | font src, glyph set |
| `FoundryCharacterSets` | character-set browser (by category) | `glyphSets`, `glyphCategories` |
| `TypefaceStyleSection` | per-style specimen block | style meta |
| `FontPreviewSection` | size-ladder / free-preview control (size + text) | preview text |
| `GlyphMetricsSection` | section wrapper — header (style/axis dropdowns) over `GlyphMetricsGrid` | font URLs, axis defs |
| `SpecimenSectionHeader` | **alias** of kol-styleguide's `SpecimenHeader` since 2026-11-14 (the sections above import `SpecimenHeader`) | title |

### Type-specimen kit + live-font effects (moved from `kol-component` 2026-07-09)

Four components moved in from `@kolkrabbi/kol-component` — each passes the membership test (renders, inspects, or manipulates a live font). `kol-component` never imports back (topology §3: no reverse dependency). **2026-11-14 (type-ramp plan 7.5):** the specimen kit moved on to `@kolkrabbi/kol-styleguide` under the Specimen names, with the Figma Specimen family; kol-foundry now depends on kol-styleguide and keeps the old names as aliases on the retirement ledger (`src/specimenAliases.js`): `TypeSample` = `SpecimenSample`, `TypeSpecCard` = `SpecimenSpec`, `TypeSpecimenLive` = `SpecimenLive`, `SpecimenSectionHeader` = `SpecimenHeader`; `readMeta` is re-exported. See [[10-styleguide-system|styleguide system]].

| Component | What it is |
|-----------|-----------|
| `TypeSample` | alias of kol-styleguide's `SpecimenSample` (2026-11-14) |
| `TypeSpecCard` | alias of kol-styleguide's `SpecimenSpec` (2026-11-14), itself an alias of `SpecimenSample meta` since 2026-12-04 |
| `TextPressure` | a line of variable-font text whose glyphs deform toward the pointer — manipulates `wght`/`wdth`/`ital` per glyph, each frame; `variant="intro"` tracks the whole window and is bent from mount (`WebsiteIntroLoader`) |
| `IntroLoader` | full-height branded loading curtain — times in a live TextPressure variable-font wordmark (**peer:** `framer-motion`) |

`kol-component`'s `LoaderOverlay` now takes a `loader` SLOT instead of hardcoding IntroLoader — consumers inject `<IntroLoader/>` from this package.

### Catalog + composition (added 2026-07-09)

The typeface-catalog family and the assembled specimen page. Each ships a bundled default fixture and takes overrides via props.

| Component | What it is |
|-----------|-----------|
| `TypefaceSpecimenPage` | full data-driven specimen composition (severed route — no router/SEO/data-fetch): hero → styles → preview → variable axes → glyph metrics. Hero is an injectable `HeroComponent` slot; navigation via `linkComponent` prop |
| `TypefaceLibraryGrid` / `TypefaceLibraryGridWithVariables` | filtered typeface-catalog grids (wrap `ContentFilters`); the second adds a "By Typeface" weight-variant mode |
| `TypefaceLibraryItem` / `TypefaceVariablePreview` | catalog card/list item (renders the live font) + interactive per-weight preview (size / leading / spacing) |

> **Cut on 2026-07-09** — failed the membership test (they describe or market type, never act on the font): `FoundryOtherTypefaces` (redundant vs the grid); `FoundryTypefacePairing` / `PairingsList` / `PairingCard` (editorial pairing cards); `FoundryOpentypeFeatures` / `FoundryTypefaceDetails` / `FeatureGrid` / `FeatureCard` (descriptor cards); `FoundryCTA` / `FoundryFeatureSection` / `FoundryLicenseQuestions` / `InDevelopmentSection` (marketing chrome); and the vendored `ButtonGroup`. See `packages/foundry/COMPONENTS.md`. **Reversed 2026-08-27** (FoundrySpecimenSections, user ruling on the Málrómur slug page): `FoundryOpentypeFeatures` · `FoundryTypefaceDetails` · `FoundryTypefacePairing` (+ `PairingCard`) are in the package — the specimen header over text-only `SectionCardItem` tiles / `PairingCard`s, the last of the site's fork.

### Live-measurement engine (added 2026-07-10)

The bucket-B engine upgrades — the specimen tools gain a self-measuring row and a parse-only metrics core beneath `GlyphMetricsGrid`.

| Export | What it is |
|--------|-----------|
| `TypeSpecimenLive` | **alias** of kol-styleguide's `SpecimenLive` since 2026-11-14 (same props), itself an alias of `SpecimenRamp rows` since 2026-12-04 (the specs drawn as one ramp row of type classes). Self-measuring type specimen — one row per type class, each reading its OWN `getComputedStyle` to print the resolved typeface / weight / size / leading / tracking beside a live sample, so the labels can never drift from the CSS. The live cousin of the static `TypeSpecCard` (a hand-typed data sheet): nothing to type, nothing to keep in sync. (`readMeta` also exported for reuse.) |
| `useFontMetrics` | opentype.js glyph-metric parse + text→outline — per-glyph advance / bounding-box readouts and true glyph OUTLINE path data (`<path d>`) for any string at any size/tracking, wrapped to a box. The reusable parse-only layer beneath `GlyphMetricsGrid`. **Optional peer** (`opentype.js`): absent it, resolves to `status: 'unavailable'` and every helper returns an empty/zero result instead of throwing. |

> **Parametric type (ParaType) — spec'd, deferred.** A parametric font *synthesizer* — generates letterforms from ~30 numeric parameters, no font file — is specced but intentionally NOT built unattended (an 864-line composition + 6 effect modules + 2 engines + ~8 external libs; too large to rush-port). Recreate-from brief: [`ParaType lobby spec`](../../../lobby/ParaType.md).

### Data exports

| Export | What |
|--------|------|
| `glyphSets` | glyph inventory by set |
| `glyphCategories` | category groupings |
| `SPECIMEN_SAMPLE_TEXT` | default specimen copy |
| `typefaceConfig` · `getTypefaceConfig` · `getAllTypefaceIds` · `getAllTypefaces` | bundled default typeface fixture + accessors (consumers can inject their own via props) |

## Consumer notes

- **Data is injected** — typeface metrics / font files are consumer-supplied flat props (or the bundled `typefaceConfig` fixture).
- **Shared primitives stay in `kol-component`** — `Button`, `Divider`, `Dropdown`, `Pill`, `Slider`, `Tag`, `ContentFilters`, `useAxisAnimation`, `usePrefersReducedMotion` (+ `IconLoader` from `kol-icons`). This package depends on them.
- **No router / app-shell dependency** — the pieces that navigate (`TypefaceLibraryGridWithVariables`, `TypefaceSpecimenPage`) take `onNavigate(href, event)` — every item is a real `<a href>`, the callback is the SPA seam (`linkComponent` retired 2026-08-27, FoundryComponentsReconcile; the library grid is on the content set: `ContentFilters` → `ContentCollection` → `ContentCard` / `ContentRow typeface`, with `TypefaceAlphabet` in the row's footer)
- **`opentype.js` is an optional peer** — install it for parsed glyph metrics; without it, `GlyphMetricsGrid` falls back. **`framer-motion` is a peer** — `IntroLoader`'s curtain motion (2026-07-09).
- **CSS lives in `kol-theme`** — `kol-components-foundry.css` (recreated 2026-07-09 for the moved kit: type-sample/spec rules + the TextPressure stroke ghost); everything else styles with `@kolkrabbi/kol-theme` utility classes. Vite + Tailwind v4 consumer (`@source "…/node_modules/@kolkrabbi/kol-foundry/src"` — Tailwind skips `node_modules`, or the utilities never generate).
- Live specimen: `showcase/src/sets/foundry-specimen.jsx`.
