---
title: The manifest tree
type: reference
status: active
created: 2026-07-31
updated: 2026-07-31
description: The declared sidebar, generated from the real sources
aliases:
  - manifest-tree
tags:
  - domain/content-pipeline
  - audience/agency-internal
  - pattern/docs-as-data
related:
  - "[[INDEX|content pipeline]]"
  - "[[02-taxonomy|categories, chapters, pages]]"
  - "[[03-manifest|the nav manifest]]"
---

# The manifest tree

> **GENERATED — do not edit by hand.** `pnpm extract:manifest` rewrites this file from the filesystem. Editorial input (which categories exist, their order, and which non-vault routes sit inside a chapter) lives in `scripts/extract-manifest.mjs`; everything else is derived.

Row shape is [[03-manifest|the manifest's]]: label · path · source · render. Renderers are `vault` (DocumentationReader) · `mdx` (MdxDoc — markdown with live components) · `page` (a React route).

## DOCUMENTATION

the design system, documented. Source root: `docs/documentation`

### Category root

| Page | Path | Source | Render |
|---|---|---|---|
| KOL documentation | `/documentation/documentation-INDEX` | `docs/documentation/INDEX.md` | `vault` |

### Overview · `00-overview`

| Page | Path | Source | Render |
|---|---|---|---|
| Package topology | `/documentation/01-package-topology` | `docs/documentation/00-overview/01-package-topology.md` | `vault` |
| Package tiers | `/documentation/02-tiers` | `docs/documentation/00-overview/02-tiers.md` | `vault` |
| Installing KOL | `/documentation/03-install` | `docs/documentation/00-overview/03-install.md` | `vault` |
| Full consumption | `/documentation/04-full-consumption` | `docs/documentation/00-overview/04-full-consumption.md` | `vault` |
| Names | `/documentation/05-names` | `docs/documentation/00-overview/05-names.md` | `vault` |
| One system | `/documentation/06-one-system` | `docs/documentation/00-overview/06-one-system.md` | `vault` |
| Unused components | `/documentation/07-unused-components` | `docs/documentation/00-overview/07-unused-components.md` | `vault` |
| System tracker | `/documentation/08-system-tracker` | `docs/documentation/00-overview/08-system-tracker.md` | `vault` |
| What checks see | `/documentation/09-what-checks-see` | `docs/documentation/00-overview/09-what-checks-see.md` | `vault` |
| Overview | `/documentation/00-overview-INDEX` | `docs/documentation/00-overview/INDEX.md` | `vault` |

### Foundations · `01-foundations`

| Page | Path | Source | Render |
|---|---|---|---|
| Tokens | `/documentation/01-tokens` | `docs/documentation/01-foundations/01-tokens.md` | `vault` |
| Color | `/documentation/02-color` | `docs/documentation/01-foundations/02-color.md` | `vault` |
| Type classes | `/documentation/03-typography` | `docs/documentation/01-foundations/03-typography.md` | `vault` |
| Layout & breakpoints | `/documentation/04-layout-breakpoints` | `docs/documentation/01-foundations/04-layout-breakpoints.md` | `vault` |
| Layout systems registry | `/documentation/05-layout-systems` | `docs/documentation/01-foundations/05-layout-systems.md` | `vault` |
| Code surface | `/documentation/06-code-surface` | `docs/documentation/01-foundations/06-code-surface.md` | `vault` |
| Doc & card sets | `/documentation/07-doc-card-sets` | `docs/documentation/01-foundations/07-doc-card-sets.md` | `vault` |
| Motion | `/documentation/08-motion` | `docs/documentation/01-foundations/08-motion.md` | `vault` |
| Size lookup | `/documentation/09-size-lookup` | `docs/documentation/01-foundations/09-size-lookup.md` | `vault` |
| Sizes | `/documentation/09-sizes` | `docs/documentation/01-foundations/09-sizes.md` | `vault` |
| Opacity lookup | `/documentation/10-opacity-lookup` | `docs/documentation/01-foundations/10-opacity-lookup.md` | `vault` |
| Opacity | `/documentation/10-opacity` | `docs/documentation/01-foundations/10-opacity.md` | `vault` |
| Color lookup | `/documentation/11-color-lookup` | `docs/documentation/01-foundations/11-color-lookup.md` | `vault` |
| Typography lookup | `/documentation/12-typography-lookup` | `docs/documentation/01-foundations/12-typography-lookup.md` | `vault` |
| Tone lookup | `/documentation/13-tone-lookup` | `docs/documentation/01-foundations/13-tone-lookup.md` | `vault` |
| Cursor lookup | `/documentation/14-cursor-lookup` | `docs/documentation/01-foundations/14-cursor-lookup.md` | `vault` |
| Type ramp | `/documentation/15-type-ramp` | `docs/documentation/01-foundations/15-type-ramp.md` | `vault` |
| Type references | `/documentation/16-type-references` | `docs/documentation/01-foundations/16-type-references.md` | `vault` |
| Type sets | `/documentation/17-type-sets` | `docs/documentation/01-foundations/17-type-sets.md` | `vault` |
| Kolbox reference | `/documentation/18-kolbox-reference` | `docs/documentation/01-foundations/18-kolbox-reference.md` | `vault` |
| The two Styles | `/documentation/19-styles` | `docs/documentation/01-foundations/19-styles.md` | `vault` |
| Effects | `/documentation/20-effects` | `docs/documentation/01-foundations/20-effects.md` | `vault` |
| Foundations | `/documentation/01-foundations-INDEX` | `docs/documentation/01-foundations/INDEX.md` | `vault` |

### Icons · `02-icons`

| Page | Path | Source | Render |
|---|---|---|---|
| Icon inventory | `/documentation/02-icons-01-inventory` | `docs/documentation/02-icons/01-inventory.md` | `vault` |
| Icon loader | `/documentation/02-loader` | `docs/documentation/02-icons/02-loader.md` | `vault` |
| Custom icons | `/documentation/03-custom` | `docs/documentation/02-icons/03-custom.md` | `vault` |
| Authoring an icon | `/documentation/04-authoring` | `docs/documentation/02-icons/04-authoring.md` | `vault` |
| Icon survey | `/documentation/06-survey` | `docs/documentation/02-icons/06-survey.md` | `vault` |
| Icons | `/documentation/02-icons-INDEX` | `docs/documentation/02-icons/INDEX.md` | `vault` |

### Components · `03-components`

| Page | Path | Source | Render |
|---|---|---|---|
| Component taxonomy | `/documentation/00-taxonomy` | `docs/documentation/03-components/00-taxonomy.md` | `vault` |
| Component inventory | `/documentation/03-components-01-inventory` | `docs/documentation/03-components/01-inventory.md` | `vault` |
| Component placement | `/documentation/02-placement` | `docs/documentation/03-components/02-placement.md` | `vault` |
| Taxonomy audit | `/documentation/03-taxonomy-audit-and-plan` | `docs/documentation/03-components/03-taxonomy-audit-and-plan.md` | `vault` |
| Diamond tier | `/documentation/04-diamond-tier` | `docs/documentation/03-components/04-diamond-tier.md` | `vault` |
| Control chrome | `/documentation/05-control-chrome` | `docs/documentation/03-components/05-control-chrome.md` | `vault` |
| The ContentCard system | `/documentation/06-content-card-system` | `docs/documentation/03-components/06-content-card-system.md` | `vault` |
| The canvas family | `/documentation/07-canvas-family` | `docs/documentation/03-components/07-canvas-family.md` | `vault` |
| Components | `/documentation/03-components-INDEX` | `docs/documentation/03-components/INDEX.md` | `vault` |
| Core family | `/documentation/01-core` | `docs/documentation/03-components/families/01-core.md` | `vault` |
| Editor family | `/documentation/02-editor` | `docs/documentation/03-components/families/02-editor.md` | `vault` |
| Type lab family | `/documentation/03-type-lab` | `docs/documentation/03-components/families/03-type-lab.md` | `vault` |
| Media family | `/documentation/04-media` | `docs/documentation/03-components/families/04-media.md` | `vault` |
| Timeline family | `/documentation/05-timeline` | `docs/documentation/03-components/families/05-timeline.md` | `vault` |
| Dashboard family | `/documentation/06-dashboard` | `docs/documentation/03-components/families/06-dashboard.md` | `vault` |
| Workbox family | `/documentation/07-workbox` | `docs/documentation/03-components/families/07-workbox.md` | `vault` |
| Reader family | `/documentation/08-reader` | `docs/documentation/03-components/families/08-reader.md` | `vault` |
| Website family | `/documentation/09-website` | `docs/documentation/03-components/families/09-website.md` | `vault` |
| Docs family | `/documentation/10-docs` | `docs/documentation/03-components/families/10-docs.md` | `vault` |
| Chess family | `/documentation/11-chess` | `docs/documentation/03-components/families/11-chess.md` | `vault` |
| Store family | `/documentation/12-store` | `docs/documentation/03-components/families/12-store.md` | `vault` |
| Hardware family | `/documentation/13-hardware` | `docs/documentation/03-components/families/13-hardware.md` | `vault` |
| Showcase family | `/documentation/14-showcase` | `docs/documentation/03-components/families/14-showcase.md` | `vault` |
| Families | `/documentation/families-INDEX` | `docs/documentation/03-components/families/INDEX.md` | `vault` |

### Compositions · `04-compositions`

| Page | Path | Source | Render |
|---|---|---|---|
| Blocks & sets | `/documentation/01-blocks-and-sets` | `docs/documentation/04-compositions/01-blocks-and-sets.md` | `vault` |
| Reference shells | `/documentation/02-shells` | `docs/documentation/04-compositions/02-shells.md` | `vault` |
| Composition gallery | `/documentation/03-slug-composition-gallery` | `docs/documentation/04-compositions/03-slug-composition-gallery.md` | `vault` |
| Workshop system | `/documentation/04-workshop-system` | `docs/documentation/04-compositions/04-workshop-system.md` | `vault` |
| Store system | `/documentation/06-store-system` | `docs/documentation/04-compositions/06-store-system.md` | `vault` |
| Content system | `/documentation/07-content-system` | `docs/documentation/04-compositions/07-content-system.md` | `vault` |
| Chess system | `/documentation/08-chess-system` | `docs/documentation/04-compositions/08-chess-system.md` | `vault` |
| Dashboards system | `/documentation/09-dashboards-system` | `docs/documentation/04-compositions/09-dashboards-system.md` | `vault` |
| Shell system | `/documentation/11-shell-system` | `docs/documentation/04-compositions/11-shell-system.md` | `vault` |
| Section system | `/documentation/12-section-system` | `docs/documentation/04-compositions/12-section-system.md` | `vault` |
| Hardware system | `/documentation/13-controls-system` | `docs/documentation/04-compositions/13-controls-system.md` | `vault` |
| Media uploads | `/documentation/15-media-uploads` | `docs/documentation/04-compositions/15-media-uploads.md` | `vault` |
| App anatomy | `/documentation/16-app-anatomy` | `docs/documentation/04-compositions/16-app-anatomy.md` | `vault` |
| Rail and overlay | `/documentation/17-rail-and-overlay` | `docs/documentation/04-compositions/17-rail-and-overlay.md` | `vault` |
| Settings | `/documentation/17-settings` | `docs/documentation/04-compositions/17-settings.md` | `vault` |
| Site frame | `/documentation/18-site-frame` | `docs/documentation/04-compositions/18-site-frame.md` | `vault` |
| Rails | `/documentation/19-rails` | `docs/documentation/04-compositions/19-rails.md` | `vault` |
| Markdown page | `/documentation/20-markdown-page` | `docs/documentation/04-compositions/20-markdown-page.md` | `vault` |
| Website frame | `/documentation/23-website-frame` | `docs/documentation/04-compositions/23-website-frame.md` | `vault` |
| Kolbox style | `/documentation/26-kolbox-system` | `docs/documentation/04-compositions/26-kolbox-system.md` | `vault` |
| Docs set | `/documentation/27-docs-set` | `docs/documentation/04-compositions/27-docs-set.md` | `vault` |
| Article set | `/documentation/28-article-set` | `docs/documentation/04-compositions/28-article-set.md` | `vault` |
| Chassis | `/documentation/29-chassis` | `docs/documentation/04-compositions/29-chassis.md` | `vault` |
| Compositions | `/documentation/04-compositions-INDEX` | `docs/documentation/04-compositions/INDEX.md` | `vault` |

### Research · `06-research`

| Page | Path | Source | Render |
|---|---|---|---|
| shadcn ⇄ KOL | `/documentation/01-comparison` | `docs/documentation/06-research/01-comparison.md` | `vault` |
| Ranked gaps | `/documentation/02-gaps` | `docs/documentation/06-research/02-gaps.md` | `vault` |
| Rejected options | `/documentation/03-rejected` | `docs/documentation/06-research/03-rejected.md` | `vault` |
| Tools on a phone | `/documentation/04-tools-on-a-phone` | `docs/documentation/06-research/04-tools-on-a-phone.md` | `vault` |
| Figma file setup | `/documentation/05-figma-file-setup` | `docs/documentation/06-research/05-figma-file-setup.md` | `vault` |
| Button props | `/documentation/06-button-props` | `docs/documentation/06-research/06-button-props.md` | `vault` |
| Research | `/documentation/06-research-INDEX` | `docs/documentation/06-research/INDEX.md` | `vault` |

### Breakpoints · `08-breakpoints`

| Page | Path | Source | Render |
|---|---|---|---|
| Breakpoint values | `/documentation/01-values` | `docs/documentation/08-breakpoints/01-values.md` | `vault` |
| Breakpoint practices | `/documentation/02-best-practices` | `docs/documentation/08-breakpoints/02-best-practices.md` | `vault` |
| Breakpoint rules | `/documentation/04-kol-ds-rules` | `docs/documentation/08-breakpoints/04-kol-ds-rules.md` | `vault` |
| Breakpoints | `/documentation/08-breakpoints-INDEX` | `docs/documentation/08-breakpoints/INDEX.md` | `vault` |

## COMPONENTS

derived from the package barrels — chapters are tiers. Source root: `packages/*/src/**/index.js`

### Atoms · 56

| Page | Path | Source | Render |
|---|---|---|---|
| AnimatedTitle | `/components/animated-title` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Avatar | `/components/avatar` | `showcase/src/docs/components/Avatar.mdx` | `mdx` |
| Badge | `/components/badge` | `showcase/src/docs/components/Badge.mdx` | `mdx` |
| BezierPathEditor | `/components/bezier-path-editor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Button | `/components/button` | `showcase/src/docs/components/Button.mdx` | `mdx` |
| ButtonGrip | `/components/button-grip` | `showcase/src/docs/components/ButtonGrip.mdx` | `mdx` |
| CodeCell | `/components/code-cell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ConstructionAnchor | `/components/construction-anchor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ConstructionDimension | `/components/construction-dimension` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ConstructionForm | `/components/construction-form` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ConstructionFrameLine | `/components/construction-frame-line` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ConstructionGuide | `/components/construction-guide` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ConstructionScale | `/components/construction-scale` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ConstructionUnitBlock | `/components/construction-unit-block` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Delta | `/components/delta` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Divider | `/components/divider` | `showcase/src/docs/components/Divider.mdx` | `mdx` |
| Figure | `/components/figure` | `showcase/src/docs/components/Figure.mdx` | `mdx` |
| FileIcon | `/components/file-icon` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FpsChip | `/components/fps-chip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FunctionPlot | `/components/function-plot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GlyphArt | `/components/glyph-art` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GlyphCell | `/components/glyph-cell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| IconFrame | `/components/icon-frame` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| IconPlate | `/components/icon-plate` | `showcase/src/docs/components/IconPlate.mdx` | `mdx` |
| IconToggle | `/components/icon-toggle` | `showcase/src/docs/components/IconToggle.mdx` | `mdx` |
| Image | `/components/image` | `showcase/src/docs/components/Image.mdx` | `mdx` |
| Input | `/components/input` | `showcase/src/docs/components/Input.mdx` | `mdx` |
| Kbd | `/components/kbd` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| KbdKeys | `/components/kbd-keys` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| KeylineGuide | `/components/keyline-guide` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Label | `/components/label` | `showcase/src/docs/components/Label.mdx` | `mdx` |
| Link | `/components/link` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LiveDot | `/components/live-dot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileEmptyState | `/components/mobile-empty-state` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileSectionHeader | `/components/mobile-section-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileThumbnail | `/components/mobile-thumbnail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileTitlePill | `/components/mobile-title-pill` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OriginPicker | `/components/origin-picker` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Pill | `/components/pill` | `showcase/src/docs/components/Pill.mdx` | `mdx` |
| ProgressBar | `/components/progress-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SectionFooter | `/components/section-footer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SectionHeader | `/components/section-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SectionLabel | `/components/section-label` | `showcase/src/docs/components/SectionLabel.mdx` | `mdx` |
| SizeChip | `/components/size-chip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SizeOrDownload | `/components/size-or-download` | `showcase/src/docs/components/SizeOrDownload.mdx` | `mdx` |
| Slot | `/components/slot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SortHeader | `/components/sort-header` | `showcase/src/docs/components/SortHeader.mdx` | `mdx` |
| Tag | `/components/tag` | `showcase/src/docs/components/Tag.mdx` | `mdx` |
| Textarea | `/components/textarea` | `showcase/src/docs/components/Textarea.mdx` | `mdx` |
| ToggleCheckbox | `/components/toggle-checkbox` | `showcase/src/docs/components/ToggleCheckbox.mdx` | `mdx` |
| ToggleSwitch | `/components/toggle-switch` | `showcase/src/docs/components/ToggleSwitch.mdx` | `mdx` |
| TooltipMobile | `/components/tooltip-mobile` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ValueField | `/components/value-field` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| VectorLoader | `/components/vector-loader` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ViewToggle | `/components/view-toggle` | `showcase/src/docs/components/ViewToggle.mdx` | `mdx` |
| XYPad | `/components/xypad` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Molecules · 146

| Page | Path | Source | Render |
|---|---|---|---|
| Accordion | `/components/accordion` | `showcase/src/docs/components/Accordion.mdx` | `mdx` |
| AccordionPanel | `/components/accordion-panel` | `showcase/src/docs/components/AccordionPanel.mdx` | `mdx` |
| AccountMenu | `/components/account-menu` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ActionButton | `/components/action-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AlignmentGrid | `/components/alignment-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AudioTile | `/components/audio-tile` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| BentoCard | `/components/bento-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Breadcrumb | `/components/breadcrumb` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ButtonGroup | `/components/button-group` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ButtonSplit | `/components/button-split` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CardFeatureItem | `/components/card-feature-item` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Carousel | `/components/carousel` | `showcase/src/docs/components/Carousel.mdx` | `mdx` |
| Chip | `/components/chip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CloseButton | `/components/close-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CodeBlock | `/components/code-block` | `showcase/src/docs/components/CodeBlock.mdx` | `mdx` |
| ColorField | `/components/color-field` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ColorInputRow | `/components/color-input-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ColorRamp | `/components/color-ramp` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ColorSwatch | `/components/color-swatch` | `showcase/src/docs/components/ColorSwatch.mdx` | `mdx` |
| Combobox | `/components/combobox` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ContentCard | `/components/content-card` | `showcase/src/docs/components/ContentCard.mdx` | `mdx` |
| ContentItem | `/components/content-item` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ContentMedia | `/components/content-media` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ContentRow | `/components/content-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ContentText | `/components/content-text` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ContextMenu | `/components/context-menu` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CopyButton | `/components/copy-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Dialog | `/components/dialog` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DividerLabel | `/components/divider-label` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocFrontmatter | `/components/doc-frontmatter` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocPage | `/components/doc-page` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsToc | `/components/docs-toc` | `showcase/src/docs/components/DocsToc.mdx` | `mdx` |
| Dropdown | `/components/dropdown` | `showcase/src/docs/components/Dropdown.mdx` | `mdx` |
| DropdownStepper | `/components/dropdown-stepper` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DropdownTagFilter | `/components/dropdown-tag-filter` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EmblaNav | `/components/embla-nav` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EmptyState | `/components/empty-state` | `showcase/src/docs/components/EmptyState.mdx` | `mdx` |
| EyedropPick | `/components/eyedrop-pick` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FieldPair | `/components/field-pair` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FieldRow | `/components/field-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FolderCard | `/components/folder-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FullscreenOverlay | `/components/fullscreen-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Header | `/components/header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ImageBlock | `/components/image-block` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| IndexRow | `/components/index-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| InlineAddRow | `/components/inline-add-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| InputMode | `/components/input-mode` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| InspectorRail | `/components/inspector-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| KindPreview | `/components/kind-preview` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Knob | `/components/knob` | `showcase/src/docs/components/Knob.mdx` | `mdx` |
| LabeledControl | `/components/labeled-control` | `showcase/src/docs/components/LabeledControl.mdx` | `mdx` |
| LayerRow | `/components/layer-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LinkAddRow | `/components/link-add-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LoaderOverlay | `/components/loader-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MediaPlayer | `/components/media-player` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MediaTile | `/components/media-tile` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Menu | `/components/menu` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuDatePicker | `/components/menu-date-picker` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuDivider | `/components/menu-divider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuDropdownDivider | `/components/menu-dropdown-divider` | `showcase/src/docs/components/MenuDropdownDivider.mdx` | `mdx` |
| MenuDropdownItem | `/components/menu-dropdown-item` | `showcase/src/docs/components/MenuDropdownItem.mdx` | `mdx` |
| MenuDropdownNest | `/components/menu-dropdown-nest` | `showcase/src/docs/components/MenuDropdownNest.mdx` | `mdx` |
| MenuFilter | `/components/menu-filter` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuFloat | `/components/menu-float` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuFloatRows | `/components/menu-float-rows` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuFlyout | `/components/menu-flyout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuFolio | `/components/menu-folio` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuHead | `/components/menu-head` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuItem | `/components/menu-item` | `showcase/src/docs/components/MenuItem.mdx` | `mdx` |
| MenuKolbox | `/components/menu-kolbox` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuLabel | `/components/menu-label` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuList | `/components/menu-list` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuMore | `/components/menu-more` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuPanel | `/components/menu-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuRow | `/components/menu-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuScroll | `/components/menu-scroll` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuTrigger | `/components/menu-trigger` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileActionsPill | `/components/mobile-actions-pill` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileAnnouncementCard | `/components/mobile-announcement-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileFileCard | `/components/mobile-file-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileFileRow | `/components/mobile-file-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileLargeTitle | `/components/mobile-large-title` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileNotification | `/components/mobile-notification` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModalDialog | `/components/modal-dialog` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModalHeader | `/components/modal-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModalProvider | `/components/modal-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModalShell | `/components/modal-shell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MultiSelect | `/components/multi-select` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| NavRow | `/components/nav-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OptionRow | `/components/option-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PageControls | `/components/page-controls` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PageHeader | `/components/page-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PaletteHarmonyWheel | `/components/palette-harmony-wheel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ParamBindDot | `/components/param-bind-dot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PasswordInput | `/components/password-input` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PlaybackBar | `/components/playback-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ProfileCard | `/components/profile-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PropertyInput | `/components/property-input` | `showcase/src/docs/components/PropertyInput.mdx` | `mdx` |
| QuantityInput | `/components/quantity-input` | `showcase/src/docs/components/QuantityInput.mdx` | `mdx` |
| QuickLookFrame | `/components/quick-look-frame` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailFloat | `/components/rail-float` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailHeader | `/components/rail-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ReadingChapterNav | `/components/reading-chapter-nav` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ReadingHighlight | `/components/reading-highlight` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ReadingNotes | `/components/reading-notes` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ReadingSettings | `/components/reading-settings` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RowMenuButton | `/components/row-menu-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SearchInput | `/components/search-input` | `showcase/src/docs/components/SearchInput.mdx` | `mdx` |
| SectionCardItem | `/components/section-card-item` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SectionText | `/components/section-text` | `showcase/src/docs/components/SectionText.mdx` | `mdx` |
| SegmentedToggle | `/components/segmented-toggle` | `showcase/src/docs/components/SegmentedToggle.mdx` | `mdx` |
| SettingsFieldMap | `/components/settings-field-map` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsGrid | `/components/settings-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsLights | `/components/settings-lights` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsPoint | `/components/settings-point` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsRamp | `/components/settings-ramp` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsRampHead | `/components/settings-ramp-head` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShapeDropdown | `/components/shape-dropdown` | `showcase/src/docs/components/ShapeDropdown.mdx` | `mdx` |
| Slider | `/components/slider` | `showcase/src/docs/components/Slider.mdx` | `mdx` |
| SliderStops | `/components/slider-stops` | `showcase/src/docs/components/SliderStops.mdx` | `mdx` |
| SortControls | `/components/sort-controls` | `showcase/src/docs/components/SortControls.mdx` | `mdx` |
| SpecList | `/components/spec-list` | `showcase/src/docs/components/SpecList.mdx` | `mdx` |
| SplitToolButton | `/components/split-tool-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StatusChip | `/components/status-chip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StepList | `/components/step-list` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Stepper | `/components/stepper` | `showcase/src/docs/components/Stepper.mdx` | `mdx` |
| SwatchCaption | `/components/swatch-caption` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SwatchControls | `/components/swatch-controls` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SwatchGrid | `/components/swatch-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SwatchStack | `/components/swatch-stack` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SwatchTile | `/components/swatch-tile` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TabChips | `/components/tab-chips` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TableColumnSummary | `/components/table-column-summary` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TabsDocument | `/components/tabs-document` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TabsRow | `/components/tabs-row` | `showcase/src/docs/components/TabsRow.mdx` | `mdx` |
| TaskRow | `/components/task-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TiltBento | `/components/tilt-bento` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Toast | `/components/toast` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ToastHost | `/components/toast-host` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TocRow | `/components/toc-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ToolRailSlot | `/components/tool-rail-slot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TreeRow | `/components/tree-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TypeTester | `/components/type-tester` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| VariantsControl | `/components/variants-control` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| VideoBlock | `/components/video-block` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| VideoTile | `/components/video-tile` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Organisms · 175

| Page | Path | Source | Render |
|---|---|---|---|
| AddLayerButton | `/components/add-layer-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AlphaStrip | `/components/alpha-strip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AppItemMenuProvider | `/components/app-item-menu-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CalendarDay | `/components/calendar-day` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CalendarMonth | `/components/calendar-month` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CalendarTimeline | `/components/calendar-timeline` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CalendarWeek | `/components/calendar-week` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Canvas | `/components/canvas` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CanvasEditor | `/components/canvas-editor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CanvasFrame | `/components/canvas-frame` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CanvasGuides | `/components/canvas-guides` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CanvasRuler | `/components/canvas-ruler` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CanvasStudio | `/components/canvas-studio` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CanvasZoomContext | `/components/canvas-zoom-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CategoryScreen | `/components/category-screen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CollectionTable | `/components/collection-table` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ColorPickerPopover | `/components/color-picker-popover` | `showcase/src/docs/components/ColorPickerPopover.mdx` | `mdx` |
| ColumnBrowser | `/components/column-browser` | `showcase/src/docs/components/ColumnBrowser.mdx` | `mdx` |
| CommandOverlay | `/components/command-overlay` | `showcase/src/docs/components/CommandOverlay.mdx` | `mdx` |
| CompareGrid | `/components/compare-grid` | `showcase/src/docs/components/CompareGrid.mdx` | `mdx` |
| ContentCollection | `/components/content-collection` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ContentFilters | `/components/content-filters` | `showcase/src/docs/components/ContentFilters.mdx` | `mdx` |
| ControlSection | `/components/control-section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CtaGlobal | `/components/cta-global` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CurveEditor | `/components/curve-editor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DeckSections | `/components/deck-sections` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocumentEditor | `/components/document-editor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EditBar | `/components/edit-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EffectBody | `/components/effect-body` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EffectChips | `/components/effect-chips` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EffectScreen | `/components/effect-screen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EffectSourceCard | `/components/effect-source-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EndPointSelect | `/components/end-point-select` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EntryScreen | `/components/entry-screen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FeaturedCarousel | `/components/featured-carousel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FeaturesCardSection | `/components/features-card-section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FeatureSplit | `/components/feature-split` | `showcase/src/docs/components/FeatureSplit.mdx` | `mdx` |
| FileQuickLook | `/components/file-quick-look` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FileTable | `/components/file-table` | `showcase/src/docs/components/FileTable.mdx` | `mdx` |
| FindBar | `/components/find-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FontBar | `/components/font-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FontWindow | `/components/font-window` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FullBleedHero | `/components/full-bleed-hero` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GalleryCarousel | `/components/gallery-carousel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GrowthLineStage | `/components/growth-line-stage` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| HomeRail | `/components/home-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| HueStrip | `/components/hue-strip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| InspectorSection | `/components/inspector-section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Kanban | `/components/kanban` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| KineticPanel | `/components/kinetic-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LabeledControlSection | `/components/labeled-control-section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LayerStack | `/components/layer-stack` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LeftRail | `/components/left-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LineSwellSettings | `/components/line-swell-settings` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MediaInspector | `/components/media-inspector` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MediaLibrary | `/components/media-library` | `showcase/src/docs/components/MediaLibrary.mdx` | `mdx` |
| MediaLibraryExplorer | `/components/media-library-explorer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MediaLibraryProvider | `/components/media-library-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MediaPicker | `/components/media-picker` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MediaTileGallery | `/components/media-tile-gallery` | `showcase/src/docs/components/MediaTileGallery.mdx` | `mdx` |
| MediaViewer | `/components/media-viewer` | `showcase/src/docs/components/MediaViewer.mdx` | `mdx` |
| ModalColorModes | `/components/modal-color-modes` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModalRollScopes | `/components/modal-roll-scopes` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MotionWindow | `/components/motion-window` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| NavRail | `/components/nav-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| NewsletterBand | `/components/newsletter-band` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PaletteBody | `/components/palette-body` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PanZoomViewport | `/components/pan-zoom-viewport` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PathNodeOverlay | `/components/path-node-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverEffect | `/components/popover-effect` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverPaint | `/components/popover-paint` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverSolid | `/components/popover-solid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverStroke | `/components/popover-stroke` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverStyles | `/components/popover-styles` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverTypeSettings | `/components/popover-type-settings` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PresentChrome | `/components/present-chrome` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PresentFrame | `/components/present-frame` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Rail | `/components/rail` | `showcase/src/docs/components/Rail.mdx` | `mdx` |
| RailAct | `/components/rail-act` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailActions | `/components/rail-actions` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailAlignment | `/components/rail-alignment` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailAppearance | `/components/rail-appearance` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailCameraPoses | `/components/rail-camera-poses` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailDim | `/components/rail-dim` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailEffectRow | `/components/rail-effect-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailField | `/components/rail-field` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailFieldMode | `/components/rail-field-mode` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailFile | `/components/rail-file` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailFind | `/components/rail-find` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailFoot | `/components/rail-foot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailForms | `/components/rail-forms` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailHeadAct | `/components/rail-head-act` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailHeaderActions | `/components/rail-header-actions` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailHeadSplit | `/components/rail-head-split` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailHint | `/components/rail-hint` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailLayout | `/components/rail-layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailModules | `/components/rail-modules` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailNav | `/components/rail-nav` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailPaintField | `/components/rail-paint-field` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailPill | `/components/rail-pill` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailPosition | `/components/rail-position` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailRack | `/components/rail-rack` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailRandomiser | `/components/rail-randomiser` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailRecipe | `/components/rail-recipe` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailRow | `/components/rail-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailSchema | `/components/rail-schema` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailSection | `/components/rail-section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailSizeRow | `/components/rail-size-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailStrokeLine | `/components/rail-stroke-line` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailSwitcher | `/components/rail-switcher` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailTabs | `/components/rail-tabs` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailTweaks | `/components/rail-tweaks` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RecordManager | `/components/record-manager` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ResizeHandle | `/components/resize-handle` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SBSquare | `/components/sbsquare` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SearchPopover | `/components/search-popover` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Section | `/components/section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SectionCards | `/components/section-cards` | `showcase/src/docs/components/SectionCards.mdx` | `mdx` |
| SectionCta | `/components/section-cta` | `showcase/src/docs/components/SectionCta.mdx` | `mdx` |
| SectionFaq | `/components/section-faq` | `showcase/src/docs/components/SectionFaq.mdx` | `mdx` |
| SectionHero | `/components/section-hero` | `showcase/src/docs/components/SectionHero.mdx` | `mdx` |
| SectionNewsletter | `/components/section-newsletter` | `showcase/src/docs/components/SectionNewsletter.mdx` | `mdx` |
| SectionSplit | `/components/section-split` | `showcase/src/docs/components/SectionSplit.mdx` | `mdx` |
| SettingsChipRow | `/components/settings-chip-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsChoice | `/components/settings-choice` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsDisclosure | `/components/settings-disclosure` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsFooter | `/components/settings-footer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsMulti | `/components/settings-multi` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsPanel | `/components/settings-panel` | `showcase/src/docs/components/SettingsPanel.mdx` | `mdx` |
| SettingsRow | `/components/settings-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsSections | `/components/settings-sections` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsSwitch | `/components/settings-switch` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellDrawer | `/components/shell-drawer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellSearchOverlay | `/components/shell-search-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShortcutsOverlay | `/components/shortcuts-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SortableGrid | `/components/sortable-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SourceScreen | `/components/source-screen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SpectrumControls | `/components/spectrum-controls` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SpectrumGrid | `/components/spectrum-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StackCards | `/components/stack-cards` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StatusBar | `/components/status-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StepPicker | `/components/step-picker` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StrokePanel | `/components/stroke-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SwitcherTools | `/components/switcher-tools` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Table | `/components/table` | `showcase/src/docs/components/Table.mdx` | `mdx` |
| TemplateWindow | `/components/template-window` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TimelineDock | `/components/timeline-dock` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TimeSet | `/components/time-set` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TransformationsPanel | `/components/transformations-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TunerScreenChrome | `/components/tuner-screen-chrome` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TypeInfoLetter | `/components/type-info-letter` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TypeInfoSelection | `/components/type-info-selection` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TypeScreenChrome | `/components/type-screen-chrome` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WheelTriangle | `/components/wheel-triangle` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowAssets | `/components/window-assets` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowBaking | `/components/window-baking` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowBatchExport | `/components/window-batch-export` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowColor | `/components/window-color` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowColorModes | `/components/window-color-modes` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowExport | `/components/window-export` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowExportFrame | `/components/window-export-frame` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowFile | `/components/window-file` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowFrame | `/components/window-frame` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowGenerator | `/components/window-generator` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowHistory | `/components/window-history` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowLayerEffects | `/components/window-layer-effects` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowLineSwell | `/components/window-line-swell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowNavigator | `/components/window-navigator` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowNewSlide | `/components/window-new-slide` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowOutput | `/components/window-output` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowPane | `/components/window-pane` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowSaveAs | `/components/window-save-as` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowStroke | `/components/window-stroke` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowSwatches | `/components/window-swatches` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowVersions | `/components/window-versions` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Hooks · 1

| Page | Path | Source | Render |
|---|---|---|---|
| RailSlotProvider | `/components/rail-slot-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Chess · 24

| Page | Path | Source | Render |
|---|---|---|---|
| AlternativeControlsMock | `/components/alternative-controls-mock` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessAnalysisLayout | `/components/chess-analysis-layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessAutopsyRow | `/components/chess-autopsy-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessBoard | `/components/chess-board` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessBoardFullscreen | `/components/chess-board-fullscreen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessBoardWithControls | `/components/chess-board-with-controls` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessBoardWithSidebar | `/components/chess-board-with-sidebar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessClock | `/components/chess-clock` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessControlsProvider | `/components/chess-controls-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessEval | `/components/chess-eval` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessHero | `/components/chess-hero` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessOpeningStrip | `/components/chess-opening-strip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessPiece | `/components/chess-piece` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessReviewSummary | `/components/chess-review-summary` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChessSidebar | `/components/chess-sidebar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GameArchiveTable | `/components/game-archive-table` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GamePaste | `/components/game-paste` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GamePicker | `/components/game-picker` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MaterialSummary | `/components/material-summary` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| NotationPanel | `/components/notation-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PiecePalette | `/components/piece-palette` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PlaybackControls | `/components/playback-controls` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SetupPanel | `/components/setup-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| VariationTree | `/components/variation-tree` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Component · 33

| Page | Path | Source | Render |
|---|---|---|---|
| AsciiCursor | `/components/ascii-cursor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AssetGrid | `/components/asset-grid` | `showcase/src/docs/components/AssetGrid.mdx` | `mdx` |
| AssetPlaceholder | `/components/asset-placeholder` | `showcase/src/docs/components/AssetPlaceholder.mdx` | `mdx` |
| BackgroundVideo | `/components/background-video` | `showcase/src/docs/components/BackgroundVideo.mdx` | `mdx` |
| CropOverlay | `/components/crop-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CurveOverlay | `/components/curve-overlay` | `showcase/src/docs/components/CurveOverlay.mdx` | `mdx` |
| EditorShell | `/components/editor-shell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ErrorBoundary | `/components/error-boundary` | `showcase/src/docs/components/ErrorBoundary.mdx` | `mdx` |
| ExitPreview | `/components/exit-preview` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FlipCard | `/components/flip-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Graphic | `/components/graphic` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| InTooltip | `/components/in-tooltip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| InTooltipKolbox | `/components/in-tooltip-kolbox` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| KolboxShell | `/components/kolbox-shell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MastheadContext | `/components/masthead-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OverlayCropChip | `/components/overlay-crop-chip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OverlayGlassPanel | `/components/overlay-glass-panel` | `showcase/src/docs/components/OverlayGlassPanel.mdx` | `mdx` |
| OverlayGradientHandles | `/components/overlay-gradient-handles` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OverlayKineticElement | `/components/overlay-kinetic-element` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OverlayLetterTool | `/components/overlay-letter-tool` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OverlayLineSwell | `/components/overlay-line-swell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OverlayShapeHandles | `/components/overlay-shape-handles` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| OverlaySoftforms | `/components/overlay-softforms` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PanelShell | `/components/panel-shell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverLayer | `/components/popover-layer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PopoverPanel | `/components/popover-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ProsePreview | `/components/prose-preview` | `showcase/src/docs/components/ProsePreview.mdx` | `mdx` |
| RailResize | `/components/rail-resize` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailResizeSplit | `/components/rail-resize-split` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SelectionOverlay | `/components/selection-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TiltCard | `/components/tilt-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Tooltip | `/components/tooltip` | `showcase/src/docs/components/Tooltip.mdx` | `mdx` |
| TransparentX | `/components/transparent-x` | `showcase/src/docs/components/TransparentX.mdx` | `mdx` |

### Content · 9

| Page | Path | Source | Render |
|---|---|---|---|
| ArticleHeader | `/components/article-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AuthorLine | `/components/author-line` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ParallaxShelf | `/components/parallax-shelf` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PortableTextRenderer | `/components/portable-text-renderer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShareButtons | `/components/share-buttons` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SourcesReferences | `/components/sources-references` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StackHero | `/components/stack-hero` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StickyNavCard | `/components/sticky-nav-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WorkViewToggle | `/components/work-view-toggle` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Dashboards · 52

| Page | Path | Source | Render |
|---|---|---|---|
| Behaviours | `/components/behaviours` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CalendarHeatmap | `/components/calendar-heatmap` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CalendarIcon | `/components/calendar-icon` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CalendarScale | `/components/calendar-scale` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Candlestick | `/components/candlestick` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CaptureCard | `/components/capture-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Card | `/components/card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChangeBadge | `/components/change-badge` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChartHead | `/components/chart-head` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ChartWithLegend | `/components/chart-with-legend` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ColorKey | `/components/color-key` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ContinueCard | `/components/continue-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashAlertCard | `/components/dash-alert-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashboardGrid | `/components/dashboard-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashChartCard | `/components/dash-chart-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashFeaturedCard | `/components/dash-featured-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashListCard | `/components/dash-list-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashMetricCard | `/components/dash-metric-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashSlotCard | `/components/dash-slot-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashStackedBarCard | `/components/dash-stacked-bar-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashTableCard | `/components/dash-table-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DashTooltip | `/components/dash-tooltip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DeltaBadge | `/components/delta-badge` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DetailsOverlay | `/components/details-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DonutChart | `/components/donut-chart` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FunnelChart | `/components/funnel-chart` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GoalsTable | `/components/goals-table` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| GridCard | `/components/grid-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Heatmap | `/components/heatmap` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Histogram | `/components/histogram` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| JourneyExplorer | `/components/journey-explorer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| KanbanColumn | `/components/kanban-column` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Legend | `/components/legend` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LineChart | `/components/line-chart` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LiveCard | `/components/live-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MetricsDashboard | `/components/metrics-dashboard` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MetricTiles | `/components/metric-tiles` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ProjectCard | `/components/project-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ProportionBar | `/components/proportion-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RankedList | `/components/ranked-list` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RecordsTable | `/components/records-table` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScatterPlot | `/components/scatter-plot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SectionHead | `/components/section-head` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SegmentBar | `/components/segment-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SourceCard | `/components/source-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Sparkline | `/components/sparkline` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StatTiles | `/components/stat-tiles` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TaskCard | `/components/task-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TopStats | `/components/top-stats` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TrendChart | `/components/trend-chart` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WeeklyBars | `/components/weekly-bars` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WorldMap | `/components/world-map` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Folio · 4

| Page | Path | Source | Render |
|---|---|---|---|
| CommandPalette | `/components/command-palette` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Folio | `/components/folio` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Rich | `/components/rich` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ToolRow | `/components/tool-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Framework · 30

| Page | Path | Source | Render |
|---|---|---|---|
| CategoryPage | `/components/category-page` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CursorOverlay | `/components/cursor-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CursorProvider | `/components/cursor-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CursorTrail | `/components/cursor-trail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocumentHeader | `/components/document-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocumentIndex | `/components/document-index` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| IndexCard | `/components/index-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Layout | `/components/layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LinkPreview | `/components/link-preview` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MarkdownBody | `/components/markdown-body` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MarkdownPage | `/components/markdown-page` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PageHero | `/components/page-hero` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PageLayout | `/components/page-layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PageSection | `/components/page-section` | `showcase/src/docs/components/PageSection.mdx` | `mdx` |
| PortalFooter | `/components/portal-footer` | `showcase/src/docs/components/PortalFooter.mdx` | `mdx` |
| RouteLoader | `/components/route-loader` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScrollToTop | `/components/scroll-to-top` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellHeader | `/components/shell-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellTocCollapsedContext | `/components/shell-toc-collapsed-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellTocContext | `/components/shell-toc-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SideNav | `/components/side-nav` | `showcase/src/docs/components/SideNav.mdx` | `mdx` |
| SiteHero | `/components/site-hero` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SiteLayout | `/components/site-layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SubPageHero | `/components/sub-page-hero` | `showcase/src/docs/components/SubPageHero.mdx` | `mdx` |
| TakeoverMenu | `/components/takeover-menu` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ThemeToggle | `/components/theme-toggle` | `showcase/src/docs/components/ThemeToggle.mdx` | `mdx` |
| WebsiteFooter | `/components/website-footer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WebsiteLayout | `/components/website-layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WebsiteNavbar | `/components/website-navbar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WorkViewProvider | `/components/work-view-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Growth · 1

| Page | Path | Source | Render |
|---|---|---|---|
| Growth | `/components/growth` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Hardware · 93

| Page | Path | Source | Render |
|---|---|---|---|
| ChannelStrip | `/components/channel-strip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EnvelopeGenerator | `/components/envelope-generator` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EnvelopeModeToggle | `/components/envelope-mode-toggle` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Fader | `/components/fader` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FlipCard | `/components/flip-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FlipToggle | `/components/flip-toggle` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| IconButton | `/components/icon-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| IconButtonSelect | `/components/icon-button-select` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| JackSocket | `/components/jack-socket` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Knob | `/components/knob` | `showcase/src/docs/components/Knob.mdx` | `mdx` |
| KnobCv | `/components/knob-cv` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LabeledJack | `/components/labeled-jack` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| LED | `/components/led` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Modulatable | `/components/modulatable` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleAttenuator | `/components/module-attenuator` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleClock | `/components/module-clock` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleClockDivider | `/components/module-clock-divider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleColorizer | `/components/module-colorizer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleComparator | `/components/module-comparator` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleConsole | `/components/module-console` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleConstant | `/components/module-constant` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleControls | `/components/module-controls` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleDelay | `/components/module-delay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleDither | `/components/module-dither` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleEnvelope | `/components/module-envelope` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleExpression | `/components/module-expression` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleFilter | `/components/module-filter` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleFrame | `/components/module-frame` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleGenHifi | `/components/module-gen-hifi` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleGenLofi | `/components/module-gen-lofi` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleHeader | `/components/module-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleJacks | `/components/module-jacks` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleJoystick | `/components/module-joystick` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleKaleidoscope | `/components/module-kaleidoscope` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleLayout | `/components/module-layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleLFO | `/components/module-lfo` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleLife | `/components/module-life` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleLineGen | `/components/module-line-gen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleLogic | `/components/module-logic` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleMagneto | `/components/module-magneto` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleMaths | `/components/module-maths` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleMixer | `/components/module-mixer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleModulatorGen | `/components/module-modulator-gen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleMonitor | `/components/module-monitor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleMult | `/components/module-mult` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleNoise | `/components/module-noise` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleOscilloscope | `/components/module-oscilloscope` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleOutput | `/components/module-output` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModulePatch | `/components/module-patch` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModulePen | `/components/module-pen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModulePerf | `/components/module-perf` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModulePower | `/components/module-power` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleQuadVCA | `/components/module-quad-vca` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleQuantizer | `/components/module-quantizer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRadialGen | `/components/module-radial-gen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRamp | `/components/module-ramp` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRaster | `/components/module-raster` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRecorder | `/components/module-recorder` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleReverb | `/components/module-reverb` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRGBOscillator | `/components/module-rgboscillator` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRingMod | `/components/module-ring-mod` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRow | `/components/module-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleRuttEtra | `/components/module-rutt-etra` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleS2V | `/components/module-s2-v` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleSampleHold | `/components/module-sample-hold` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleScaleOffset | `/components/module-scale-offset` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleScope | `/components/module-scope` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleSequencer | `/components/module-sequencer` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleSlitEcho | `/components/module-slit-echo` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleSMX3 | `/components/module-smx3` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleSVG | `/components/module-svg` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleSwitch | `/components/module-switch` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleTransform | `/components/module-transform` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleV2S | `/components/module-v2-s` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleVCA | `/components/module-vca` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleWaveform | `/components/module-waveform` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleWaveshaper | `/components/module-waveshaper` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleWindow | `/components/module-window` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ModuleWireframe | `/components/module-wireframe` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PanelLabel | `/components/panel-label` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ParamSheet | `/components/param-sheet` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PatchCableOverlay | `/components/patch-cable-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RackCase | `/components/rack-case` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RackRow | `/components/rack-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RackSlot | `/components/rack-slot` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RackSlotArrows | `/components/rack-slot-arrows` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RockerSwitch | `/components/rocker-switch` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Scrubber | `/components/scrubber` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SignalReference | `/components/signal-reference` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SignalScope | `/components/signal-scope` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SliderCv | `/components/slider-cv` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TimeStrip | `/components/time-strip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Toggle | `/components/toggle` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Icons · 2

| Page | Path | Source | Render |
|---|---|---|---|
| Icon | `/components/icon` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| IconLoader | `/components/icon-loader` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Notes · 4

| Page | Path | Source | Render |
|---|---|---|---|
| NoteEditor | `/components/note-editor` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Notes | `/components/notes` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| NotesCatalog | `/components/notes-catalog` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| NoteThumb | `/components/note-thumb` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Shell · 70

| Page | Path | Source | Render |
|---|---|---|---|
| AccountForm | `/components/account-form` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AppCarousel | `/components/app-carousel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AppFloatNav | `/components/app-float-nav` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AppHub | `/components/app-hub` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AppLanding | `/components/app-landing` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AppShell | `/components/app-shell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| AppStudio | `/components/app-studio` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CatalogFile | `/components/catalog-file` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CatalogGrid | `/components/catalog-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CatalogHome | `/components/catalog-home` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CatalogLibrary | `/components/catalog-library` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| CatalogPage | `/components/catalog-page` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DeckScreenChrome | `/components/deck-screen-chrome` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DemoBar | `/components/demo-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsCards | `/components/docs-cards` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsCopyPage | `/components/docs-copy-page` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsHome | `/components/docs-home` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsRail | `/components/docs-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsSearchField | `/components/docs-search-field` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsTopRail | `/components/docs-top-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocumentCapsule | `/components/document-capsule` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| EditorRightRail | `/components/editor-right-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FloatActionMenu | `/components/float-action-menu` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| FooterStrip | `/components/footer-strip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| HomePhone | `/components/home-phone` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| HubDev | `/components/hub-dev` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| HubHome | `/components/hub-home` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| HubSettings | `/components/hub-settings` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| HubSettingsRail | `/components/hub-settings-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MenuBar | `/components/menu-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileNavBar | `/components/mobile-nav-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileScreen | `/components/mobile-screen` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| MobileSettingsRow | `/components/mobile-settings-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| NavHiddenContext | `/components/nav-hidden-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PageBleed | `/components/page-bleed` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PageShell | `/components/page-shell` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PanelsRestore | `/components/panels-restore` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PeriodNav | `/components/period-nav` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailFlyout | `/components/rail-flyout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailPillRight | `/components/rail-pill-right` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailTop | `/components/rail-top` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailTrigger | `/components/rail-trigger` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ReaderPage | `/components/reader-page` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RightRailTop | `/components/right-rail-top` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SceneBreadcrumb | `/components/scene-breadcrumb` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScreenActivity | `/components/screen-activity` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScreenFile | `/components/screen-file` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScreenLanding | `/components/screen-landing` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScreenLogIn | `/components/screen-log-in` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScreenMirror | `/components/screen-mirror` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScreenSearch | `/components/screen-search` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ScreenSettings | `/components/screen-settings` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SelectionMeasure | `/components/selection-measure` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsAccount | `/components/settings-account` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsColophon | `/components/settings-colophon` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsLinks | `/components/settings-links` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsScaffold | `/components/settings-scaffold` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsShortcuts | `/components/settings-shortcuts` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SettingsToggleContext | `/components/settings-toggle-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StudioCreate | `/components/studio-create` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StudioCreateAction | `/components/studio-create-action` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| StudioDetail | `/components/studio-detail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TabStrip | `/components/tab-strip` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| Timecode | `/components/timecode` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ToolRail | `/components/tool-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TopControlsBar | `/components/top-controls-bar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TouchDeviceOverlay | `/components/touch-device-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WalkthroughPanel | `/components/walkthrough-panel` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| WindowSignIn | `/components/window-sign-in` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ZoomReadout | `/components/zoom-readout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Store · 4

| Page | Path | Source | Render |
|---|---|---|---|
| DiagonalMarqueeRiver | `/components/diagonal-marquee-river` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PriceDisplay | `/components/price-display` | `showcase/src/docs/components/PriceDisplay.mdx` | `mdx` |
| PrintBuyButton | `/components/print-buy-button` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| PrintsGrid | `/components/prints-grid` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

### Workshop · 32

| Page | Path | Source | Render |
|---|---|---|---|
| DocFigure | `/components/doc-figure` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocHeader | `/components/doc-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsArticle | `/components/docs-article` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocSection | `/components/doc-section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsFrontmatter | `/components/docs-frontmatter` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocsHeader | `/components/docs-header` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocTable | `/components/doc-table` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| DocumentationReader | `/components/documentation-reader` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ExhibitCard | `/components/exhibit-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ExhibitLinkCard | `/components/exhibit-link-card` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ExhibitSidebar | `/components/exhibit-sidebar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailRow | `/components/rail-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RailSection | `/components/rail-section` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ResultRow | `/components/result-row` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| RightRail | `/components/right-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| SearchPage | `/components/search-page` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellContentWidthContext | `/components/shell-content-width-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellFullHeightContext | `/components/shell-full-height-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellLayout | `/components/shell-layout` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellNavCollapsedContext | `/components/shell-nav-collapsed-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellNavColumn | `/components/shell-nav-column` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellRail | `/components/shell-rail` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellRailModeContext | `/components/shell-rail-mode-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellSearchScopeContext | `/components/shell-search-scope-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellSidebar | `/components/shell-sidebar` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellTocCollapsedContext | `/components/shell-toc-collapsed-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| ShellTocContext | `/components/shell-toc-context` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TagGraph | `/components/tag-graph` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TagModeGate | `/components/tag-mode-gate` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TagModeOverlay | `/components/tag-mode-overlay` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TagModeProvider | `/components/tag-mode-provider` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |
| TagPath | `/components/tag-path` | `showcase/src/pages/ComponentPage.jsx (generated)` | `page` |

## OPERATIONS

repo machinery. Source root: `docs/operations`

### Category root

| Page | Path | Source | Render |
|---|---|---|---|
| Operations | `/documentation/operations-INDEX` | `docs/operations/INDEX.md` | `vault` |

### Release · `01-release`

| Page | Path | Source | Render |
|---|---|---|---|
| Release setup | `/documentation/01-setup` | `docs/operations/01-release/01-setup.md` | `vault` |
| Shipped packages | `/documentation/02-shipped-packages` | `docs/operations/01-release/02-shipped-packages.md` | `vault` |
| Release troubleshooting | `/documentation/03-troubleshooting` | `docs/operations/01-release/03-troubleshooting.md` | `vault` |
| Retirements | `/documentation/04-retirements` | `docs/operations/01-release/04-retirements.md` | `vault` |
| Release pipeline | `/documentation/01-release-INDEX` | `docs/operations/01-release/INDEX.md` | `vault` |

### Workbench · `02-workbench`

| Page | Path | Source | Render |
|---|---|---|---|
| Starting the workbench | `/documentation/01-starting` | `docs/operations/02-workbench/01-starting.md` | `vault` |
| Browsing components | `/documentation/02-browsing` | `docs/operations/02-workbench/02-browsing.md` | `vault` |
| Authoring stories | `/documentation/03-authoring` | `docs/operations/02-workbench/03-authoring.md` | `vault` |
| Using the workbench | `/documentation/02-workbench-INDEX` | `docs/operations/02-workbench/INDEX.md` | `vault` |

### Showcase · `03-showcase`

| Page | Path | Source | Render |
|---|---|---|---|
| Showcase recovery | `/documentation/01-recovery-roadmap` | `docs/operations/03-showcase/01-recovery-roadmap.md` | `vault` |
| Root causes | `/documentation/02-root-causes` | `docs/operations/03-showcase/02-root-causes.md` | `vault` |
| Audit findings | `/documentation/03-audit-findings` | `docs/operations/03-showcase/03-audit-findings.md` | `vault` |
| Surface rules | `/documentation/04-surface-rules` | `docs/operations/03-showcase/04-surface-rules.md` | `vault` |
| Names and homes audit | `/documentation/05-audit-names-and-homes` | `docs/operations/03-showcase/05-audit-names-and-homes.md` | `vault` |
| Component pages audit | `/documentation/06-audit-component-pages` | `docs/operations/03-showcase/06-audit-component-pages.md` | `vault` |
| Component pages | `/documentation/07-component-pages` | `docs/operations/03-showcase/07-component-pages.md` | `vault` |
| Showcase | `/documentation/03-showcase-INDEX` | `docs/operations/03-showcase/INDEX.md` | `vault` |

### Content pipeline · `04-content-pipeline`

| Page | Path | Source | Render |
|---|---|---|---|
| Content roots | `/documentation/01-sources` | `docs/operations/04-content-pipeline/01-sources.md` | `vault` |
| Categories, chapters, pages | `/documentation/02-taxonomy` | `docs/operations/04-content-pipeline/02-taxonomy.md` | `vault` |
| Nav manifest | `/documentation/03-manifest` | `docs/operations/04-content-pipeline/03-manifest.md` | `vault` |
| Conventions and gates | `/documentation/04-conventions` | `docs/operations/04-content-pipeline/04-conventions.md` | `vault` |
| Content-pipeline lookup | `/documentation/05-lookup` | `docs/operations/04-content-pipeline/05-lookup.md` | `vault` |
| The manifest tree | `/documentation/06-manifest-tree` | `docs/operations/04-content-pipeline/06-manifest-tree.md` | `vault` |
| Content pipeline | `/documentation/04-content-pipeline-INDEX` | `docs/operations/04-content-pipeline/INDEX.md` | `vault` |

### Reference graph · `05-reference-graph`

| Page | Path | Source | Render |
|---|---|---|---|
| Reference-graph pipeline | `/documentation/01-pipeline` | `docs/operations/05-reference-graph/01-pipeline.md` | `vault` |
| Star scale | `/documentation/02-scale` | `docs/operations/05-reference-graph/02-scale.md` | `vault` |
| Using the graph | `/documentation/03-using-it` | `docs/operations/05-reference-graph/03-using-it.md` | `vault` |
| Reference graph | `/documentation/05-reference-graph-INDEX` | `docs/operations/05-reference-graph/INDEX.md` | `vault` |

### Workflows · `06-workflows`

| Page | Path | Source | Render |
|---|---|---|---|
| Component workbench | `/documentation/01-component-workbench` | `docs/operations/06-workflows/01-component-workbench.md` | `vault` |
| Workbench tools | `/documentation/02-workbench-tools` | `docs/operations/06-workflows/02-workbench-tools.md` | `vault` |
| Composition layer | `/documentation/03-composition-layer` | `docs/operations/06-workflows/03-composition-layer.md` | `vault` |
| Token layer | `/documentation/04-tokens` | `docs/operations/06-workflows/04-tokens.md` | `vault` |
| Distribution models | `/documentation/05-distribution` | `docs/operations/06-workflows/05-distribution.md` | `vault` |
| Versioning & testing | `/documentation/06-versioning-testing` | `docs/operations/06-workflows/06-versioning-testing.md` | `vault` |
| Breakpoint testing | `/documentation/07-device-testing` | `docs/operations/06-workflows/07-device-testing.md` | `vault` |
| Design-system workflows | `/documentation/06-workflows-INDEX` | `docs/operations/06-workflows/INDEX.md` | `vault` |

### Apps tier · `07-apps-tier`

| Page | Path | Source | Render |
|---|---|---|---|
| Tier rules | `/documentation/01-tier-rules` | `docs/operations/07-apps-tier/01-tier-rules.md` | `vault` |
| Media app plan | `/documentation/02-media-app-plan` | `docs/operations/07-apps-tier/02-media-app-plan.md` | `vault` |
| Candidate apps | `/documentation/03-candidate-apps` | `docs/operations/07-apps-tier/03-candidate-apps.md` | `vault` |
| Stationery desk | `/documentation/04-stationery-desk` | `docs/operations/07-apps-tier/04-stationery-desk.md` | `vault` |
| Studio parity | `/documentation/05-studio-parity` | `docs/operations/07-apps-tier/05-studio-parity.md` | `vault` |
| Studio adoption | `/documentation/06-studio-adoption` | `docs/operations/07-apps-tier/06-studio-adoption.md` | `vault` |
| App dev with a local worker | `/documentation/07-app-dev-with-local-worker` | `docs/operations/07-apps-tier/07-app-dev-with-local-worker.md` | `vault` |
| Site adoption | `/documentation/08-site-adoption` | `docs/operations/07-apps-tier/08-site-adoption.md` | `vault` |
| App adoption | `/documentation/09-app-adoption` | `docs/operations/07-apps-tier/09-app-adoption.md` | `vault` |
| Save to home screen | `/documentation/10-save-to-home-screen` | `docs/operations/07-apps-tier/10-save-to-home-screen.md` | `vault` |
| Kolbox audit | `/documentation/11-kolbox-audit` | `docs/operations/07-apps-tier/11-kolbox-audit.md` | `vault` |
| Chess sitemap | `/documentation/12-chess-sitemap` | `docs/operations/07-apps-tier/12-chess-sitemap.md` | `vault` |
| Chess review, 2026-12-14 | `/documentation/13-chess-review` | `docs/operations/07-apps-tier/13-chess-review.md` | `vault` |
| Apps tier | `/documentation/07-apps-tier-INDEX` | `docs/operations/07-apps-tier/INDEX.md` | `vault` |

### Cloud sessions · `08-cloud-sessions`

| Page | Path | Source | Render |
|---|---|---|---|
| Authorship | `/documentation/01-authorship` | `docs/operations/08-cloud-sessions/01-authorship.md` | `vault` |
| Branch and handoff | `/documentation/02-branch-and-handoff` | `docs/operations/08-cloud-sessions/02-branch-and-handoff.md` | `vault` |
| Publishing | `/documentation/03-publishing` | `docs/operations/08-cloud-sessions/03-publishing.md` | `vault` |
| Cloud sessions | `/documentation/08-cloud-sessions-INDEX` | `docs/operations/08-cloud-sessions/INDEX.md` | `vault` |

### Phase log · `09-phase-log`

| Page | Path | Source | Render |
|---|---|---|---|
| Quarantine + readmit | `/documentation/2026-07-30-quarantine-and-readmit` | `docs/operations/09-phase-log/2026-07-30-quarantine-and-readmit.md` | `vault` |
| Gruvbox color matching | `/documentation/2026-08-01-gruvbox-color-matching` | `docs/operations/09-phase-log/2026-08-01-gruvbox-color-matching.md` | `vault` |
| Membership + previews | `/documentation/2026-08-09-membership-and-preview-contract` | `docs/operations/09-phase-log/2026-08-09-membership-and-preview-contract.md` | `vault` |
| App frame + curves | `/documentation/2026-09-27-app-frame-and-curves` | `docs/operations/09-phase-log/2026-09-27-app-frame-and-curves.md` | `vault` |
| Deconstruction roadmap | `/documentation/2026-09-27-deconstruction-roadmap` | `docs/operations/09-phase-log/2026-09-27-deconstruction-roadmap.md` | `vault` |
| Editor on KOL | `/documentation/2026-09-27-editor-ds-sync` | `docs/operations/09-phase-log/2026-09-27-editor-ds-sync.md` | `vault` |
| Editor inspector | `/documentation/2026-09-27-editor-inspector-rebuild` | `docs/operations/09-phase-log/2026-09-27-editor-inspector-rebuild.md` | `vault` |
| Showcase refinement | `/documentation/2026-09-28-showcase-refinement` | `docs/operations/09-phase-log/2026-09-28-showcase-refinement.md` | `vault` |
| Apps review | `/documentation/2026-09-29-apps-review` | `docs/operations/09-phase-log/2026-09-29-apps-review.md` | `vault` |
| Library taxonomy | `/documentation/2026-09-30-library-taxonomy` | `docs/operations/09-phase-log/2026-09-30-library-taxonomy.md` | `vault` |
| Phase log + audit | `/documentation/2026-09-30-phase-log-and-audit` | `docs/operations/09-phase-log/2026-09-30-phase-log-and-audit.md` | `vault` |
| Showcase build | `/documentation/2026-09-30-showcase-build` | `docs/operations/09-phase-log/2026-09-30-showcase-build.md` | `vault` |
| Showcase fixes | `/documentation/2026-09-30-showcase-fixes` | `docs/operations/09-phase-log/2026-09-30-showcase-fixes.md` | `vault` |
| Showcase review | `/documentation/2026-09-30-showcase-review` | `docs/operations/09-phase-log/2026-09-30-showcase-review.md` | `vault` |
| Review round two | `/documentation/2026-10-01-review-round-two` | `docs/operations/09-phase-log/2026-10-01-review-round-two.md` | `vault` |
| Question round | `/documentation/2026-10-02-question-round` | `docs/operations/09-phase-log/2026-10-02-question-round.md` | `vault` |
| Labs + generator | `/documentation/2026-10-05-labs-and-generator` | `docs/operations/09-phase-log/2026-10-05-labs-and-generator.md` | `vault` |
| Home + Library | `/documentation/2026-10-24-home-library-one-card` | `docs/operations/09-phase-log/2026-10-24-home-library-one-card.md` | `vault` |
| Site hub | `/documentation/2026-10-24-site-hub` | `docs/operations/09-phase-log/2026-10-24-site-hub.md` | `vault` |
| Document space | `/documentation/2026-10-28-document` | `docs/operations/09-phase-log/2026-10-28-document.md` | `vault` |
| Figma library | `/documentation/2026-10-31-figma-library` | `docs/operations/09-phase-log/2026-10-31-figma-library.md` | `vault` |
| Icon batch scan | `/documentation/2026-10-31-icon-batch-scan` | `docs/operations/09-phase-log/2026-10-31-icon-batch-scan.md` | `vault` |
| Metric rebuild | `/documentation/2026-10-31-metric-rebuild` | `docs/operations/09-phase-log/2026-10-31-metric-rebuild.md` | `vault` |
| Float file screens | `/documentation/2026-11-13-float-file-screens` | `docs/operations/09-phase-log/2026-11-13-float-file-screens.md` | `vault` |
| Fxr kolbox tickets | `/documentation/2026-11-28-fxr-tickets` | `docs/operations/09-phase-log/2026-11-28-fxr-tickets.md` | `vault` |
| Editor leaves | `/documentation/2026-11-29-editor-leaves` | `docs/operations/09-phase-log/2026-11-29-editor-leaves.md` | `vault` |
| Type in Figma | `/documentation/2026-12-04-type-in-figma` | `docs/operations/09-phase-log/2026-12-04-type-in-figma.md` | `vault` |
| Brand side leaves | `/documentation/2026-12-05-brand-side-leaves` | `docs/operations/09-phase-log/2026-12-05-brand-side-leaves.md` | `vault` |
| Closing plan | `/documentation/2026-12-05-closing-plan` | `docs/operations/09-phase-log/2026-12-05-closing-plan.md` | `vault` |
| Figma follows | `/documentation/2026-12-05-figma-follows-the-move` | `docs/operations/09-phase-log/2026-12-05-figma-follows-the-move.md` | `vault` |
| Folio in kolbox | `/documentation/2026-12-06-folio-in-kolbox` | `docs/operations/09-phase-log/2026-12-06-folio-in-kolbox.md` | `vault` |
| Media one build | `/documentation/2026-12-06-media-one-build` | `docs/operations/09-phase-log/2026-12-06-media-one-build.md` | `vault` |
| TG fonts woff2 | `/documentation/2026-12-06-tg-fonts-woff2` | `docs/operations/09-phase-log/2026-12-06-tg-fonts-woff2.md` | `vault` |
| Validate green | `/documentation/2026-12-06-validate-green` | `docs/operations/09-phase-log/2026-12-06-validate-green.md` | `vault` |
| Default on roles | `/documentation/2026-12-08-default-on-roles` | `docs/operations/09-phase-log/2026-12-08-default-on-roles.md` | `vault` |
| One control build | `/documentation/2026-12-08-one-build-per-control` | `docs/operations/09-phase-log/2026-12-08-one-build-per-control.md` | `vault` |
| Size tokens | `/documentation/2026-12-08-size-tokens` | `docs/operations/09-phase-log/2026-12-08-size-tokens.md` | `vault` |
| Folio home | `/documentation/2026-12-09-folio-home` | `docs/operations/09-phase-log/2026-12-09-folio-home.md` | `vault` |
| Settings window | `/documentation/2026-12-09-settings-window` | `docs/operations/09-phase-log/2026-12-09-settings-window.md` | `vault` |
| Checks that see | `/documentation/2026-12-13-checks-that-see` | `docs/operations/09-phase-log/2026-12-13-checks-that-see.md` | `vault` |
| Chess UI match | `/documentation/2026-12-13-chess-ui-match` | `docs/operations/09-phase-log/2026-12-13-chess-ui-match.md` | `vault` |
| Component families | `/documentation/2026-12-13-component-families` | `docs/operations/09-phase-log/2026-12-13-component-families.md` | `vault` |
| Effects and rails | `/documentation/2026-12-13-effects-page-and-rails` | `docs/operations/09-phase-log/2026-12-13-effects-page-and-rails.md` | `vault` |
| Family pages | `/documentation/2026-12-13-family-pages` | `docs/operations/09-phase-log/2026-12-13-family-pages.md` | `vault` |
| Kolbox light neutral | `/documentation/2026-12-13-kolbox-light-neutral` | `docs/operations/09-phase-log/2026-12-13-kolbox-light-neutral.md` | `vault` |
| No Style variants | `/documentation/2026-12-13-no-style-variants` | `docs/operations/09-phase-log/2026-12-13-no-style-variants.md` | `vault` |
| System tracker | `/documentation/2026-12-13-system-tracker` | `docs/operations/09-phase-log/2026-12-13-system-tracker.md` | `vault` |
| Tracker to green | `/documentation/2026-12-13-tracker-to-green` | `docs/operations/09-phase-log/2026-12-13-tracker-to-green.md` | `vault` |
| Chess on fxr | `/documentation/2026-12-14-chess-held-to-fxr` | `docs/operations/09-phase-log/2026-12-14-chess-held-to-fxr.md` | `vault` |
| Folio host pages | `/documentation/2026-12-15-folio-host-pages` | `docs/operations/09-phase-log/2026-12-15-folio-host-pages.md` | `vault` |
| Phase log | `/documentation/09-phase-log-INDEX` | `docs/operations/09-phase-log/INDEX.md` | `vault` |

### Figma · `10-figma`

| Page | Path | Source | Render |
|---|---|---|---|
| Figma file setup | `/documentation/01-file-setup` | `docs/operations/10-figma/01-file-setup.md` | `vault` |
| Figma issues to revisit | `/documentation/02-issues` | `docs/operations/10-figma/02-issues.md` | `vault` |
| Icon work | `/documentation/03-icon-work` | `docs/operations/10-figma/03-icon-work.md` | `vault` |
| Icon export | `/documentation/04-icon-export` | `docs/operations/10-figma/04-icon-export.md` | `vault` |
| Icon forms | `/documentation/05-icon-forms` | `docs/operations/10-figma/05-icon-forms.md` | `vault` |
| Page setup | `/documentation/06-page-setup` | `docs/operations/10-figma/06-page-setup.md` | `vault` |
| Support message, Media page session | `/documentation/07-support-message-media-page` | `docs/operations/10-figma/07-support-message-media-page.md` | `vault` |
| Figma | `/documentation/10-figma-INDEX` | `docs/operations/10-figma/INDEX.md` | `vault` |

### Development rules · `11-development-rules`

| Page | Path | Source | Render |
|---|---|---|---|
| No comments | `/documentation/01-no-comments` | `docs/operations/11-development-rules/01-no-comments.md` | `vault` |
| Linting scripts | `/documentation/02-linting-scripts` | `docs/operations/11-development-rules/02-linting-scripts.md` | `vault` |
| Rollout of the development rules | `/documentation/03-rollout` | `docs/operations/11-development-rules/03-rollout.md` | `vault` |
| Sources of the development rules | `/documentation/04-sources` | `docs/operations/11-development-rules/04-sources.md` | `vault` |
| Development rules | `/documentation/11-development-rules-INDEX` | `docs/operations/11-development-rules/INDEX.md` | `vault` |

### Archive · `12-archive`

| Page | Path | Source | Render |
|---|---|---|---|
| Archive ledger | `/documentation/01-archive-ledger` | `docs/operations/12-archive/01-archive-ledger.md` | `vault` |
| kol-ds-ui-retired-001-122-2026-12-03 | `/documentation/02-kol-ds-ui-retired-001-122-2026-12-03` | `docs/operations/12-archive/02-kol-ds-ui-retired-001-122-2026-12-03.md` | `vault` |
| Archive | `/documentation/12-archive-INDEX` | `docs/operations/12-archive/INDEX.md` | `vault` |

## TOOLS

routes the app serves — not a body of material, so not a category in the strict sense; listed because they occupy rail space. Source root: `—`

| Page | Path | Source | Render |
|---|---|---|---|
| Blocks | `/blocks` | `showcase/src/blocks/` | `page` |
| Sets | `/sets` | `showcase/src/sets/` | `page` |
| References | `/references` | `showcase/src/usage/*.json` | `page` |
| Quarantine | `/quarantine` | `showcase/src/pages/Quarantine.jsx` | `page` |
| Shell & Layout | `/docs/shell-and-layout` | `showcase/src/docs/shell-and-layout.mdx` | `mdx` |
| Menus | `/docs/menus` | `showcase/src/docs/menus.mdx` | `mdx` |
| Loaders | `/docs/loaders` | `showcase/src/docs/loaders.mdx` | `mdx` |
| Type roles | `/docs/type-roles` | `showcase/src/docs/type-roles.mdx` | `mdx` |

## Totals

| | |
|---|---|
| Categories | 4 |
| Pages | 965 |
