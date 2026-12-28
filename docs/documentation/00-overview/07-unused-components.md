---
title: Unused components
type: audit
status: draft
created: 2026-12-13
updated: 2026-12-13
description: Components no app uses, by family
tags:
  - domain/showcase
  - domain/components
related:
  - "[[INDEX|overview]]"
  - "[[06-one-system|one system]]"
  - "[[../../operations/03-showcase/06-audit-component-pages|component pages audit]]"
---









# Unused components

Built by `node scripts/build-unused-page.mjs` from `scripts/data/usage/usage-index.json` and `scripts/data/nav/families.js`. Unused means no app writes it and no app reaches it through a component that draws it: **168 of 739** components. Every component you ruled on is listed with your decision, used or not; the rest are unused and not yet ruled. Pictures are the local showcase, Default and Kolbox, where one was taken.

| Family | Keep | Retire | Not ruled |
|---|---|---|---|
| Core | 3 | 0 | 65 |
| Editor | 0 | 0 | 8 |
| Type lab | 0 | 0 | 2 |
| Media | 1 | 0 | 3 |
| Timeline | 4 | 0 | 1 |
| Dashboard | 10 | 0 | 17 |
| Workbox | 14 | 0 | 1 |
| Reader | 0 | 0 | 2 |
| Website | 4 | 0 | 9 |
| Docs | 2 | 0 | 5 |
| Chess | 2 | 0 | 5 |
| Store | 0 | 0 | 2 |
| Hardware | 0 | 0 | 1 |
| Showcase | 10 | 0 | 8 |

## Core

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| CollectionTable | kol-component | Keep | none |  |  |
| PasswordInput | kol-component | Keep | none | ![[_assets/unused-components/password-input--default.png\|320]] | ![[_assets/unused-components/password-input--kolbox.png\|320]] |
| Toast | kol-component | Keep | through ToastHost | ![[_assets/unused-components/toast--default.png\|320]] | ![[_assets/unused-components/toast--kolbox.png\|320]] |

Unused, not ruled (65): AssetGrid, CompareGrid, ConstructionAnchor, ConstructionDimension, ConstructionForm, ConstructionFrameLine, ConstructionGuide, ConstructionUnitBlock, ContentItem, DropdownTagFilter, FieldRow, FindBar, IndexRow, InlineAddRow, InspectorSection, InTooltipKolbox, KolboxShell, LinkAddRow, LoaderOverlay, MenuFolio, MenuKolbox, MultiSelect, NewsletterBand, PageBleed, PageControls, PageLayout, PropertyInput, QuantityInput, RailAppearance, RailFieldMode, RailHeaderActions, RailLayout, RailPosition, RailRecipe, RailStrokeLine, ReadingChapterNav, ReadingHighlight, ReadingNotes, ReadingSettings, RecordManager, SettingsFieldMap, SettingsGrid, SettingsLights, SettingsPoint, SettingsRamp, SettingsRampHead, ShapeDropdown, SpecList, SpectrumGrid, SplitToolButton, StatusBar, SubPageHero, SwatchControls, VariantsControl, WindowAssets, WindowBatchExport, WindowColor, WindowExport, WindowFile, WindowHistory, WindowLayerEffects, WindowNavigator, WindowOutput, WindowStroke, WindowSwatches.

## Editor

Unused, not ruled (8): AddLayerButton, BezierPathEditor, CanvasEditor, EditorRightRail, EyedropPick, GrowthLineStage, InspectorRail, SwatchStack.

## Type lab

Unused, not ruled (2): TypeInfoLetter, TypeInfoSelection.

## Media

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| MediaLibraryProvider | kol-component | Keep | through MediaLibrary | ![[_assets/unused-components/media-library-provider--default.png\|320]] | ![[_assets/unused-components/media-library-provider--kolbox.png\|320]] |

Unused, not ruled (3): ImageBlock, MediaTileGallery, VideoBlock.

## Timeline

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| CurveOverlay | kol-component | Keep | none | ![[_assets/unused-components/curve-overlay--default.png\|320]] | ![[_assets/unused-components/curve-overlay--kolbox.png\|320]] |
| FunctionPlot | kol-component | Keep | none | ![[_assets/unused-components/function-plot--default.png\|320]] | ![[_assets/unused-components/function-plot--kolbox.png\|320]] |
| SelectionMeasure | kol-shell | Keep | none | ![[_assets/unused-components/selection-measure--default.png\|320]] | ![[_assets/unused-components/selection-measure--kolbox.png\|320]] |
| TimeStrip | kol-hardware | Keep | none | ![[_assets/unused-components/time-strip--default.png\|320]] | ![[_assets/unused-components/time-strip--kolbox.png\|320]] |

Unused, not ruled (1): CurveEditor.

## Dashboard

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| Candlestick | kol-dashboards | Keep | none | ![[_assets/unused-components/candlestick--default.png\|320]] | ![[_assets/unused-components/candlestick--kolbox.png\|320]] |
| ChessHero | kol-chess | Keep | none | ![[_assets/unused-components/chess-hero--default.png\|320]] | ![[_assets/unused-components/chess-hero--kolbox.png\|320]] |
| DashSlotCard | kol-dashboards | Keep | none | ![[_assets/unused-components/dash-slot-card--default.png\|320]] | ![[_assets/unused-components/dash-slot-card--kolbox.png\|320]] |
| Histogram | kol-dashboards | Keep | none | ![[_assets/unused-components/histogram--default.png\|320]] | ![[_assets/unused-components/histogram--kolbox.png\|320]] |
| Legend | kol-dashboards | Keep | none | ![[_assets/unused-components/legend--default.png\|320]] | ![[_assets/unused-components/legend--kolbox.png\|320]] |
| LiveCard | kol-dashboards | Keep | none | ![[_assets/unused-components/live-card--default.png\|320]] | ![[_assets/unused-components/live-card--kolbox.png\|320]] |
| LiveDot | kol-component | Keep | none | ![[_assets/unused-components/live-dot--default.png\|320]] | ![[_assets/unused-components/live-dot--kolbox.png\|320]] |
| ProportionBar | kol-dashboards | Keep | none | ![[_assets/unused-components/proportion-bar--default.png\|320]] | ![[_assets/unused-components/proportion-bar--kolbox.png\|320]] |
| ScatterPlot | kol-dashboards | Keep | none | ![[_assets/unused-components/scatter-plot--default.png\|320]] | ![[_assets/unused-components/scatter-plot--kolbox.png\|320]] |
| WeeklyBars | kol-dashboards | Keep | none | ![[_assets/unused-components/weekly-bars--default.png\|320]] | ![[_assets/unused-components/weekly-bars--kolbox.png\|320]] |

Unused, not ruled (17): Behaviours, CaptureCard, ChangeBadge, ChartHead, ChartWithLegend, ColorKey, ContinueCard, DashAlertCard, DashFeaturedCard, DeltaBadge, FunnelChart, GoalsTable, JourneyExplorer, MetricsDashboard, RecordsTable, SegmentBar, TrendChart.

## Workbox

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| CalendarDay | kol-component | Keep | none | ![[_assets/unused-components/calendar-day--default.png\|320]] | ![[_assets/unused-components/calendar-day--kolbox.png\|320]] |
| CalendarMonth | kol-component | Keep | none | ![[_assets/unused-components/calendar-month--default.png\|320]] | ![[_assets/unused-components/calendar-month--kolbox.png\|320]] |
| CalendarTimeline | kol-component | Keep | none | ![[_assets/unused-components/calendar-timeline--default.png\|320]] | ![[_assets/unused-components/calendar-timeline--kolbox.png\|320]] |
| CalendarWeek | kol-component | Keep | none | ![[_assets/unused-components/calendar-week--default.png\|320]] | ![[_assets/unused-components/calendar-week--kolbox.png\|320]] |
| FooterStrip | kol-shell | Keep | none | ![[_assets/unused-components/footer-strip--default.png\|320]] | ![[_assets/unused-components/footer-strip--kolbox.png\|320]] |
| KanbanColumn | kol-dashboards | Keep | none | ![[_assets/unused-components/kanban-column--default.png\|320]] | ![[_assets/unused-components/kanban-column--kolbox.png\|320]] |
| PeriodNav | kol-shell | Keep | none | ![[_assets/unused-components/period-nav--default.png\|320]] | ![[_assets/unused-components/period-nav--kolbox.png\|320]] |
| ProjectCard | kol-dashboards | Keep | none | ![[_assets/unused-components/project-card--default.png\|320]] | ![[_assets/unused-components/project-card--kolbox.png\|320]] |
| RailFlyout | kol-shell | Keep | none | ![[_assets/unused-components/rail-flyout--default.png\|320]] | ![[_assets/unused-components/rail-flyout--kolbox.png\|320]] |
| SizeChip | kol-component | Keep | none | ![[_assets/unused-components/size-chip--default.png\|320]] | ![[_assets/unused-components/size-chip--kolbox.png\|320]] |
| TaskCard | kol-dashboards | Keep | none | ![[_assets/unused-components/task-card--default.png\|320]] | ![[_assets/unused-components/task-card--kolbox.png\|320]] |
| TaskRow | kol-component | Keep | none | ![[_assets/unused-components/task-row--default.png\|320]] | ![[_assets/unused-components/task-row--kolbox.png\|320]] |
| TopControlsBar | kol-shell | Keep | none | ![[_assets/unused-components/top-controls-bar--default.png\|320]] | ![[_assets/unused-components/top-controls-bar--kolbox.png\|320]] |
| ValueField | kol-component | Keep | none | ![[_assets/unused-components/value-field--default.png\|320]] | ![[_assets/unused-components/value-field--kolbox.png\|320]] |

Unused, not ruled (1): PanelsRestore.

## Reader

Unused, not ruled (2): Rich, ToolRow.

## Website

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| PortalFooter | kol-framework | Keep | none | ![[_assets/unused-components/portal-footer--default.png\|320]] | ![[_assets/unused-components/portal-footer--kolbox.png\|320]] |
| SectionFooter | kol-component | Keep | none | ![[_assets/unused-components/section-footer--default.png\|320]] | ![[_assets/unused-components/section-footer--kolbox.png\|320]] |
| WebsiteFooter | kol-framework | Keep | none | ![[_assets/unused-components/website-footer--default.png\|320]] | ![[_assets/unused-components/website-footer--kolbox.png\|320]] |
| WebsiteNavbar | kol-framework | Keep | kol-website | ![[_assets/unused-components/website-navbar--default.png\|320]] | ![[_assets/unused-components/website-navbar--kolbox.png\|320]] |

Unused, not ruled (9): BentoCard, CardFeatureItem, CtaGlobal, FeatureSplit, FullBleedHero, Growth, PortableTextRenderer, ShareButtons, StackHero.

## Docs

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| DocsSearchField | kol-shell | Keep | through DocsCopyPage, DocsHome |  |  |
| ProsePreview | kol-component | Keep | none | ![[_assets/unused-components/prose-preview--default.png\|320]] | ![[_assets/unused-components/prose-preview--kolbox.png\|320]] |

Unused, not ruled (5): DocFigure, DocTable, ExhibitCard, ExhibitSidebar, TocRow.

## Chess

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| ChessBoardWithSidebar | kol-chess | Keep | none | ![[_assets/unused-components/chess-board-with-sidebar--default.png\|320]] | ![[_assets/unused-components/chess-board-with-sidebar--kolbox.png\|320]] |
| VariationTree | kol-chess | Keep | none | ![[_assets/unused-components/variation-tree--default.png\|320]] | ![[_assets/unused-components/variation-tree--kolbox.png\|320]] |

Unused, not ruled (5): AlternativeControlsMock, ChessAnalysisLayout, ChessBoardFullscreen, ChessBoardWithControls, ChessSidebar.

## Store

Unused, not ruled (2): DiagonalMarqueeRiver, PriceDisplay.

## Hardware

Unused, not ruled (1): ModuleLayout.

## Showcase

| Component | Package | Decision | Use | Default | Kolbox |
|---|---|---|---|---|---|
| SpecimenDisplay | showcase | Keep | none | ![[_assets/unused-components/specimen-display--default.png\|320]] | ![[_assets/unused-components/specimen-display--kolbox.png\|320]] |
| SpecimenFontCard | showcase | Keep | none | ![[_assets/unused-components/specimen-font-card--default.png\|320]] | ![[_assets/unused-components/specimen-font-card--kolbox.png\|320]] |
| SpecimenFontSheet | showcase | Keep | kol-branding | ![[_assets/unused-components/specimen-font-sheet--default.png\|320]] | ![[_assets/unused-components/specimen-font-sheet--kolbox.png\|320]] |
| SpecimenFooterGroup | showcase | Keep | kol-branding | ![[_assets/unused-components/specimen-footer-group--default.png\|320]] | ![[_assets/unused-components/specimen-footer-group--kolbox.png\|320]] |
| SpecimenHeader | showcase | Keep | kol-branding | ![[_assets/unused-components/specimen-header--default.png\|320]] | ![[_assets/unused-components/specimen-header--kolbox.png\|320]] |
| SpecimenRamp | showcase | Keep | kol-branding | ![[_assets/unused-components/specimen-ramp--default.png\|320]] | ![[_assets/unused-components/specimen-ramp--kolbox.png\|320]] |
| SpecimenRampRow | showcase | Keep | kol-branding | ![[_assets/unused-components/specimen-ramp-row--default.png\|320]] | ![[_assets/unused-components/specimen-ramp-row--kolbox.png\|320]] |
| SpecimenRampSection | showcase | Keep | kol-branding | ![[_assets/unused-components/specimen-ramp-section--default.png\|320]] | ![[_assets/unused-components/specimen-ramp-section--kolbox.png\|320]] |
| SpecimenSample | showcase | Keep | kol-branding | ![[_assets/unused-components/specimen-sample--default.png\|320]] | ![[_assets/unused-components/specimen-sample--kolbox.png\|320]] |
| SpecimenSheet | showcase | Keep | none | ![[_assets/unused-components/specimen-sheet--default.png\|320]] | ![[_assets/unused-components/specimen-sheet--kolbox.png\|320]] |

Unused, not ruled (8): SpecimenFontFace, SpecimenLive, SpecimenNote, SpecimenSampleGroup, SpecimenSpec, SpecimenWeights, SpecimenWeightsRow, SpecimenWeightsSection.

## Your words

Every call above, in your words, in the order you made them.

| Date | Components | Decision | His words |
|---|---|---|---|
| 2026-12-13 | CalendarDay, CalendarWeek, CalendarMonth, CalendarTimeline | Keep, do not retire. Folio's dashboard is to use them (no Folio file imports them today). Redraw them in KOL's own look, not the float style they kept from Atlas. | "they originally were made for atlas, then changed for ds. I thought folio used them for dashboard? it should that was my plan anyways, it just needs to be drawn less float more kol" |
| 2026-12-13 | CurveOverlay | Keep, do not retire. It belongs with the timeline pieces; on the list beside it are KeyframeEditor and FunctionPlot (his word on those two below). | "CurveOverlay is a great component and its along with other things related to timeline" |
| 2026-12-13 | KeyframeEditor | Retire. It is not a keyframe editor, it is a labelled control section laid out wrong. A real keyframe editor is a timeline view with keyframes on it; none exists yet. | "its definitely not keyframe editor, its just a labelledcontrolsection layout, done incorrectly. a keyframe editor would be a timeline view with keyframes. so this one is useless" |
| 2026-12-13 | FunctionPlot | Keep. Candidates to use it: kol-monitor, kol-mirror, kol-fxr. | "FunctionPlot is great, could be used in monitor mirror and fxr" |
| 2026-12-13 | FlyoutRow | Retire. It is only `<TreeRow size="md" />`; a caller writes that. | "ok they both are out then" |
| 2026-12-13 | FramedMediaBand | Retire. Lifted from the foundry's typeface page, which no longer uses it. | "ok they both are out then" |
| 2026-12-13 | MediaLibraryProvider | In use: the data part inside MediaLibrary, which fxr, kol-website and kol-branding use; the audit counted only imports by name. It has no view; its showcase page borrows the media app preview (`apps/layouts/src/previews/MediaLibrary.jsx`), which draws an outdated media tool, not the current Default and Kolbox ones. | "this image is outdated thats why I ask" |
| 2026-12-13 | Every dashboard part: kol-dashboards' 17 on the list (AssetRow, Candlestick, CoverTile, DashSlotCard, FoldedHead, Histogram, KanbanColumn, Legend, LinkCard, LiveCard, NoteCard, PositionBlock, ProjectCard, ProportionBar, ScatterPlot, TaskCard, WeeklyBars) and LiveDot, which sits in kol-component but is LiveCard's pulse | Keep, do not retire. Group every dashboard part together, older and current, as one family. Cause to fix: without tags or grouping a part loses its context and reads as unused. | "I would group all dashboard together, both previous and current and not retire them. this is a recurring problem when we dont use tags or grouping things get out of context" |
| 2026-12-13 | Grouping | The dashboard family is metrics only (charts, cards, numbers). The float exploration's task, calendar and reading pieces are float versions of the Folio system, a group of their own: TaskRow, SizeChip, ValueField, PeriodNav, DataStatus, NoticeBanner, SummaryLine, KanbanColumn and the four calendars; the reading set (ReadingActions, ReadingColumn, ReadingContents, ReadingContinue, ReadingOverview, ReadingPanel, ReaderBar, ProgressDock). Keep or retire for this group not yet said. | "no dashboard is metrics, these are float versions of folio system I think" |
| 2026-12-13 | CoverTile, AssetRow, FoldedHead, KanbanColumn | CoverTile is Folio, not dashboard. AssetRow and FoldedHead are not dashboard. KanbanColumn is the board Folio's "dashboard" uses: a to-do planner view, not metrics. That view needs a new name, so "dashboard" means metrics only, and the grouping follows it. | "CoverTile is folio not dashboard , AssetRow is not dashboard. FoldedHead is not dashboard. KanbanColumn is dashboard as in dashboard that folio uses. its confusing because its called dashboard, but its a todolist planner view for me. it needs a new name to avoid this confusion. and it affects the grouping" |
| 2026-12-13 | Planner | Most of the group needs redrawing in KOL's own look; nearly all of it is still drawn float. | "most items in planner needs redrawing, as they look most all float. note that" |
| 2026-12-13 | FoldedHead, InspectorSection | Retire FoldedHead: it is one folded section heading, a closed Accordion row. Fold InspectorSection into LabeledControlSection. The rule goes in the one-system doc: a titled group is LabeledControlSection, a folding group is Accordion. | "yes" (to: "would solve for uneccesary components that do basic stuff with arbitrary names") |
| 2026-12-13 | PeriodNav, TaskRow, ValueField, SizeChip, SummaryLine | The first four move to Planner (calendar paging, a task, its status, its size). SummaryLine retires: it is one label and value row, which SpecList already draws. | "ok" |
| 2026-12-13 | Folio float (12) | Retire. Folio has its own versions built the fxr way; these would need redrawing to work. | "ok these are folio anyway, so theyd have to be redrawn to work, I think ok to retire folio float" |
| 2026-12-13 | LinkCard, LabeledControlSection | LinkCard retires: one link row, shown three times in a box. LabeledControlSection is renamed ControlSection, label optional, the old name kept as an alias, so a group of controls with or without a label has one name. Noted, left for later: LabeledControlSection also folds, which rule 16 gives to Accordion. | "ok" |
| 2026-12-13 | App chrome (14) | Retire 13, all float. Keep SelectionMeasure: a fine vector bounding box, possibly for kol-fxr. | "App chrome are all float I think its ok to retire, except SelectionMeasure looks like its a fine vector bounding, and might be used in fxr?" |
| 2026-12-13 | TopControlsBar, FooterStrip, StatusStrip | TopControlsBar moves to Planner. FooterStrip too: its example is "5 open tasks" over Briefs, Todos and Other. StatusStrip stays in app chrome to retire: a system status line ("ALL SYSTEMS OBSERVING"). | "FooterStrip might be planner?", "StatusStrip miht be planner?", "TopControlsBar def is planner" |
| 2026-12-13 | RailFlyout | Moves to Planner. | "RailFlyout is planner" |
| 2026-12-13 | DocsSearchField | In use: DocsTopRail and DocsHome use it. Not float, it came from kol-fxr's docs. No picture because its showcase page has no preview. | "DocsSearchField is no picture?" |
| 2026-12-13 | WebsiteNavbar | In use: kol-website's foundry imports it. Its showcase preview is outdated. Website parts are not grouped today: the navbar and footers sit in kol-framework, the Section parts (SectionHero, SectionSplit, SectionCards and the rest) in kol-component. | "WebsiteNavbar uses a weird image ... kol-website foundry uses websitenavbar are these grouped as website cards? with sectioncards?" |
| 2026-12-13 | Website group, Toast, ToolPalette | One Website group for the navbar, footers and Section parts. Toast is in use through ToastHost in kol-fxr. ToolPalette is the old fxr editor tool bar; fxr now draws its tool bar with kol-shell's ToolRail. | "yes website group", "Toast 'saved show in file' is that not used?", "ToolPalette was used in old version of fxr? its now different" |
| 2026-12-13 | PasswordInput, ToggleBracket, TextFold, MediaGalleryModes, ToolPalette | Keep PasswordInput; KOL's sign-in window to use it. Retire ToggleBracket (one old text toggle), TextFold (Accordion covers it), MediaGalleryModes (nothing uses the switcher) and ToolPalette (fxr uses ToolRail). | "yes" |
| 2026-12-13 | Families and the usage count | Every component gets a family and used-by tags from one source, on both kinds of page; the usage counter learns to count a part used through its file's other exports. Planned in `.kol/llm-context/plan-2026-12-13-component-families.md`, nothing built. | "we have fontmatter in the component pages, so literally nothign stops us from grouping things and tagging cross use does there?", then "yes it sounds good" |
| 2026-12-13 | AssetRow, DataStatus | Retire: no purpose. | "AssetRow and DataStatus I dont see a purpose" |
| 2026-12-13 | Website group | Keep: the group was made to hold them. | "didnt we base the WEBSITE group on that being part of it?" |
| 2026-12-13 | Chess, ChessHero, Exhibit, Workshop rails, TimeStrip, RecordManager, ProsePreview | Chess is a group, kept; ChessHero moves to Dashboard. ExhibitOverview and ExhibitPage retire, the old website workshop cards. WorkshopRail and WorkshopDefaultRail retire: the showcase uses kol-workshop but not these. TimeStrip is in use (kol-mirror). RecordManager stays and needs a descriptive name. ProsePreview stays; its pullout's Kolbox mono and its one-level list to fix. | "chess shoudl be a group and chesshero is not chess", "ExhibitOverview is old website workshop card", "if these are not used there, then they are outdated", "TimeStrip this for sure is fxr?", "RecordManager is a nice table system based on framer cms, it just has a bad name", "ProsePreview is helpful to preview the different rich text styles" |
| 2026-12-13 | PrintGridCardGsap, QuadrantSync | Retire. | "PrintGridCardGsap out QuadrantSync out" |
| 2026-12-13 | ProductDetailLayout, ScrollDriftGallery, GroupBy | Retire the first two. GroupBy stays: it is the showcase's Group by page, not a component. | "ProductDetailLayout out ScrollDriftGallery out? groupby what do yo mean?" |
| 2026-12-13 | The specimen set (10) | Keep: the showcase uses them. SpecimenDisplay's float look and SpecimenFontCard drawing empty stay as fixes. | "if they are used by shocase, then they shouldnt retire right?" |
| 2026-12-13 | The planner group | Named Workbox, with planner as its alias so both find it. | "call it workbox with planner tagged? so both mean the same?" |
