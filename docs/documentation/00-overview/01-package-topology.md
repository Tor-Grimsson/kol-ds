---
title: Package topology
type: reference
status: canonical
created: 2026-07-31
updated: 2026-12-28
verified: 2026-07-09
description: UI, engine and clients tiers
aliases:
  - package map
  - topology
  - which package
sources:
  - packages/component/src/index.js
  - .kol/llm-context/ARCHITECTURE.md
tags:
  - domain/architecture
  - domain/packages
related:
  - "[[../04-compositions/04-workshop-system|workshop system]]"
  - "[[../04-compositions/07-content-system|content system]]"
  - "[[../04-compositions/09-dashboards-system|dashboards system]]"
  - "[[../10-products/06-terminal/INDEX|Terminal product]]"
  - "[[../10-products/06-terminal/01-overview|Terminal overview]]"
  - "[[../10-products/07-pulse/INDEX|Pulse product]]"
  - "[[../10-products/07-pulse/01-overview|Pulse overview]]"
---

# Package topology

UI packages, an engine tier and a clients tier. Every content/domain system that was drifting, faked, or crammed into `kol-component` is now its own published package. The rule (ARCHITECTURE §3): a package earns standalone status when it's **reused across consumers** and **versions on its own cadence**; general primitives stay in `kol-component` and domain packages depend on them.

## The map

| Tier | Package | Owns |
|------|---------|------|
| **Foundation** | `@kolkrabbi/kol-theme` | all CSS: tokens, `.kol-prose`, per-component sheets (dashboards/workshop/etc.) |
| | `@kolkrabbi/kol-icons` | `Icon` loader + `kol-icon-set-interface` |
| **Core** | `@kolkrabbi/kol-component` | general atoms → organisms + hooks (see below) |
| | `@kolkrabbi/kol-framework` | site shell: `SiteLayout` (was `PageLayout`), `SideNav` (alias of kol-component's `NavRail variant="site"`, with the router wired), `ShellHeader`, `ThemeToggle`; the page kit `PageHero`, `PageSection` |
| **Domain** (standalone) | `@kolkrabbi/kol-workshop` | docs system: docs viewer, tag graph, shell; runs on the two engines below |
| | `@kolkrabbi/kol-dashboards` | analytics: cards, SVG charts |
| | `@kolkrabbi/kol-hardware` | hardware panel controls in five groups, value, switches, indicators, panel, frames, and the signal engine (`./signal`); renamed from `kol-controls` 2026-09-27 |
| | `@kolkrabbi/kol-content` | CMS: `/stack` (blog) + `/work` (portfolio) |
| | `@kolkrabbi/kol-terminal` | the terminal: a line reader core (`./core`, plain JS: parse, shell, filters, fs, history, keymap) and `TerminalRail`, the shell in a window any app hosts with its own programs and mounts (a window since 2026-12-26, a rail opens at 380 at most); kol-website's Option+L terminal is its first consumer |
| | `@kolkrabbi/kol-database` | a database viewer any app hosts: a core (`./core`, plain JS: the query edits, the grid, the tabs, the keys), views and two frames, `DatabaseScreen` and `DatabaseWindow`; the host hands it an adapter, it holds no engine; the chess app is its first consumer |
| | `@kolkrabbi/kol-pulse` | a site's live visitors and deploys as a terminal dashboard (`npx @kolkrabbi/kol-pulse`), on kol-terminal's program parts; `./program` runs on a page too |
| | `@kolkrabbi/kol-database-cli` | the database viewer in a terminal (`npx @kolkrabbi/kol-database-cli shop.db`), on kol-database's core and kol-terminal's program parts; `./program` runs on a page too |
| **Engines** (plain JS) | `@kolkrabbi/kol-markdown` | markdown parser, frontmatter read + round-trip, inventory, tag counts: proved in `apps/layouts` (`/tools/markdown`) |
| | `@kolkrabbi/kol-search` | query language, ranking with reasons, disjunctive facets: proved in `apps/layouts` (`/tools/search`) |
| | `@kolkrabbi/kol-growth` | the growing line (differential growth into any shape), its seeded rng and shape sources; kol-component's `GrowthLineStage` draws it: proved in `apps/layouts` (`/tools/growth`) |
| **Clients** | `@kolkrabbi/kol-*-client` | headless service SDKs (one per contract) |

**Static assets (ARCHITECTURE §7, 2026-07-15):** ONE `public/` at the repo root (fonts, images, favicons): every app points at it via Vite `publicDir: '../public'`; symlink only for tools that can't be configured. Never a second per-app `public/`.

## Shared core

The domain packages import these: they are **not** duplicated:

- **Form/atoms:** `Button`, `Input`, `MenuDropdown`, `ControlSlider`, `Tag`, `Pill`, `Divider`, `Avatar`, `SegmentedToggle`, `Switch`, `CopyButton` _(`PriceDisplay` moved to store)_
- **Molecules/organisms:** `Table`, `Image`, `CodeBlock`, `Figure`, `SpecList`, `TabsRow`, `ContentFilters`, `DropdownTagFilter`, `ShellSearchOverlay`, `Carousel`, `DocsToc`
- **Hooks:** `usePrefersReducedMotion`, `useAxisAnimation`, `useScrollSpy`

Filtering (`ContentFilters`/`DropdownTagFilter`), search (`ShellSearchOverlay`), and the embla wrapper (`Carousel`) are **core**, used by 7–10 consumers, and stay here on purpose.

## Domain index

Per-package READMEs carry the authoritative tables; the dedicated docs are linked above.

| Package | Components |
|---------|-----------|
| **dashboards** | `DashMetricCard`/`DashChartCard`/`DashStackedBarCard`, `LineChart`/`DonutChart`/`Sparkline`/`Heatmap`/`Histogram`/`ScatterPlot`, `DashboardGrid` |
| **content** | Stack: `ArticleCard`, `StickyNavCard`. Work: `WorkCard`, `WorkListItem`, `WorkViewToggle`, `ScrollDriftGallery` |
| **brand side** | left for kol-branding 2026-12-05, which publishes them under the same names: `kol-styleguide`, `kol-brand`, `kol-brand-template`, `kol-print`, `kol-deck`, `kol-resume` (retired 2026-12-21: the resume builder is kol-folio's `/resume`). The Specimen kit was the old showcase's unpublished copy and left with it 2026-12-28; kol-branding publishes the real one. History in the retirement ledger. |
| **foundry** | retired from this repo 2026-12-05 (last published 0.17.0): the foundry system is kol-website's, `apps/web/src/components/foundry/`. History in the retirement ledger. |
| **store** | retired 2026-12-19 (last published 0.5.2): nothing outside this repo imported it; kol-website draws its own prints pages (`_local/retired/286-kol-store/`) |

## Dependencies

- **Engines are `dependencies`, not peers** (2026-09-28): they are pure functions with no state, so a nested copy cannot split anything, the NestedDsDependencies ruling below is about the DS tier a consumer must hold ONE copy of.
- `d3` → workshop (tag graph). `embla-carousel-react` → content. `gsap` (peer) → content. `opentype.js` (optional peer) → specimen.
- `kol-dashboards` (peer) → folio. It does not depend on it.
- Every domain package depends on `kol-component` + `kol-theme` (+ `kol-icons` where it renders icons), **as `peerDependencies` with a `>=` floor, never `dependencies`** (ruled 2026-08-26, NestedDsDependencies: a 0.x caret in `dependencies` has pnpm nest a private stale copy of the tier under the package, so consumer bumps never reach the surfaces it renders). The consumer supplies ONE copy of the tier. CSS always lives in `kol-theme`; packages ship JS (+ SVG assets for chess).

## Cascade contract

Consumer import order is `tailwindcss` → `kol-theme` → `kol-framework.css` (the brand sheet left for `@kolkrabbi/kol-brand` on 2026-12-16), and the framework import **must** carry `layer(components)`:

```css
@import "@kolkrabbi/kol-framework/kol-framework.css" layer(components);
```

Unlayered rules outrank every layered rule regardless of specificity or source order, so a bare import promotes framework chrome above the theme's type layer, two consumers then render the same package version differently (2026-07-30: shell header tabs came out 16px in the showcase, 14px on kol-website, identical CSS). Corollary: **a component's type belongs in its own CSS rule, never as a `kol-mono-*` utility class on the element**, equal specificity means load order picks the winner. See [[../../../.kol/llm-context/ARCHITECTURE|ARCHITECTURE §5]].
