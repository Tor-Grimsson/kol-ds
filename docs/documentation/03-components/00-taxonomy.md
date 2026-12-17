---
title: Component taxonomy
type: reference
status: canonical
created: 2026-07-15
updated: 2026-12-13
verified: 2026-07-04
description: The tier, function and family axes
aliases:
  - taxonomy
  - categories
  - component-categories
sources:
  - packages/component/src/index.js
  - showcase/src/lib/registry.js
  - scripts/validate-taxonomy.mjs
tags:
  - domain/components
  - domain/taxonomy
related:
  - "[[../../operations/13-new-showcase/01-tools-walk|The Tools walk]]"
  - "[[families/INDEX|component families]]"
  - "[[../00-overview/05-names|names]]"
  - "[[02-placement|component placement]]"
  - "[[01-inventory|component inventory]]"
  - "[[04-diamond-tier|diamond tier]]"
  - "[[05-control-chrome|control chrome law]]"
  - "[[03-taxonomy-audit-and-plan|taxonomy audit & plan]]"
---

# Component taxonomy — the three axes

Every KOL component is classified on **three independent axes**. They answer different questions and neither replaces the other:

| Axis | Answers | Used for |
|---|---|---|
| **Tier** | *How is this built?* — does it nest other KOL components? | Code placement (`src/<folder>/`), import discipline, the validator. |
| **Function** | *What does it do for a user?* | Finding a component ("I need an input"). |
| **Family** | *What does it belong to?* | Keeping a tool's parts together ("everything the Workbox draws"). |

A component has exactly one Tier, one Function **and** one Family. `Slider` is a *molecule* (Tier) and an *input* (Function) at the same time. When you're browsing to find something, Function is what you want; when you're placing a new file or reasoning about composition, Tier is what you want.

---

## The ladder

User ruling 2026-11-03.

One ladder, one word per layer. Each layer is made of the ones below it.

```text
Components
├─ Atoms       one element            Button, Input, Tag
├─ Molecules   a small unit           Slider, MenuRow, ButtonGroup
├─ Organisms   a region               Rail, Table, ContentFilters
├─ Modules     a page frame or        AppShell, AppStudio, AppHub, SiteLayout,
│              a page arrangement     hero, footer, CTA band
└─ Utilities   no face of its own     Tooltip, AsciiCursor
Apps           a whole tool           layouts, metric
```

- **Not the classic atomic ladder.** There is no templates/pages tier; Module is the one layer above organisms.
- **Module is a layer, not an example set.** A showcase example that is only one organism in a frame is not a module: the organism is the thing.
- **A component that holds a rail** is a Module if it is the page layout, and an Organism if it is one region of a page.
- **ButtonGroup is a molecule.** It paints buttons, stacked, in a row or joined (`layout="joined"`, the segmented control, 2026-11-06), and replaces the 2026-08-09 utilities call below.
- Figma's library uses this same tree (`.kol/llm-context/plan-2026-11-03-figma-mirrors-showcase.md`).

---

## Tier

Which `packages/component/src/<folder>/` (or package) a component lives in. Decided by **judgment on what the component IS** — its anatomy and role, never its imports (2026-08-09 ruling, repealing the mechanical nesting test).

| Tier | Definition | Home |
|---|---|---|
| **Atom** | An **irreducible interface element** — one control, indicator, or content primitive. Its visible parts cannot be named as other KOL components. | `packages/component/src/atoms/` |
| **Molecule** | A **small assembly** — two or more nameable parts working as one unit: label + control, input + buttons, trigger + panel, a card, a row. | `packages/component/src/molecules/` |
| **Organism** | A **self-contained interface region** — a full bar, table, gallery, band, overlay surface, or manager. | `packages/component/src/organisms/` |
| **Utility** | **Purpose without a face** — a layout wrapper, a mechanism other components wear, a guard, a fallback state. Real exports with real consumers, but not interface elements. | `packages/component/src/utilities/` |
| ~~Framework~~ | *Retired as a tier 2026-09-30:* kol-framework's components sit on the ladder like every package's (SideNav, PortalFooter, heroes → organisms; ThemeToggle → atom). | `packages/framework/src/` |
| **Loader** | Name→asset resolvers (`IconLoader`, `Graphic`). **Not visual UI** — never listed as components; documented on `/docs/loaders`, galleries live on the Icons pages. | `kol-icons`, `graphics/` |
| **Hook** | Reusable behavior, no markup of its own (`usePrefersReducedMotion`, `useScrollSpy`). | `packages/component/src/hooks/` |

### Every package on one ladder (2026-09-30)

**Reverses 2026-07-30's ownership tiers.** From 07-30 the flat packages (workshop, dashboards, chess, foundry, styleguide, content, store, framework) were grouped by package, not by tier — so the Components page mixed two axes, and five packages that arrived later (shell, hardware, deck, notes) fell into no group at all: 47 components missing from the rail. The names audit (`docs/operations/03-showcase/05-audit-names-and-homes.md`) put every component on the atomic ladder; ownership is kept as the **Package** ordering and as each package's **set** page. kol-component tiers by folder; every other package by `TIERS` in `showcase/src/nav/classification.js`, which `validate:roster` requires again.

Placement moves the same day: `CloseButton` → atoms (a Button wearing an IconFrame — `validate:taxonomy` check 4 now counts an atom rendering another atom as painting) · `ContextMenu` → molecules · `PathNodeOverlay` · `CropOverlay` · `SelectionOverlay` · `CurveOverlay` → utilities (they paint only onto a target — Test 2) · `ColorLoader` renamed `IntroLoader` (organism; the old name is an alias on the retirement ledger). `Tooltip` and `PopoverPanel` stay in utilities: they are only ever worn, and atoms import Tooltip.

### Seven atoms become molecules (2026-10-01, user rulings)

The component audit scanned sixty atoms for what they render. Moved to molecules: `ChessBoard` (a board is pieces arranged; the piece is the atom) · `ColorSwatch` (a chip, its transparency mark and its tooltip) · `ActionButton` (a button, a tooltip and a confirm state) · `RailSection` (a toggle, a link, a count and a body) · `ClearspaceDiagram` (three drawings composed into one figure).

### CloseButton and the two overlays become molecules (2026-11-07)

`CloseButton` composes a `Button` and an `IconFrame`, so it is a molecule, the same call as `CopyButton` (an `ActionButton`). The import law then moved two more: `FullscreenOverlay` composes a `CloseButton` and `LoaderOverlay` wraps `FullscreenOverlay`, and a utility may not import a molecule, so both left utilities for molecules. The barrel names are unchanged and the old deep paths (`atoms/CloseButton`, `utilities/FullscreenOverlay`, `utilities/LoaderOverlay`) stay as `exports` aliases on the retirement ledger. `SwatchTile` joins the same day: a ColorSwatch with its name and value, a molecule. Its caption is `SwatchCaption` (0.351.0), a molecule of its own, as `ContentText` is for the card family.

**Control + label + value is a molecule; the bare control is the atom.** `RotaryDial`, `Knob` and `Fader` each draw a label and a readout beside the control, so they are molecules as shipped — the same shape as `Slider`, which always was one. This supersedes Test 3's `RotaryDial` example below: elaborate behavior still never promotes, a label and a readout do. A bare dial or track without them is not yet split out as its own atom.

### KOL Tier IS real atomic — the import test is repealed (2026-08-09)

From 2026-07-04 to 2026-08-09 the tiers were derived from a **mechanical import test** ("does this file import another KOL component?"). That test filed by build accident, not by anatomy: a hand-rolled filter dropdown sat in Atoms because it imported nothing, while a one-line `Image` wrapper sat in Molecules because it imported a fallback. **User ruling, 2026-08-09: the categories were wrong.** The tiers now follow atomic design as it is actually meant:

- **The judgment test: could you rebuild it from other KOL components?** If its parts are nameable as KOL components — whether imported or hand-rolled — it is a molecule (or an organism, if it is a whole region). If not, it is an atom, however complex its internals.
- `DropdownTagFilter` hand-rolls a trigger, panel, and tag list — those parts ARE a Button, a Popover, and Tags, so it is a **molecule** regardless of importing none of them.
- `RotaryDial` and `CurveOverlay` decompose into nothing nameable — **atoms**, however hard they were to build.

Deliberate boundary calls, so they aren't relitigated:

1. **Single-value selection controls are atoms** — `ViewToggle`, `ToggleBracket`. Their cells are options of ONE control (role=radiogroup), not Buttons. The segmented control left this rule 2026-11-06: it is `ButtonGroup layout="joined"` (a molecule — a group of buttons; `SegmentedToggle` is its alias).
2. **A real input beside real buttons is a molecule** — `Stepper`, `QuantityInput`, `SearchInput`: an Input visibly composed with adjuncts.
3. **One element with elaborate behavior is still an atom** — `RotaryDial`: a single control, however much it does. *(CurveOverlay left for utilities 2026-09-30 — it paints only over a target.)* *(Reworded 2026-08-09 night — the original examples all left atoms the same day: `TiltCard` and `AsciiCursor` to utilities on the paints-and-stands law — fixed-position whole-viewport chrome fails "stands alone", the ExitPreview precedent — and `InteractiveImage` retired to `_tmp/` on zero consumers. The call itself stands: elaborateness never promotes.)*
4. **`IconLoader`/`Graphic` never affect tier** — loader infrastructure, invisible to the judgment.
5. **Imports still go downward only** — atoms never import molecules/organisms; molecules never import organisms; sideways is legal at every step. This is the part that stays lint-enforced (`scripts/validate-taxonomy.mjs`); placement itself is authored, and the authored map lives in [[02-placement|component placement]].

### An atom PAINTS, and it stands alone (2026-08-09 ruling)

Atomic design is a design principle, not an invisible-helper principle — the user's words, and the second half of the same day's re-rule. Two tests, both mechanical, gate the visual tiers:

1. **The visual test — strip every child and every prop: does it paint?** If nothing renders, it is layout, behavior, or CSS — not an interface element. (`validate:taxonomy` enforces a source-text heuristic of this on `atoms/`.)
2. **The placement test — can it stand alone on a canvas and mean something?** A mark only ever applied *onto* another element, a mechanism other components *wear*, or a state another component *falls back to* is that component's member or servant — not its peer.

What fails either test but still earns its exports lives in **`utilities/`** — one folder, one sidebar group, deliberately not eight scattered homes (user ruling: *"group this together"*). Utilities sit outside the import ladder: any tier may import `utilities/`; `utilities/` may import atoms/hooks/graphics but never molecules or organisms — a mechanism stays primitive.

The 2026-08-09 re-file (13 members): from atoms — `AssetGrid` (paintless grid wrapper), `Popover` (positioning mechanism), `OverlayGlassPanel` (surface treatment), `TiltCard` (behavior wrapper), `AssetPlaceholder` (Image/Graphic's fallback state), `TransparentX` (decoration drawn onto a slot), `ExitPreview` (fixed-position chrome), `ProsePreview` (type specimen); from molecules — `ButtonGroup` (pure layout), `FullscreenOverlay` (the scrim+overlay mechanism five components wear), `LoaderOverlay` (slot pass-through), `ErrorBoundary` (guard); from organisms — `EditorShell` (slot frame). Kept after challenge: `MenuPopover` (renders a MenuItem — visual, on its own deprecation track) and the `Section`/`LabeledControl` pair (group header vs field label — different roles, near-identical JSX).

### How the Tier axis shows in the sidebar

**Ownership tiers (2026-07-30 ruling):** the atomic tiers (Atoms/Molecules/Organisms) belong to `kol-component` ONLY. Every flat package's components classify by OWNERSHIP — Workshop, Dashboards, Chess, Foundry, Styleguide, Content, Store are their own sidebar groups (a shell piece is not an "atom", a dashboard card is not a "molecule"). The hand-mapped `TIERS` table is retired for grouping. **Hooks are not components** — scripts with nothing to view; they carry no nav rows and no pages, and belong in documentation referenced from their owning component.

The "Atomic" sidebar grouping is the full Tier set, in this order:

`atoms · molecules · organisms · utilities · framework·chrome · framework·structure · framework·behavior · hooks · misc`

- **Framework is split three ways** for browsing — `chrome` (shell pieces: SiteLayout, SideNav, PortalFooter, ShellHeader, ThemeToggle, Layout), `structure` (the page kit: PageHero, PageSection), `behavior` (render-null utilities: ScrollToTop). *(Open question, tracked in the audit: do the heroes belong in atomic `organisms` instead of the framework tier?)*
- **Loaders are not a sidebar group.** `IconLoader`/`Graphic` are documented on `/docs/loaders`; their galleries stay on `/icons`.
- **`misc`** is a fallback bucket. It should stay empty — anything landing there is an unclassified component and a bug to fix, not a home.

---

## Function

A **closed, Material-style set**. Every current and future component maps to exactly one. This is the axis you browse by.

| Function | For |
|---|---|
| **Action** | Triggers an operation — Button, ThemeToggle, ShapeDropdown. |
| **Input** | Captures a value — Input, Slider, Stepper, Toggle*, Dropdown, RotaryDial. |
| **Display** | Presents read-only content — Badge, Tag, Avatar, Table, ColorSwatch. |
| **Feedback** | Communicates state — EmptyState, ErrorBoundary. |
| **Navigation** | Moves between views — SideNav, TabsRow. |
| **Wayfinding** | How a user moves through or re-slices a site — navigation, filtering, search, site chrome: ContentFilters, DropdownTagFilter, CommandOverlay, Rail, DocsToc, AsciiCursor. |
| **Overlay** | Floats over content — Menu, Tooltip, Modal, FullscreenOverlay. |
| **Media** | Images/video/galleries — Image, Carousel, HlsVideo, MediaViewer, MediaTileGallery. |
| **Structure** | Lays out regions — heroes, FeatureSplit, AssetGrid, EditorShell. |
| **Utility** | Non-visual helpers — hooks, cssVar resolvers. |

Closed means **new components slot into an existing Function** — you don't invent a new one. If nothing fits, that's a signal to reconsider the component, not to grow the set.

*Amended 2026-07-09:* **Wayfinding** joined the set — the deliberate-amendment path, not an exception to closedness. Members: ContentFilters, DropdownTagFilter, CommandOverlay, Rail, DocsToc, and AsciiCursor (site-chrome delight), plus the cross-package members WorkViewToggle (kol-content) and ShellHeader + PortalFooter (kol-framework) — the registry's `FUNCTION_MAP` carries all of them, cross-package included.

---

## Family

A **closed set**, added 2026-12-13 (plan-2026-12-13-component-families), because parts lost their context without it: a planner card read as a dashboard card, a timeline part as an orphan. One family per component, in `FAMILY_BY_NAME` (`showcase/src/nav/classification.js`); the roster gate fails on a component with none or a family not in this table.

| Family | Belongs | Alias | Page |
|---|---|---|---|
| **Core** | The basics every family uses: buttons, fields, menus, rails, windows, layout. A part two families share is Core. | | [[families/01-core\|Core page]] |
| **Editor** | kol-fxr's canvas editor: tools, layers, inspector, overlays, export. | fxr | [[families/02-editor\|Editor page]] |
| **Type lab** | Font tools: glyph and kerning views, specimens drawn in a tool, the type tester. | fontlab | [[families/03-type-lab\|Type lab page]] |
| **Media** | Pictures and video: viewers, galleries, the media window and library. | | [[families/04-media\|Media page]] |
| **Timeline** | Time-based parts: curves, keyframes, scrubbers, function plots, selection measures. | | [[families/05-timeline\|Timeline page]] |
| **Dashboard** | Metrics only: charts, live cards, legends (kol-dashboards). | metrics | [[families/06-dashboard\|Dashboard page]] |
| **Workbox** | Tasks, planning and the overview of them: kanban, task and project cards, calendars. | planner | [[families/07-workbox\|Workbox page]] |
| **Reader** | Folio's reading and writing parts (kol-folio). | folio | [[families/08-reader\|Reader page]] |
| **Website** | A public site: navbar, footers, Section parts, content cards. | site | [[families/09-website\|Website page]] |
| **Docs** | Documentation: the docs shell, search, the workshop's exhibit parts. | workshop | [[families/10-docs\|Docs page]] |
| **Chess** | The chess apparatus (kol-chess). | | [[families/11-chess\|Chess page]] |
| **Store** | Commerce: prints, prices, buy buttons (kol-store). | prints | [[families/12-store\|Store page]] |
| **Hardware** | Hardware panels and instruments (kol-hardware). | mirror | [[families/13-hardware\|Hardware page]] |
| **Showcase** | Parts only the showcase draws: its Specimen set and its own pages. | | [[families/14-showcase\|Showcase page]] |

An alias finds the family in search and in tags (`family/workbox` is the tag; `planner` maps to it). Placement order, first match wins: his rulings on [[../00-overview/07-unused-components|the unused components page]], the package, the name when a subject word leads it (Media, Doc, Glyph, Curve, Calendar, Chess), the origin in `component-origins.json`, `SHOWN_IN`'s parent, then who renders it, the apps and the KOL parts (the usage index's `via`, since plan-2026-12-13-system-tracker 4.1): a basic part of kol-component with a user is Core by decision (rule 9), two families make it Core (6), one makes it that family's (7). A part nothing renders is Core under rule 8 until the unused audit rules on it. Each entry carries the rule that placed it.

---

## Sidebar

The component sidebar carries a persisted **`Atomic ⇄ Function`** toggle *(rolling out in Phase 2 — see [[03-taxonomy-audit-and-plan|the audit & plan]])*:

- **Atomic** (default — user ruling 2026-07-30) — groups by Tier, the composition/build view.
- **Function** — groups by what components do; the opt-in browse axis.

Whichever grouping is active, **each component page shows both**: its Tier as a badge and its Function as a chip. Neither axis is hidden; the toggle only changes the top-level nav spine.

---

## Page rule

A component's compositional **sub-parts and infrastructure sub-exports are members of one component, not peers.** They render inside the parent's page (one sidebar row), never as standalone entries:

- `Menu` → `Menu.Item`, `Menu.Divider`, `Menu.Nest` (the parts you compose inside a menu).
- `Popover` → `usePopover`, `PopoverPanel`, `Tooltip`.
- `Modal` → `ModalProvider`, `useModal`.
- `SpectrumControls` → `HueStrip`, `SBSquare`, `WheelTriangle`; `SwatchControls` → `SwatchStack`, `EyedropPick`.
- `Accordion` → `AccordionPanel`.

The rule: **if you'd only ever use it inside its parent, it's a member.** Grouping lives in a hand-authored overlay (`showcase/src/lib/component-groups.js`), never in the mined `usage-index.json`. *(Presentation is converging on this — see [[03-taxonomy-audit-and-plan|the audit & plan]].)*

**Roster completeness (2026-07-15) — mechanical, CI-gated.** Every component in every package is on the roster with a Tier + Function — no omissions, enforced:

- **The roster derives from the package barrels** (`showcase/src/lib/roster.js` parses every `packages/*/src/index.js` at build time via `scripts/lib/parse-barrel.mjs`) — there is no generated roster file to go stale. `usage-index.json` is enrichment only (counts + real call-site examples).
- **Tier**: kol-component from its folders; kol-framework = `framework`; flat packages from the authored `TIERS` map in `showcase/src/lib/classification.js`.
- **Function**: `FUNCTIONS_BY_NAME` in the same file — no silent `display` default anywhere.
- **The gate**: `pnpm validate:roster` (wired into `build` + the release workflow) fails when any barrel export lacks a classification or a written exemption (`EXEMPT` / `DOCS_ONLY` / `DEPRECATED` / member overlay), when a classification key matches no live export, or when two packages export one name without a re-export ruling. Adding a component to any barrel either appears in the docs or breaks the build.
- **Prose from source (2026-07-15)**: the description on a component's page is its file's own JSDoc first sentence (`Name — sentence.` convention; `pnpm extract:descriptions`, regenerated every build). The `DESCRIPTIONS` map in `registry.js` is a fallback for components without a JSDoc header — fix the JSDoc, don't author the map.

---

## Categories considered

Thought about, not adopted (2026-10-01). Kept here so the question is not started from zero.

**Things that paint or move but are not controls.** A background video (`HlsVideo` — no UI at all), a
cursor (`AsciiCursor`), an ASCII animation. Ruled: **they stay in utilities**; no new category.
`HlsVideo` is filed under atoms today and its name says how it streams, not what it is for — both
still to change.

**What exists, and what is not here.**

| Kind | In the design system | Elsewhere |
|---|---|---|
| ASCII cursor | `AsciiCursor` (utilities) | the website carries its own copy |
| ASCII animation | — | website: `AsciiClouds` |
| Cursor trail / overlay | — | website: `CursorTrail`, `CursorOverlay`, `CursorContext` |
| Editor cursors | the browser's own (`move`, `grab`, `grabbing`, the resize pairs), listed in [[../01-foundations/14-cursor-lookup\|Cursor lookup]] | — |

**Collections of parts.** The rack, the mixer, the blog, the foundry — "the parts that make up a
thing". Not a tier; closer to what a Set was first meant to be. Open.

## See also

- **Placing a new component file** → [[02-placement|component placement]] (the mechanical decision runbook + enforcement).
- **The current roster** → [[01-inventory|component inventory]].
- **Why this doc exists / what's changing** → [[03-taxonomy-audit-and-plan|taxonomy audit & plan]].
