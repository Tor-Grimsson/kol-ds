---
title: Retire evidence — the audit's 129 candidates rechecked
date: 2026-12-09
plan: plan-2026-12-09-showcase-one-style-switch.md (W0 0.2)
related: audit-2026-12-09-component-pages.md
---

# Retire evidence — the audit's 129 candidates rechecked

Retire 81, keep 48. Nothing has moved; the retire list moves to `_local/retired/` on his one yes.

A use is an import or re-export of the name: from `@kolkrabbi/*` in the ten consumer repos, from anywhere in kol-ds-ui's packages, `apps/` and the showcase's own pages. Not a use: the component's own file and barrels, its preview, showcase sets, workbench stories, generated indexes, docs and comments. The 48 kept were missed by the first pass because they are imported under another name (`WindowColor as KolWindowColor`), re-exported, or used without a tag.

## Retire, by package (81)

### kol-component (35)

- CalendarDay (organisms)
- CalendarMonth (organisms)
- CalendarTimeline (organisms)
- CalendarWeek (organisms)
- CurveOverlay (utilities), shown only in `workbench/src/CurveOverlay.stories.jsx`
- FlyoutRow (molecules)
- FramedMediaBand (organisms), shown only in `workbench/src/FramedMediaBand.stories.jsx`
- FunctionPlot (atoms)
- KeyframeEditor (organisms)
- LiveDot (atoms)
- MediaGalleryModes (organisms)
- MediaLibraryProvider (organisms)
- NavDrawer (organisms)
- NoticeBanner (molecules)
- PanelsMenu (molecules)
- PasswordInput (molecules)
- ProsePreview (utilities), shown only in `workbench/src/ProsePreview.stories.jsx`
- QuadrantSync (utilities)
- ReadingActions (molecules)
- ReadingColumn (organisms)
- ReadingContents (organisms)
- ReadingContinue (molecules)
- ReadingOverview (organisms)
- ReadingPanel (organisms)
- RecordManager (organisms), shown only in `showcase/src/sets/record-manager-cms.jsx`
- SectionFooter (atoms)
- SizeChip (atoms)
- SummaryLine (molecules), shown only in `showcase/src/previews/ModalDialog.jsx`
- TaskRow (molecules)
- TextFold (molecules)
- Toast (molecules)
- ToggleBracket (atoms), shown only in `workbench/src/ToggleBracket.stories.jsx`
- ToolPalette (organisms)
- ValueField (atoms)
- WorkspaceSwitcher (molecules)

### kol-dashboards (17)

- AssetRow (molecules)
- Candlestick (molecules)
- CoverTile (molecules)
- DashSlotCard (molecules)
- FoldedHead (molecules)
- Histogram (molecules)
- KanbanColumn (molecules)
- Legend (atoms)
- LinkCard (molecules)
- LiveCard (molecules)
- NoteCard (molecules)
- PositionBlock (molecules)
- ProjectCard (molecules)
- ProportionBar (atoms)
- ScatterPlot (molecules)
- TaskCard (molecules)
- WeeklyBars (atoms)

### kol-shell (15)

- AccountFooter (molecules)
- CanvasHint (atoms)
- DataStatus (molecules)
- DocsSearchField (no tier)
- FooterStrip (molecules)
- GlobalActions (molecules)
- PeriodNav (molecules)
- ProgressDock (molecules)
- PropertyRail (organisms)
- RailDisplayControls (molecules)
- RailFlyout (molecules)
- ReaderBar (molecules)
- SelectionMeasure (atoms)
- StatusStrip (atoms)
- TopControlsBar (organisms)

### kol-workshop (4)

- ExhibitOverview (organisms)
- ExhibitPage (organisms)
- WorkshopDefaultRail (molecules)
- WorkshopRail (molecules)

### kol-chess (3)

- ChessBoardWithSidebar (organisms)
- ChessHero (organisms)
- VariationTree (molecules)

### kol-framework (3)

- PortalFooter (organisms), shown only in `workbench/src/PortalFooter.stories.jsx`
- WebsiteFooter (organisms)
- WebsiteNavbar (organisms)

### kol-store (2)

- PrintGridCardGsap (atoms)
- ProductDetailLayout (organisms), shown only in `showcase/src/sets/prints-store.jsx`

### kol-content (1)

- ScrollDriftGallery (organisms)

### kol-hardware (1)

- TimeStrip (organisms)

## Keep — used, with the first place found (48)

- AssetGrid (kol-component): `packages/folio/src/MarkdownBrandBook.jsx`
- Behaviours (kol-dashboards): `apps/metric/src/demo7/Behaviours.jsx`
- CanvasEditor (kol-component): `kol-fxr/src/editor/shell/Canvas.jsx`
- ChartWithLegend (kol-dashboards): `apps/metric/src/demo7/TopStats.jsx`
- ChessBoardFullscreen (kol-chess): `packages/chess/src/apparatus/ChessBoardWithSidebar.jsx`
- ColorKey (kol-dashboards): `apps/metric/src/demo7/Sections11.jsx`
- ColumnBrowser (kol-component): `packages/component/src/organisms/MediaLibraryPages.jsx`
- ConstructionForm (kol-component): `kol-fxr/src/pages/DevConstruction.jsx`
- DocFigure (kol-workshop): `showcase/src/pages/DocsTypeRoles.jsx`
- EditorRightRail (kol-shell): `kol-fxr/src/editor/ui/RightRail.jsx`
- ExhibitSidebar (kol-workshop): `packages/workshop/src/exhibit/useExhibitToc.js`
- GrowthLineStage (kol-component): `apps/layouts/src/studio/App.jsx`
- InTooltip (kol-component): `packages/component/src/atoms/Button.jsx`
- ModuleLayout (kol-hardware): `kol-fxr/src/monitor/modules/utility/ModuleLayout.jsx`
- PageControls (kol-component): `apps/layouts/src/site/research/ResearchPages.jsx`
- RailAlignment (kol-component): `kol-fxr/src/editor/shell/properties/Sections.jsx`
- RailAppearance (kol-component): `kol-fxr/src/editor/shell/properties/Sections.jsx`
- RailDim (kol-component): `kol-fxr/src/editor/shell/properties/parts.jsx`
- RailField (kol-component): `kol-fxr/src/editor/shell/properties/parts.jsx`
- RailFieldMode (kol-component): `kol-fxr/src/editor/shell/properties/parts.jsx`
- RailHeadAct (kol-component): `kol-fxr/src/editor/shell/properties/parts.jsx`
- RailHeadSplit (kol-component): `kol-fxr/src/editor/shell/properties/parts.jsx`
- RailHeaderActions (kol-component): `kol-fxr/src/editor/shell/properties/Sections.jsx`
- RailLayout (kol-component): `kol-fxr/src/editor/shell/properties/Sections.jsx`
- RailPosition (kol-component): `kol-fxr/src/editor/shell/properties/Sections.jsx`
- RailRecipe (kol-component): `kol-fxr/src/typelab/views/CodeEditor.jsx`
- RailSizeRow (kol-component): `kol-fxr/src/editor/shell/properties/Sections.jsx`
- RailStrokeLine (kol-component): `kol-fxr/src/editor/shell/properties/Sections.jsx`
- RailSwitcher (kol-component): `kol-fxr/src/editor/KolboxView.jsx`
- RecordsTable (kol-dashboards): `apps/metric/src/demo7/Sections11.jsx`
- SegmentBar (kol-dashboards): `apps/metric/src/demo7/Sections11.jsx`
- StickyNavCard (kol-content): `kol-website/apps/web/src/routes/StackArticle.jsx`
- StudioCreate (kol-shell): `kol-mirror/src/pages/CreatePage.jsx`
- TrendChart (kol-dashboards): `apps/metric/src/demo7/DemoSeven.jsx`
- TypeInfoLetter (kol-component): `kol-fxr/src/typelab/views/InfoBoxes.jsx`
- TypeInfoSelection (kol-component): `kol-fxr/src/typelab/views/InfoBoxes.jsx`
- VariantsControl (kol-component): `apps/layouts/src/App.jsx`
- WindowAssets (kol-component): `kol-fxr/src/editor/shell/windows/WindowAssets.jsx`
- WindowBatchExport (kol-component): `kol-fxr/src/editor/shell/windows/WindowBatchExport.jsx`
- WindowColor (kol-component): `kol-fxr/src/editor/shell/windows/WindowColor.jsx`
- WindowExport (kol-component): `kol-fxr/src/editor/shell/export/WindowExport.jsx`
- WindowFile (kol-component): `kol-fxr/src/editor/shell/windows/WindowFile.jsx`
- WindowHistory (kol-component): `kol-fxr/src/editor/shell/windows/WindowHistory.jsx`
- WindowLayerEffects (kol-component): `kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx`
- WindowNavigator (kol-component): `kol-fxr/src/editor/shell/windows/WindowNavigator.jsx`
- WindowOutput (kol-component): `kol-fxr/src/editor/shell/windows/WindowOutput.jsx`
- WindowStroke (kol-component): `kol-fxr/src/editor/shell/windows/WindowStroke.jsx`
- WindowSwatches (kol-component): `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx`
