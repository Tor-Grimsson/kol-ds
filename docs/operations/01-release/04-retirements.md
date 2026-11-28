---
title: Retirements
type: reference
status: active
created: 2026-08-26
updated: 2026-11-28
audience: internal
description: Every shipped alias and when it drops
tags:
  - domain/release
  - audience/agency-internal
  - provider/npm
related:
  - "[[INDEX|release pipeline]]"
  - "[[02-shipped-packages|shipped packages]]"
  - "[[../../documentation/03-components/06-content-card-system|content card system]]"
---

# Retirements

Every alias the packages ship — an old name kept so a consumer's next bump does not break — with its replacement and the date it was deprecated. **This table is enforced, not remembered:** `pnpm validate:retirements` reads the barrels, and `pnpm retirements` prints who in the estate still imports each one.

## Rules

- **R1** — every alias the barrels ship has a row here, and every row names an alias the barrels still ship. No unlisted alias, no ghost row.
- **R2** — an alias is **dropped when no repo imports it**, decided by grepping the estate (`~/dev/projects/kol-*` + this repo's showcase and workbench), never by waiting for a major.
- **R3** — an alias older than **30 days** that nobody imports is drop-ready, and the gate **fails** until it is removed: drop the export, quarantine the file, BREAKING-flag the changelog, delete the row.
- **R4** — **an alias may not gain behaviour.** A changelog entry dated after the alias's `since` that names it and is not its drop fails the gate: features go on the replacement, the alias only ever drops. (2026-08-27: three tickets shipped features on `ListingCard` — frame, zoom, a hero rung — because nothing connected "on the ledger" to "being worked on". Enforced for entries from 2026-08-28.)

What counts as an alias is detected from source — a barrel line exporting one default under two names, an export whose file (or whose own JSDoc) opens with `@deprecated`, or a kol-theme CSS class whose rule sits directly under a `/* @deprecated YYYY-MM-DD → replacement */` line — so nothing already shipped is missed. A CSS alias counts as used wherever the class string appears in a code file.

## Aliases

| Alias | Package | Replacement | Since |
|---|---|---|---|
| `TypeSample` | foundry | `SpecimenSample` from `@kolkrabbi/kol-styleguide` — the same component, same props, plus `horizontal` (the Specimen kit's one code home, type-ramp plan 7.5) | 2026-11-14 |
| `TypeSpecCard` | foundry | `SpecimenSpec` from `@kolkrabbi/kol-styleguide` — the same component, same props | 2026-11-14 |
| `TypeSpecimenLive` | foundry | `SpecimenLive` from `@kolkrabbi/kol-styleguide` — the same component, same props; `readMeta` moved with it (kol-foundry re-exports it) | 2026-11-14 |
| `SpecimenSectionHeader` | foundry | `SpecimenHeader` from `@kolkrabbi/kol-styleguide` — every prop still works; now on kol-component's `SectionHeader`, the icon in the leading slot (left of the title), plus `controls` | 2026-11-14 |
| `PageHeader` from `@kolkrabbi/kol-shell` | 2026-09-03 | import it from `@kolkrabbi/kol-component` — same component, same props, plus `register` | moved, not aliased: shell peers on component so every consumer already has it (page-header-one-masthead) |
| `ShellSidebar` | workshop | `ShellRail` — the same component, same props (a rail is a rail: "if it comes to view form the sides ITS RAIL") | 2026-11-08 |
| `WorkshopSidebar` | workshop | `WorkshopRail` — the same composition, same props | 2026-11-08 |
| `WorkshopDefaultSidebar` | workshop | `WorkshopDefaultRail` — the same composition, same props | 2026-11-08 |
| `Icon` | icons | `IconLoader` — the same component, same props; kol-component re-exports both names | 2026-11-08 |
| `Dialog` | component | `ModalDialog` — the same component, same props (a family leads with its word: Modal) | 2026-11-12 |
| `LabWindow` | styleguide | `ModalLab` — the same component, same props; `/lab` ships both names | 2026-11-12 |
| `FloatModule` | component | `RailFloat` — the same component, same props; kol-shell re-exports both names | 2026-11-12 |
| `GeneratorRail` | design-editor | `RailSettings` — the same Rail, now on `RailFloat`; the `/generators` pack keeps `GeneratorRail` as a deprecated key (`GeneratorWindow`, `LayerEffectsWindow`, `ColorModesWindow` are now `ModalSettings`, `ModalLayerEffects`, `ModalColorModes`, 0.43.0) | 2026-11-12 |
| `RailSection` | component | `LabeledControlSection` — the same component, same props (it has nothing to do with a Rail; "I never approved the rename"). kol-workshop's own `RailSection` is a different, nav component and keeps its name | 2026-11-08 |
| `RailRow` | component | `SettingsRow` — the same component, same props. kol-workshop's own `RailRow` is a different, nav component and keeps its name | 2026-11-08 |
| `QuickLookHeader` | component | `ModalHeader` — the same component, same props; the window row (`meta` · `nav` · `onMinimise` · `onClose`) in both looks | 2026-11-08 |
| `SettingsGroup` | component | `LabeledControlSection variant="settings"` — `title` → `label`, `note` → `end`, `ruled` → `divided`; the same render (plan-2026-11-12-float-rails-figma W13.1: every group is a LabeledControlSection) | 2026-11-12 |
| `SettingsCell` | component | `LabeledControl` around the control (`col-span-2` for a wide cell) — it wrapped LabeledControl and added nothing (plan-2026-11-12-one-header W6.1, P9: *"SettingsCell … just wraps labeled control for NO reason"*) | 2026-11-12 |
| `SettingsSlider` | component | `Slider readout="input"` — the float track with its value as a float Input pill; `format` → `formatValue`. The private `NumberBox` it drew is gone (P9: *"'readout' should just be an input"*) | 2026-11-12 |
| `SettingsRange` | component | `Slider variant="dual"` — `value` → `value` / `value2`, the formatted values as `label1` / `label2` | 2026-11-12 |
| `SettingsSelect` | component | `Dropdown` | 2026-11-12 |
| `SettingsSegmented` | component | `TabsRow` (`options` → `tabs`) | 2026-11-12 |
| `SettingsToggle` | component | `LabeledControl horizontal` around a bare `ToggleSwitch` | 2026-11-12 |
| `SettingsText` | component | `Input` | 2026-11-12 |
| LabeledControl `inline` | component | `horizontal` — the same boolean, the same render: true, the label beside the control; false, above it (plan-2026-11-12-float-rails-figma W7.1, *"this is obviously horizontal and this vertical"*) | 2026-11-12 |
| `MenuDropdownItem` | component | `MenuRow` — same component, same props (the Menu* family, metric Round 4) | 2026-10-31 |
| `MenuDropdownDivider` | component | `MenuDivider` — same component, same props | 2026-10-31 |
| Dropdown `variant="raised"` | component | `tone="faint"` — the same oq-06 ground; the variant only ever differed by colour | 2026-10-31 |
| `MenuDropdownNest` | component | `MenuFlyout` — same component, same props | 2026-10-31 |
| `SegmentedToggle` | component | `ButtonGroup layout="joined"` — same props, same DOM; one component for a group of buttons (plan-2026-11-06-buttons-page 2.7) | 2026-11-06 |
| `kol-component/atoms/CloseButton` (deep path) | component | `kol-component/molecules/CloseButton` or the barrel — the file moved to `molecules/` (it composes Button and IconFrame); the old path is an `exports` alias | 2026-11-07 |
| `kol-component/utilities/FullscreenOverlay` (deep path) | component | `kol-component/molecules/FullscreenOverlay` or the barrel — moved with CloseButton (it composes one; a utility may not import a molecule); kol-website and media-fixture import the old path | 2026-11-07 |
| `kol-component/utilities/LoaderOverlay` (deep path) | component | `kol-component/molecules/LoaderOverlay` or the barrel — moved with FullscreenOverlay, which it wraps | 2026-11-07 |
| `kol-dd-menu` | theme | `kol-menu-panel` — same rule (`Menu`'s panel) | 2026-10-31 |
| `PageHeader` | component | `SectionText` with `level` (page · app · section · content) — `title` → `headline`, `subtitle` → `body`, `titleClass` → `headlineClass` | 2026-10-22 |
| `PAGE_HEADER_ROLES` | component | `SECTION_TEXT_LEVELS` | 2026-10-22 |
| `SideNav` | framework | `NavRail variant="site"` from kol-component (same props; kol-framework's `SideNav` keeps the react-router read and the ThemeToggle) | 2026-10-22 |
| `PhoneNav` | shell | `AppFloatNav` — same props; `variant="nav"` is `variant="mobile"` | 2026-10-30 |
| `PHONE_NAV_VARIANTS` | shell | `APP_FLOAT_NAV_VARIANTS` (`nav` is `mobile`) | 2026-10-30 |
| `TransportPill` | shell | `AppFloatNav variant="transport"` — same props | 2026-10-30 |
| `TypeScaleLab` | styleguide | `TypeLab` — the lab family's name (kol-styleguide/lab); same value, plus roles and leading | 2026-10-29 |
| `typeScale` | styleguide | `typeLab(value).steps` | 2026-10-29 |
| `typeScaleCss` | styleguide | `typeLabCss` (which also emits the faces, the roles and a `.type-<role>` class each) | 2026-10-29 |
| `DEFAULT_TYPE_SCALE` | styleguide | `DEFAULT_TYPE_LAB` | 2026-10-29 |
| `deriveColorLab` | styleguide | `colorLab` | 2026-10-29 |
| `DEFAULT_PALETTE` | styleguide | `DEFAULT_COMBO_LAB` | 2026-10-29 |
| `generatePalette` | styleguide | `generateColors` (colorLab.js — the one colour engine: OKLCH, base is colour 1, 2–8 colours, jobs by look) | 2026-10-29 |
| `LockupBuilder` | styleguide | `LockupLab` — same props | 2026-10-29 |
| `TypeBlock` | styleguide | `BlockType` — same component, same props; named group-word-first (LayoutGroup) | 2026-10-31 |
| `Swatch` | styleguide | `BlockSwatch` — same component, same props, plus `variant="cell"` | 2026-10-31 |
| `LogoCard` | styleguide | `CardLogo` — same component, same props, plus `variant="plate"` | 2026-10-31 |
| `BrandGuide` | styleguide | `LayoutGuide` — same component, same props; also from `@kolkrabbi/kol-styleguide/layout` | 2026-10-31 |
| `DocumentIndex` | styleguide | import it from `@kolkrabbi/kol-framework` — same component, same props, plus `variant="table"` | 2026-10-31 |
| `Logomark` | component | `VectorLoader` — the same component, any SVG by URL; `src` is the URL (`svgUrl` still works) | 2026-10-28 |
| `BrandHero` | framework | `PageHero` | 2026-09-03 |
| `SubPageHero` | framework | `PageHero` (`backTo` / `backLabel` kept) | 2026-09-03 |
| `AppShell` | framework | `PageLayout` (+ `pageWash`, `bare`; kol-shell's `AppShell` is a different component, unchanged) | 2026-09-03 |
| `PageLayout` | framework | `SiteLayout` — the same frame, named for the rail variant it frames (`variant="site"`); `AppShell` now aliases `SiteLayout` too | 2026-10-24 |
| `TabChips` | component | `TabsRow variant="chip"` (same props) | 2026-10-17 |
| `MobileTabBar` | component | `TabsRow variant="stacked" placement="phone"` (same props; `TABBAR_H` from TabsRow) | 2026-10-17 |
| `TabStrip` | shell | kol-component's `TabsRow variant="text"` (`options` → `tabs`) | 2026-10-17 |
| `ShellDrawer` | component | `Rail` (same props, plus `side="top"` · `mode="push"` · `resizable`) | 2026-10-17 |
| `ShellSearchOverlay` | component | `CommandOverlay` (same props, plus `mode` · `shortcuts` · `currentPath`) | 2026-10-17 |
| `ColorLoader` | foundry | `LoaderIntro` | 2026-09-30 |
| `IntroLoader` | foundry | `LoaderIntro` | 2026-10-17 |
| `DropdownTagFilter` | component | `SettingsMulti` (`selectedValues` → `selected`, `onChange` → `onToggle`; the standard `Dropdown`'s variants, tones and radius) | 2026-10-01 |
| `HlsVideo` | component | `BackgroundVideo` — same component, same props; it is a utility now, not an atom | 2026-10-02 |
| `ProfileAvatar` | styleguide | `BrandAvatar` — same component, same props | 2026-10-02 |
| `Fader` | hardware | `Slider variant="panel"` (kol-component) — same props | 2026-10-02 |
| `Knob` | hardware | `Knob variant="panel"` (kol-component) — same props; `variant` (the label placement) is `labelPlacement` | 2026-10-02 |
| `RotaryDial` | component | `Knob` — same component, same props; the ring-and-disc is `variant="dial"`, the default | 2026-10-02 |
| `PanelLabel` | hardware | `LabeledControl variant="panel"` (kol-component) — same props; `horizontal` is `labelPosition="right"` | 2026-10-02 |
| `VideoSheet` | component | `MediaPlayer variant="video" frame={…}` — same props | 2026-10-02 |
| `AudioSheet` | component | `MediaPlayer variant="audio" frame={…}` (`onDuration(s)` → `onMeta({ len })`) | 2026-10-02 |
| `AudioPreview` | component | `MediaPlayer variant="audio"` (`onDuration(s)` → `onMeta({ len })`) — the transport is `PlaybackBar` | 2026-10-02 |
| `Canvas` | component | `CanvasEditor` — same component, same props; the artboard of the canvas family (`CanvasStudio` is the dotted surface, both on `useCanvasViewport`) | 2026-10-23 |
| `PanZoomViewport` | component | `CanvasEditor panEnabled` — the pan and zoom are `useCanvasViewport`'s, shared with `CanvasStudio`; same props on the editor | 2026-10-23 |
| `PanViewport` | component | `CanvasEditor panEnabled` — pan only was a third of the viewport; the engine carries pan and zoom | 2026-10-23 |
| `AudioPlayer` | component | `MediaPlayer variant="audio"` — the native strip is `PlaybackBar`; the label is the caller's | 2026-10-02 |
| `MediaPicker` | component | `MediaLibrary variant="modal"` | 2026-08-01 |
| `FullBleedHero` | component | `SectionHero` | 2026-08-26 |
| `FeatureSplit` | component | `SectionSplit` (`flip` → `align="left"`) | 2026-08-26 |
| `FeaturesCardSection` | component | `SectionCards` | 2026-08-26 |
| `CtaGlobal` | component | `SectionCta` | 2026-08-26 |
| `FeaturedCarousel` | component | `SectionHero media={[…]}` | 2026-08-26 |
| `Section` | component | `InspectorSection` | 2026-08-26 |
| `CardFeatureItem` | component | `SectionCardItem` | 2026-08-26 |
| `NewsletterBand` | component | `SectionNewsletter` (`title` → `headline`, `description` → `body`) | 2026-08-27 |
| `BentoCard` | component | `TiltBento` (the Tilt family) | 2026-08-27 |
| `KOL_ICON_SET_V1` | icons | `KOL_ICON_SET_INTERFACE` — the set was renamed, the icon names did not change | 2026-09-30 |
| `KOL_ICON_SET_V1_NAMES` | icons | `KOL_ICON_SET_INTERFACE_NAMES` | 2026-09-30 |
| `KOL_ICON_SET_V1_META` | icons | `KOL_ICON_SET_INTERFACE_META` | 2026-09-30 |

## Props

Aliases the gate cannot see — a prop value is not an export. Same lifetime, kept by hand.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| `Button variant="primary" · "outline" · "ghost" · "grey"` | component | `tone` of the same name | 2026-10-01 |
| `Button variant="secondary"` | component | `tone="inverted"` — `secondary` painted the inverted fill; tone `secondary` is the page surface | 2026-10-01 |
| `Button variant="control"` | component | `tone="ghost"` | 2026-10-01 |
| `SectionText level` · `PageHeader level` | component | `variant` — same values (page · app · section · content · document); `variant` is the only word for a variant (user 2026-10-31). Still read by kol-shell (CatalogPage, AppStudio, HubDev, StudioDetail) and kol-framework (DocumentIndex) until their next release | 2026-10-31 |
| `RailHeader` | component | `Header variant="property"` — the same row; `actions` → `end`, `folded` / `onFold` → `collapsedV` / `onCollapseV` (plan-2026-11-12-one-header W1.1). RailHeader's default title line stays | 2026-11-12 |
| `ModalHeader` window row (`onMinimise` · `onClose`) | component | `Header variant="modal"` — the same row; `actions` → `end`. ModalHeader's menu row and default window row stay | 2026-11-12 |
| `foldable` · `folded` · `defaultFolded` · `onFold` on `RailFloat` · `NavRail` · `PropertyRail` | component · shell | `collapsibleV` · `collapsedV` · `defaultCollapsedV` · `onCollapseV` — collapse-v, the Rail collapses up to its header bar (plan-2026-11-12-one-header W2.1: *"we dont say 'folded'… we say EXPAND COLLAPSE"*) | 2026-11-12 |
| `foldable` · `folded` · `onFoldChange` on `AppFloatNav variant="transport"` | shell | `collapsibleH` · `collapsedH` · `onCollapseH` — collapse-h; the inline capsule collapses to the play/pause + timecode (plan-2026-11-12-one-header W11) | 2026-11-13 |
| `PropertyRail onCollapse` | shell | `onCollapseH` — collapse-h, the panel button: the Rail collapses sideways out of view | 2026-11-12 |
| ToggleSwitch `label` · `hint` | component | a `LabeledControl` (`horizontal`) around the bare switch — a control never carries its own label (LAW 17, P8: *"illegal toggleswitch that has LABEL!!"*). Still drawn, warns once in dev | 2026-11-12 |
| `folded` · `onFold` · `defaultFolded` on `Card` · `SectionHead` | dashboards | `collapsedV` · `onCollapseV` · `defaultCollapsedV` — collapse-v, as the Rails (plan-2026-11-12-one-header W2.1) | 2026-11-12 |
| `MenuFloat` · `MenuFloatRows` from `@kolkrabbi/kol-shell` | shell | import them from `@kolkrabbi/kol-component` — the same components, moved so ButtonSplit's float menu is the one menu; kol-shell re-exports both | 2026-11-12 |
| `ReadingPanel onFold` | component | `onCollapseV` — the same ⌃ | 2026-11-12 |
| `--kol-float-fold-h` (token) | theme | `--kol-float-collapsed-h` — the same 40 (48 on touch); the old name is `var(--kol-float-collapsed-h)` | 2026-11-12 |
| `--kol-radius-none` (token) | theme | `--kol-radius-0` — the same 0px; the old name is `var(--kol-radius-0)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-xs` (token) | theme | `--kol-radius-2` — the same 2px; the old name is `var(--kol-radius-2)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-sm` (token) | theme | `--kol-radius-4` — the same 4px; the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-md` (token) | theme | `--kol-radius-4` — the same 4px (collapsed from 8 by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-lg` (token) | theme | `--kol-radius-4` — the same 4px (collapsed by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-xl` (token) | theme | `--kol-radius-4` — the same 4px (collapsed by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-2xl` (token) | theme | `--kol-radius-4` — the same 4px (collapsed by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |

`variant` keeps `accent · danger · nav`. The six still render as they did and warn once in dev; `pnpm validate:variants` (V3) keeps this repo off them.

## CSS classes

Type and chrome classes retire the same way — the marker line above the rule is the detection, the row here is the record, `uppercase` at the call site replaces the transform the elder classes baked in.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| `kol-card-kicker` | theme | `kol-eyebrow` — the eyebrow has one name; the props `kicker` (ContentText) and `label` (SectionText + the sections) are aliases too, documented on the components (the gate cannot see props) | 2026-08-27 |

## Icon names — 2026-11-28

kol-icons, interface set (plan-2026-11-23-icons-to-code W16.5). The iconset file's Interface page is the set; these names left it with no successor drawing. Their files are in `_tmp/2026-11-28-icons-interface/retired/`, out of the tree since 2026-11-28 and not yet published. The rule is the ledger's: they drop from a release only after the estate scan on the iMac (`pnpm retirements`) shows who still names them; this gate reads barrel exports, and an icon name is not one, so the lists are kept here by hand and come off when that release ships.

- **Outlines, 107:** `app-squares`, `archive`, `bell-ringing`, `blinds`, `bolt-zigzag`, `book-copy`, `book-dashed`, `book-pen`, `brain-circuit`, `brain-gear`, `buildings`, `cake`, `camera-off`, `camera-scan`, `candy-cane`, `captions`, `cash`, `chart-bars-baseline`, `chart-bars-growth`, `chart-bars-growth-arrow`, `chart-bars-line`, `chart-donut`, `chart-dot-plot-dip`, `chart-dot-plot-rising`, `chart-line-jagged`, `check-circle`, `checkbox`, `circle-arrow-out-up-right`, `circles-grid-small`, `circles-pair`, `clipboard-pen-line`, `cloud-apps`, `cloud-download`, `cloud-monitor`, `cloud-rain`, `cloud-sun`, `compass-drafting`, `component-quartered`, `cone`, `constrain`, `courthouse`, `database-cycle`, `database-globe`, `database-network`, `database-refresh`, `design-file`, `disaster-recovery`, `disc`, `exchange`, `face-scan`, `face-smile`, `film`, `fish`, `gamepad`, `gauge-timer`, `gear-network`, `gift`, `globe-search`, `hand-gear`, `head-gear`, `hourglass-round`, `id-card`, `idea-bulb`, `images`, `layout-freeform`, `layout-sidebar-dots`, `lightbulb`, `location-arrow`, `manual-warning`, `map`, `map-route`, `monitor-pulse`, `page-two-lines`, `phone-chart`, `printer`, `radar-sweep`, `report-gear`, `robot-head`, `rocket`, `rotate-out`, `route-flag-pin`, `route-pins`, `scale-down`, `scissors`, `section`, `server`, `shape-union`, `shapes`, `shapes-on-image`, `shapes-stack`, `shapes-triangle`, `siren`, `skull`, `squares-linked`, `squares-linked-overlap`, `support`, `sword`, `terminal`, `time-zones`, `timer-reset`, `toggle-square`, `trend-search`, `utensils-crossed`, `venn-circles`, `video-film`, `watch`, `workflow-circle`.
- **Solids, 187:** the `-solid` cuts the page does not draw. The plain name keeps working: `variant="solid"` falls back to the outline. `alarm-smoke-solid`, `archive-solid`, `atomic-atoms-solid`, `atomic-molecule-circle-solid`, `atomic-molecule-cluster-solid`, `atomic-organism-blocks-solid`, `atomic-organism-ring-solid`, `atomic-organism-triangle-solid`, `bank-solid`, `bento-grid-solid`, `bento-header-solid`, `bento-solid`, `bin-lid-solid`, `block-diagram-solid`, `blocks-solid`, `blocks-steps-solid`, `bolt-zigzag-solid`, `bookmark-solid`, `brain-gear-solid`, `brain-solid`, `browser-check-solid`, `browser-code-solid`, `browser-solid`, `bucket-solid`, `buildings-solid`, `camera-solid`, `car-solid`, `cart-solid`, `cassette-tape-solid`, `chart-bars-baseline-solid`, `chart-bars-line-solid`, `chart-candlestick-solid`, `chart-candlestick-three-solid`, `chart-donut-ring-solid`, `chart-dot-plot-dip-solid`, `chart-dot-plot-rising-solid`, `chart-pie-slice-solid`, `chart-pie-solid`, `chart-pie-split-solid`, `chess-bishop-solid`, `chess-king-solid`, `chess-knight-solid`, `chess-pawn-solid`, `chess-queen-solid`, `chess-rook-solid`, `circle-user-solid`, `circles-grid-small-solid`, `circles-pair-solid`, `circles-three-solid`, `circuit-board-solid`, `clipboard-check-solid`, `clipboard-list-solid`, `cloud-apps-solid`, `cloud-rain-solid`, `cloud-solid`, `cloud-storm-solid`, `coffee-solid`, `coins-solid`, `columns-two-solid`, `compass-solid`, `component-solid`, `contract-corners-solid`, `courthouse-solid`, `cut-solid`, `database-cycle-solid`, `database-globe-solid`, `database-refresh-solid`, `database-server-solid`, `database-solid`, `desktop-camera-solid`, `desktop-code-solid`, `desktop-play-solid`, `desktop-solid`, `diamond-solid`, `disc-solid`, `dollar-solid`, `drop-solid`, `edit-solid`, `edit-square-solid`, `euro-solid`, `exchange-solid`, `expand-corners-solid`, `face-scan-solid`, `face-smile-solid`, `factory-solid`, `filter-solid`, `fire-solid`, `flag-solid`, `flow-tree-solid`, `folder-git-solid`, `folder-solid`, `folder-tree-solid`, `foundation-solid`, `gamepad-solid`, `gantt-solid`, `gear-network-solid`, `gear-solid`, `gem-solid`, `gift-solid`, `git-branch-down-solid`, `git-branch-solid`, `git-branch-straight-solid`, `git-commit-solid`, `git-compare-curved-solid`, `git-fork-solid`, `git-merge-solid`, `git-pull-request-solid`, `graduation-cap-solid`, `grid-solid`, `heart-solid`, `hierarchy-boxes-solid`, `hierarchy-four-solid`, `hierarchy-org-chart-solid`, `hierarchy-solid`, `home-solid`, `iceland-solid`, `image-solid`, `kanban-solid`, `key-solid`, `laptop-solid`, `layout-carousel-solid`, `layout-dashboard-solid`, `layout-freeform-solid`, `layout-template-solid`, `lifebuoy-solid`, `location-solid`, `manual-solid`, `manual-warning-solid`, `map-pin-solid`, `map-route-solid`, `medal-solid`, `microphone-solid`, `monitor-circle-solid`, `mouse-solid`, `music-note-solid`, `network-branch-solid`, `network-solid`, `network-star-solid`, `nodes-graph-solid`, `octagon-solid`, `package-open-solid`, `package-solid`, `podium-02-solid`, `podium-solid`, `polygon-solid`, `pound-solid`, `printer-solid`, `puzzle-solid`, `radio-solid`, `rectangle-solid`, `roadmap-solid`, `robot-head-solid`, `rocket-solid`, `route-flag-pin-solid`, `rows-stacked-solid`, `scale-solid`, `scan-solid`, `sd-card-solid`, `section-solid`, `server-solid`, `share-solid`, `shield-badge-solid`, `shield-solid`, `shop-solid`, `shopping-bag-solid`, `skull-solid`, `speaker-solid`, `spy-solid`, `stack-hang-solid`, `support-solid`, `tag-arrow-solid`, `toggle-off-solid`, `toggle-on-solid`, `traffic-light-solid`, `train-solid`, `tree-solid`, `tree-three-solid`, `trophy-solid`, `user-circle-solid`, `user-group-solid`, `user-solid`, `user-target-solid`, `users-solid`, `video-solid`, `vr-headset-solid`, `webcam-solid`, `yen-solid`.
- **Aliases, 60:** second names whose icon retired, out of `aliases.json`: `audit` (was `trend-search`), `barrel-solid` (was `database-solid`), `bars-baseline` (was `chart-bars-baseline`), `bars-baseline-solid` (was `chart-bars-baseline-solid`), `bars-line` (was `chart-bars-line`), `bars-line-solid` (was `chart-bars-line-solid`), `brain-cog` (was `brain-gear`), `chess-bishop-black` (was `chess-bishop-solid`), `chess-king-black` (was `chess-king-solid`), `chess-knight-black` (was `chess-knight-solid`), `chess-pawn-black` (was `chess-pawn-solid`), `chess-queen-black` (was `chess-queen-solid`), `chess-rook-black` (was `chess-rook-solid`), `circles-grid-02` (was `circles-grid-small`), `compass-02` (was `compass-drafting`), `compliance-roadmap-01` (was `route-flag-pin`), `component-01-solid` (was `component-solid`), `component-02` (was `component-quartered`), `donut-chart` (was `chart-donut`), `donut-ring-solid` (was `chart-donut-ring-solid`), `dot-plot-03` (was `chart-dot-plot-dip`), `dot-plot-04` (was `chart-dot-plot-rising`), `dot-plot-dip` (was `chart-dot-plot-dip`), `dot-plot-dip-solid` (was `chart-dot-plot-dip-solid`), `dot-plot-rising` (was `chart-dot-plot-rising`), `dot-plot-rising-solid` (was `chart-dot-plot-rising-solid`), `git-branch-up-solid` (was `git-merge-solid`), `growth-bars` (was `chart-bars-growth`), `growth-bars-arrow` (was `chart-bars-growth-arrow`), `heart-half-solid` (was `heart-solid`), `hierarchy-bracket-solid` (was `hierarchy-solid`), `idea-bulb-02` (was `idea-bulb`), `idea-bulb-rays` (was `idea-bulb`), `incident-report` (was `siren`), `line-chart-02` (was `chart-line-jagged`), `line-chart-jagged` (was `chart-line-jagged`), `navigation-home-solid` (was `home-solid`), `pencil-solid` (was `edit-solid`), `pennant-solid` (was `flag-solid`), `restore-01` (was `timer-reset`), `robot-solid` (was `robot-head-solid`), `scale-up-and-down-02` (was `scale-down`), `send-02` (was `location-arrow`), `send-pointer` (was `location-arrow`), `shapes-02` (was `shapes-triangle`), `shield-notch-solid` (was `shield-solid`), `shield-round-solid` (was `shield-solid`), `shield-wave-solid` (was `shield-solid`), `skull-02` (was `skull`), `skull-jaw` (was `skull`), `squares-linked-02` (was `squares-linked-overlap`), `toggle-left-solid` (was `toggle-off-solid`), `toggle-oval-solid` (was `toggle-off-solid`), `toggle-right-solid` (was `toggle-on-solid`), `toggle-square-02` (was `toggle-square`), `two-weeks-free-01` (was `gift`), `uptime-03` (was `monitor-pulse`), `watch-24` (was `watch`), `weather-and-science-01` (was `cloud-rain`), `weather-and-science-04` (was `cloud-sun`).
- **The 21 held, settled the same day (round 2):** back on the page and drawn from it: `check`, `gear`, `maximize`, `rectangle`, `sync`, `circles-three`, `rabbit`, `view-list`, `line`, `star-solid`. Aliases now, their tags on the target, files in `_tmp/2026-11-28-icons-interface/retired/held/`: `checklist` to `list-checks`, `drag-handle` to `grip-vertical`, `journal` to `notebook`, `more-circle` to `more-horizontal`, `stopwatch-solid` to `stopwatch`, `toggle-square-solid` to `toggle-on`, `chart-line-simple` to `chart-line`, `cloud-gear` to `cloud`, `folder-tree` to `tree`, `grid-horizontal` to `grip-horizontal`. `alert-triangle` was an alias of `triangle` for an hour; since W17.1 it is his own drawing on the page, a real file again with its `-solid`. No `held` folder is left.
- **Round 2, also:** `folder-gear` left the page and is an alias of `folder`. `user-circle` drew the same as `circle-user` and is its alias, file in `_tmp/2026-11-28-icons-interface/retired/circle/`. Signal's plain shapes resolve to Interface, the base set: `ascii-backslash` to `backslash`, `ascii-pipe` to `pipe`, `ascii-dot` to `dot`, `ascii-block` to `rectangle`, `ascii-block-solid` to `square-solid`, `dither-diamond` to `instance-inset`, `dither-diamond-solid` to `instance-inset-solid`; files in `_tmp/2026-11-28-icons-interface/retired/signal/`. These are permanent aliases in `aliases.json`, not drops, so no consumer breaks.

## History

- 2026-11-28 — **Interface icon names off the page** (W16.5): 107 outlines, 187 solids and 60 aliases retired to `_tmp/2026-11-28-icons-interface/retired/`; the 21 held in code were settled the same day (10 back on the page, 11 aliases); listed above under Icon names. Renamed and merged names are permanent aliases in `aliases.json`, not ledger rows.

- 2026-11-18 — **Radius named by its number** (plan-2026-11-18-kolbox-system W1.2): `--kol-radius-0`, `-2`, `-4`, `-6`, `-8`, `-12`, `-16` and `-full`. The seven size names are token aliases, each the px it was, so no consumer moves. This gate reads barrels and classes, not tokens, so the rows above come off when a human decides, as `--kol-float-fold-h`.

- 2026-11-07 — **Three deep-path aliases** (`atoms/CloseButton`, `utilities/FullscreenOverlay`, `utilities/LoaderOverlay`) on the ledger: the files moved to `molecules/`, the old subpaths stay in kol-component's `exports`. ⚠️ This gate reads barrel exports, not the `exports` map, so it cannot age these out; drop them by hand once no repo imports the old path (kol-website `apps/media/src/KindOverview.jsx` and media-fixture did on the day).

- 2026-11-07 — **`MenuPopover` dropped** (R3: deprecated 2026-07-02, no importer in the estate; plan-2026-11-07-menu-system 1.2). Export removed from `kol-component` 0.348.0, source and its workbench story quarantined to `_tmp/2026-11-07-menupopover/`, BREAKING in the changelog. Use `MenuItem` — same props.

- 2026-09-26 — **The four elder display classes dropped** (R3: 30 days, nobody imports them): `kol-display-lg` · `kol-display-section` · `kol-display-section-sm` · `kol-display-subsection`. Rules removed from `kol-theme/kol-typography.css`, the block quarantined to `_tmp/2026-09-26-elder-display-classes/`, BREAKING in the theme changelog. Use `kol-sans-display-01` / `-02` / `-03` + `uppercase`.

- 2026-09-25 — **`FoundryCTA` dropped** (R3: 30 days, no importer in the estate). Export removed from `kol-component`, source quarantined to `_tmp/2026-09-25-foundry-cta/`, BREAKING in the changelog. It never had a showcase page — an alias does not get one — which is how the user found it: searching the site for a component the gate was talking about.

- 2026-08-30 — **ContentSetRetirement step 3: the nine Content Set rows are gone, dropped not aged out.** `ArticleCard` · `ListingCard` · `MediaCard` · `MediaRow` · `GridCard` (shell) · `PrintGridCard` · `WorkCard` · `WorkListItem` · `TypefaceLibraryItem` removed from five barrels; sources quarantined to `_tmp/2026-08-30-content-set-exports/`, never deleted. R3 never fired on them — the estate sweep showed no consumer outside this repo, so the user ruled the drop early rather than waiting 30 days. The showcase's four live compositions (article-grid, work-grid, stack-blog, work-portfolio), the typeface demo and kol-store's own `PrintsGrid` were migrated onto ContentCard/ContentRow in the same pass; the dead `content-card-comparison` set was quarantined whole. kol-dashboards' `GridCard` is a different component and stays (ruled 2026-08-27).

  ⚠️ The same day, four VARIANT names were renamed with prop-value aliases (`default`→`file`, `print`→`catalog`, `work`→`showcase`, `typeface`→`showcase layout="canvas"`). **This gate cannot see those** — it reads barrel exports, and a prop value is not one. Nothing will age them out; they come off when a human decides.

- 2026-09-03 — the tone axis (tone-is-the-ground-axis): Button's `primary` · `secondary` · `outline` · `ghost` · `grey` are PROP-VALUE aliases of `tone="…"` now, and the CSS classes `.kol-btn-{those}`, `.kol-control--filled` / `--outline`, `.kol-icon-frame-{primary,secondary,accent,outline,ghost,nav,grey,danger}`, `.kol-dd-trigger--grey` and `.kol-dd-panel--{primary,grey,outline}` are CLASS aliases of `.kol-tone-*` (the same bundle under `:where()`). Neither kind is visible to this gate — a prop value is not an export, and the class aliases are selector lists, not `@deprecated` rules — so they are recorded here and come off when a human decides; the estate hand-stamps `kol-btn-*` in eight files, so the classes stay until those are swept. `tone="default"` is not an alias of `primary`: it means inherit. Same day, later: `tone="secondary"` changed MEANING (the page surface; theme 0.138.0) and `inverted` took the fill it used to mean — Button's `secondary` variant now aliases `inverted`, pixels unchanged. `tone="inverse"` stays sunken's prop-value alias (one kol-website call, `LibraryLocal.jsx`); it drops when that moves, and does not become `inverted`.

- 2026-08-27 — R4 written after the ListingCard incident: an alias may not gain behaviour. Same day: CSS classes join the system (DisplayTightRamp): the elder display voice's four classes are the first rows, the display ramp itself moved to the Tight cut.

- 2026-08-26 — the system written. Before it an alias had no lifetime: "removed at the next major" was on every one, nothing scheduled a major, and the older aliases were on no list at all (user: *"is there any system behind it"*). First sweep found 20.
