/**
 * @kol/component - Canonical KOL design-system primitives
 *
 * Shared atoms/molecules/organisms consumed by both apps/web (via @kol/ui
 * re-export) and apps/brand. Components emit canonical kol-* classes; CSS
 * lives in @kol/theme (kol-components-*.css).
 *
 * Placement follows the taxonomy rules in
 * docs/documentation/02-components/02-placement.md:
 *   atom     — nests no KOL component (kol-icons Icon/Graphic are
 *              infrastructure, they don't count)
 *   molecule — nests at least one KOL component
 *   organism — a self-contained composed UI region
 * `scripts/validate-taxonomy.mjs` enforces the closed folder set and the
 * downward-only import rule (atoms never import molecules/organisms).
 */

// atoms
export { default as AnimatedTitle } from './atoms/AnimatedTitle.jsx'
export { default as AssetGrid } from './utilities/AssetGrid.jsx'
export { default as AssetPlaceholder } from './utilities/AssetPlaceholder.jsx'
export { default as Avatar } from './atoms/Avatar.jsx'
export { default as ButtonGrip } from './atoms/ButtonGrip.jsx'
export { default as Badge } from './atoms/Badge.jsx'
export { default as Button } from './atoms/Button.jsx'
export { default as CloseButton } from './molecules/CloseButton.jsx'
/* the shared parts of the type-ramp plan (6.3, 6.8): a tile with a leading slot, and a section's head and foot */
export { default as Chip } from './molecules/Chip.jsx'
export { default as SectionHeader } from './atoms/SectionHeader.jsx'
export { default as SectionFooter } from './atoms/SectionFooter.jsx'
export { default as ActionButton } from './molecules/ActionButton.jsx'
export { default as FileIcon } from './atoms/FileIcon.jsx'
export { default as SizeOrDownload } from './atoms/SizeOrDownload.jsx'
export { default as SortHeader } from './atoms/SortHeader.jsx'
export { default as SortControls } from './molecules/SortControls.jsx'
export { default as CopyButton } from './molecules/CopyButton.jsx'
export { default as ConstructionForm, ConstructionScale, ConstructionFrameLine, ConstructionGuide, ConstructionAnchor, ConstructionDimension, ConstructionUnitBlock } from './atoms/ConstructionForm.jsx'
export { default as CurveOverlay } from './utilities/CurveOverlay.jsx'
export { default as Divider } from './atoms/Divider.jsx'
/* a label then a rule to the row's end (kolbox's GroupLabel, plan-2026-11-18-kolbox-system W31.2, 2026-11-18) */
export { default as DividerLabel } from './molecules/DividerLabel.jsx'
export { default as DocsToc } from './molecules/DocsToc.jsx'
export { default as DropdownTagFilter } from './molecules/DropdownTagFilter.jsx'
export { default as EmptyState } from './molecules/EmptyState.jsx'
export { default as IconFrame } from './atoms/IconFrame.jsx'
export { default as IconPlate, KeylineGuide } from './atoms/IconPlate.jsx'
export { default as IconToggle } from './atoms/IconToggle.jsx'
export { default as ExitPreview } from './utilities/ExitPreview.jsx'
export { default as Figure } from './atoms/Figure.jsx'
/* which file origins a preview fetches with the sign-in cookie (Quick Look on private files, 2026-10-28) */
export { registerCredentialedOrigin, credentialsFor } from './utilities/credentials.js'
export { default as FullscreenOverlay } from './molecules/FullscreenOverlay.jsx'
/* the overlay layer stack — which open layer owns Escape; exported so a layer in another package
 * (kol-shell's walkthrough) joins the same stack instead of a second one (2026-10-09) */
export { pushLayer, popLayer, isTopLayer } from './utilities/layerStack.js'
/* BackgroundVideo — renamed from HlsVideo and moved to utilities 2026-10-01 (user ruling: no UI,
 * and the name said how it streams, not what it is for). `HlsVideo`, its alias, dropped in 0.412.0. */
export { default as BackgroundVideo } from './utilities/BackgroundVideo.jsx'
export { default as Input } from './atoms/Input.jsx'
export { default as Label } from './atoms/Label.jsx'
export { default as LabeledControl } from './molecules/LabeledControl.jsx'
export { default as RailFloat, default as FloatModule } from './molecules/RailFloat.jsx'
export { default as OverlayGlassPanel } from './utilities/OverlayGlassPanel.jsx'
export { default as Pill } from './atoms/Pill.jsx'
export { usePopover, PopoverPanel, PopoverLayer, Tooltip, InTooltip, InTooltip as InTooltipKolbox, PanelShell, PanelShell as KolboxShell } from './utilities/Popover.jsx'
export { floatSurfaceClass, FLOAT_SURFACES } from './utilities/tone.js'
export { floatMotion, FLOAT_MOTION } from './utilities/motion.js'
/* armLongPress — the touch hold the panel value controls report (moved from kol-hardware 2026-10-01) */
export { armLongPress } from './utilities/armLongPress.js'
export { default as ContextMenu, useContextMenu } from './molecules/ContextMenu.jsx'
export { default as AppItemMenuProvider } from './organisms/AppItemMenuProvider.jsx'
export { default as ProsePreview } from './utilities/ProsePreview.jsx'
export { default as QuantityInput } from './molecules/QuantityInput.jsx'
/* Knob — the survivor's name (2026-10-02): `variant` dial · panel. `RotaryDial`, its alias, dropped in 0.412.0. */
export { default as Knob } from './molecules/Knob.jsx'
export { default as SearchInput } from './molecules/SearchInput.jsx'
export { default as InspectorSection, default as Section } from './molecules/InspectorSection.jsx'
export { default as SectionText, SECTION_TEXT_LEVELS } from './molecules/SectionText.jsx'
export { default as SectionLabel } from './atoms/SectionLabel.jsx'
export { default as SegmentedToggle } from './molecules/SegmentedToggle.jsx'
/* a page's variants — the pinned slider button and its panel of segmented rows (OneVariantsControl, 2026-10-29; catalog's) */
export { default as VariantsControl } from './molecules/VariantsControl.jsx'
export { default as Stepper } from './molecules/Stepper.jsx'
export { default as Kbd, KbdKeys } from './atoms/Kbd.jsx'
export { default as Slot } from './atoms/Slot.jsx'
/* a text action in the link color (kolbox's Link, plan-2026-11-18-kolbox-system W31.2, 2026-11-18) */
export { default as Link } from './atoms/Link.jsx'
/* the float parts (float-everything W2 · W3 · W4, 2026-11-04) */
export { default as Delta } from './atoms/Delta.jsx'
export { default as LiveDot } from './atoms/LiveDot.jsx'
export { default as SizeChip } from './atoms/SizeChip.jsx'
export { default as FpsChip } from './atoms/FpsChip.jsx'
export { default as ValueField } from './atoms/ValueField.jsx'
export { default as FieldPair } from './molecules/FieldPair.jsx'
export { default as PasswordInput } from './molecules/PasswordInput.jsx'
/* Figma's W, H and gap fields, an Input with its mode menu (SelectionHeadSplitAndFigmaGaps row 7, kol-fxr 2026-12-05) */
export { default as InputMode } from './molecules/InputMode.jsx'
export { default as InlineAddRow } from './molecules/InlineAddRow.jsx'
export { default as LinkAddRow } from './molecules/LinkAddRow.jsx'
export { default as ColorField } from './molecules/ColorField.jsx'
export { default as PanelsMenu } from './molecules/PanelsMenu.jsx'
/* ModalHeader is the one modal header (2026-11-08); its alias `QuickLookHeader` was dropped 2026-12-08, 30 days on the ledger with no importer */
export { default as ModalHeader } from './molecules/ModalHeader.jsx'
/* float-everything W6 · W8 (0.335.0) */
export { default as SummaryLine } from './molecules/SummaryLine.jsx'
export { default as NoticeBanner } from './molecules/NoticeBanner.jsx'
export { default as TreeRow, TREE_ROW } from './molecules/TreeRow.jsx'
export { default as NavRow } from './molecules/NavRow.jsx'
export { default as FlyoutRow } from './molecules/FlyoutRow.jsx'
export { default as LayerRow } from './molecules/LayerRow.jsx'
export { default as IndexRow } from './molecules/IndexRow.jsx'
export { default as TaskRow } from './molecules/TaskRow.jsx'
export { default as TocRow } from './molecules/TocRow.jsx'
export { default as NavDrawer } from './organisms/NavDrawer.jsx'
/* float-everything W11 — calendar + reader (0.336.0) */
export { default as CalendarTimeline } from './organisms/CalendarTimeline.jsx'
export { default as CalendarMonth } from './organisms/CalendarMonth.jsx'
export { default as CalendarWeek } from './organisms/CalendarWeek.jsx'
export { default as CalendarDay } from './organisms/CalendarDay.jsx'
export { default as ReadingColumn } from './organisms/ReadingColumn.jsx'
export { default as ReadingHighlight } from './molecules/ReadingHighlight.jsx'
export { default as ReadingActions } from './molecules/ReadingActions.jsx'
export { default as ReadingChapterNav } from './molecules/ReadingChapterNav.jsx'
export { default as ReadingContents } from './organisms/ReadingContents.jsx'
export { default as ReadingPanel } from './organisms/ReadingPanel.jsx'
export { default as ReadingNotes } from './molecules/ReadingNotes.jsx'
export { default as ReadingContinue } from './molecules/ReadingContinue.jsx'
export { default as ReadingSettings } from './molecules/ReadingSettings.jsx'
export { default as ReadingOverview } from './organisms/ReadingOverview.jsx'
export { default as WorkspaceSwitcher } from './molecules/WorkspaceSwitcher.jsx'
export { default as AccountMenu } from './molecules/AccountMenu.jsx'
export { default as OptionRow } from './molecules/OptionRow.jsx'
export { default as Breadcrumb } from './molecules/Breadcrumb.jsx'
export { default as ToolRailSlot } from './molecules/ToolRailSlot.jsx'
export { default as SliderStops } from './molecules/SliderStops.jsx'
export { default as usePointerSort } from './hooks/usePointerSort.js'
export { default as Tag } from './atoms/Tag.jsx'
export { default as Textarea } from './atoms/Textarea.jsx'
export { default as ToggleBracket } from './atoms/ToggleBracket.jsx'
export { default as ToggleCheckbox } from './atoms/ToggleCheckbox.jsx'
export { default as ToggleSwitch } from './atoms/ToggleSwitch.jsx'
export { default as TiltCard } from './utilities/TiltCard.jsx'
export { default as TransparentX } from './utilities/TransparentX.jsx'
export { default as ViewToggle } from './atoms/ViewToggle.jsx'
/* the design-editor parts, taken per row from editor-panels-the-held-specs (2026-09-03) */
export { default as XYPad } from './atoms/XYPad.jsx'
/* lobby OriginPicker (kol-fxr, 2026-10-31) — the 3×3 origin / anchor value picker */
export { default as OriginPicker } from './atoms/OriginPicker.jsx'
/* lobby kol-fxr plan 51 4.4 (2026-10-31) — the bezier node editor, the function plot, the param bind dot */
export { default as BezierPathEditor } from './atoms/BezierPathEditor.jsx'
export { default as FunctionPlot } from './atoms/FunctionPlot.jsx'
export { default as ParamBindDot } from './molecules/ParamBindDot.jsx'
export { default as InspectorRail } from './molecules/InspectorRail.jsx'
/* SelectionOverlay's two siblings — same 1080-virtual contract, same zoom
 * division (editor-panels-the-held-specs B2). `pathMath` is their geometry,
 * exported because the editor engine re-exports it rather than keep a copy. */
export { default as PathNodeOverlay } from './organisms/PathNodeOverlay.jsx'
export { default as CropOverlay } from './utilities/CropOverlay.jsx'
export { default as OverlayShapeHandles } from './utilities/OverlayShapeHandles.jsx'
export { default as OverlayGradientHandles } from './utilities/OverlayGradientHandles.jsx'
export { default as OverlayLineSwell } from './utilities/OverlayLineSwell.jsx'
export { default as OverlayKineticElement } from './utilities/OverlayKineticElement.jsx'
export { default as OverlaySoftforms } from './utilities/OverlaySoftforms.jsx'
export { default as OverlayLetterTool } from './utilities/OverlayLetterTool.jsx'
export { default as OverlayCropChip } from './utilities/OverlayCropChip.jsx'
export { default as LayerStack, AddLayerButton, BLEND_MODES } from './organisms/LayerStack.jsx'
export { default as StepList } from './molecules/StepList.jsx'
export { TYPE_LABELS, BOOL_OP_LABELS, SHAPE_KIND_LABELS, labelForLayer, rowLabelForLayer, findLayerDeep } from './hooks/layerTree.js'
export { default as TimelineDock, sampleTrack, TIMELINE_EASINGS } from './organisms/TimelineDock.jsx'
/* a document's find bar and status bar, new 2026-11-22 (Folio on kolbox) */
export { default as FindBar } from './organisms/FindBar.jsx'
export { default as StatusBar } from './organisms/StatusBar.jsx'
export { default as CurveEditor, CURVE_KINDS, defaultCurveFor } from './organisms/CurveEditor.jsx'
export { default as KeyframeEditor, KEYFRAME_EASES, DEFAULT_KEYFRAMES } from './organisms/KeyframeEditor.jsx'
export { pathD, pathBounds, shiftNode, normalizePath, scalePathNodes, normalizePathRings, rotatePathNodes, dist, nearestSegmentT, splitSegment, smoothNode } from './hooks/pathMath.js'

// molecules
export { Accordion, AccordionPanel } from './molecules/Accordion.jsx'
export { default as ButtonGroup } from './molecules/ButtonGroup.jsx'
/* monorepo sets (P6–P10) — molecule members */
export { default as AlignmentGrid } from './molecules/AlignmentGrid.jsx'
export { default as ImageBlock } from './molecules/ImageBlock.jsx'
export { default as SelectionOverlay } from './utilities/SelectionOverlay.jsx'
export { default as VideoBlock, getEmbedUrl } from './molecules/VideoBlock.jsx'
export { default as SectionCardItem, default as CardFeatureItem } from './molecules/SectionCardItem.jsx'
export { default as CodeBlock } from './molecules/CodeBlock.jsx'
export { default as ColorInputRow } from './molecules/ColorInputRow.jsx'
export { default as ColorRamp } from './molecules/ColorRamp.jsx'
export { default as TextFold } from './molecules/TextFold.jsx'
export { default as PageControls } from './molecules/PageControls.jsx'
export { default as ColorSwatch } from './molecules/ColorSwatch.jsx'
export { default as SwatchTile } from './molecules/SwatchTile.jsx'
export { default as SwatchCaption } from './molecules/SwatchCaption.jsx'
export { default as Dropdown } from './molecules/Dropdown.jsx'
/* kolbox's DropdownStepper, Toast and SwatchGrid, new 2026-11-18 (plan-2026-11-18-kolbox-system W31.2 batch 4) */
export { default as DropdownStepper } from './molecules/DropdownStepper.jsx'
export { default as Toast, toast, ToastHost } from './molecules/Toast.jsx'
export { default as SwatchGrid } from './molecules/SwatchGrid.jsx'
/* MultiSelect — several pick-one settings in one dropdown, a column each (2026-10-01, first cut) */
export { default as MultiSelect } from './molecules/MultiSelect.jsx'
export { default as FieldRow, StatusChip } from './molecules/FieldRow.jsx'
export { default as FramedMediaBand } from './organisms/FramedMediaBand.jsx'
export { default as Image } from './atoms/Image.jsx'

/* content-card system (2026-08-15) — the ruled card/row family:
 * docs/documentation/03-components/06-content-card-system.md */
export { default as ContentText } from './molecules/ContentText.jsx'
export { default as ContentMedia } from './molecules/ContentMedia.jsx'
export { default as ContentCard, fileAgo, fileDay } from './molecules/ContentCard.jsx'
export { default as ContentRow } from './molecules/ContentRow.jsx'
export { default as ContentItem } from './molecules/ContentItem.jsx'
export { default as ContentCollection } from './organisms/ContentCollection.jsx'
export { MenuItem, MenuRow, MenuDivider, MenuFlyout, MenuDropdownItem, MenuDropdownDivider, MenuDropdownNest } from './molecules/MenuItem.jsx'
export { Menu, MenuTrigger, MenuHead, MenuPanel, MenuLabel, MenuFilter, MenuDatePicker, MenuMore, MenuScroll, MenuKolbox, MenuFolio } from './molecules/Menu.jsx'
export { MenuList } from './molecules/MenuList.jsx'
/* SearchPopover — a file-browser search panel over its field (plan-2026-12-06-media-kolbox 10.1, from kol-fxr's Home) */
export { default as SearchPopover } from './organisms/SearchPopover.jsx'
/* HomeRail — the rail outside a document, Figma's file-browser rail (plan-2026-12-06-media-kolbox 10.1, from kol-fxr's Home) */
export { default as HomeRail } from './organisms/HomeRail.jsx'
export { ModalProvider, useModal, ModalDialog, ModalDialog as Dialog } from './molecules/Modal.jsx'
export { default as ModalShell } from './molecules/ModalShell.jsx'
/* the generator settings window's composite parts (plan-2026-11-05-float-editor W7.2); SettingsCell · SettingsSlider · SettingsRange ·
 * SettingsSelect · SettingsSegmented · SettingsToggle · SettingsText are deprecated aliases of their bases (plan-2026-11-12-one-header W6.1) */
export {
  SettingsGrid, SettingsCell, SettingsSlider, SettingsRange, SettingsSelect, SettingsSegmented, SettingsToggle,
  SettingsText, SettingsPoint, SettingsRamp, SettingsRampHead, SettingsLights, SettingsFieldMap,
} from './molecules/SettingsControls.jsx'
/* the window's groups sit beside the section they draw (W13.1); SettingsGroup is deprecated for it */
export { SettingsGroup, SettingsDisclosure } from './organisms/SettingsPanel.jsx'
export { default as Combobox } from './molecules/Combobox.jsx'
export { default as PaletteHarmonyWheel } from './molecules/PaletteHarmonyWheel.jsx'
export { default as PropertyInput } from './molecules/PropertyInput.jsx'
export { default as ShapeDropdown } from './molecules/ShapeDropdown.jsx'
export { default as Rail, RAIL_ROLES, useRailKey } from './organisms/Rail.jsx'
export { default as RailSwitcher, SwitcherTools } from './organisms/RailSwitcher.jsx'
/** @deprecated 2026-10-17 — alias of Rail */
export { default as ShellDrawer } from './organisms/ShellDrawer.jsx'
export { default as CommandOverlay } from './organisms/CommandOverlay.jsx'
/** @deprecated 2026-10-17 — alias of CommandOverlay */
export { default as ShellSearchOverlay } from './organisms/ShellSearchOverlay.jsx'
/* the keymap sheet — moved in from kol-shell 2026-09-28 so the workshop shell and the apps open ONE sheet on S */
export { default as ShortcutsOverlay, shortcutInScope } from './organisms/ShortcutsOverlay.jsx'
export { default as Slider } from './molecules/Slider.jsx'
export { default as TypeTester } from './molecules/TypeTester.jsx'
export { default as SpecList } from './molecules/SpecList.jsx'
export { default as SpectrumControls, HueStrip, SBSquare, WheelTriangle, AlphaStrip } from './organisms/SpectrumControls.jsx'
export { default as ColorPickerPopover } from './organisms/ColorPickerPopover.jsx'
export { default as CompareGrid } from './organisms/CompareGrid.jsx'
export { default as SplitToolButton } from './molecules/SplitToolButton.jsx'
export { default as ToolPalette } from './organisms/ToolPalette.jsx'
export { default as DocumentEditor } from './organisms/DocumentEditor.jsx'
export { default as SwatchControls, SwatchStack, EyedropPick } from './molecules/SwatchControls.jsx'
/* the open documents' strip: a tab per document, close, unsaved, a plus (Figma's tab strip in kolbox, 2026-11-22) */
export { default as TabsDocument } from './molecules/TabsDocument.jsx'
export { default as TabsRow, TABBAR_H, TABBAR_PILL_H, TABBAR_PILL_INSET, TABBAR_PILL_TAB, TABBAR_PILL_GAP, TABBAR_PILL_LABEL_TAB, TABBAR_PILL_SPLIT_GAP, tabbarPillWidth, tabbarPillSlot } from './molecules/TabsRow.jsx'
/** @deprecated 2026-10-17 — alias of `TabsRow variant="chip"` */
export { default as TabChips } from './molecules/TabChips.jsx'

// organisms
/* monorepo sets (P6–P10) — organism members. Foundry members are kol-website's
   (apps/web/src/components/foundry/; the foundry package retired from KOL
   2026-12-05) — never re-exported here. */
/* `CanvasZoomContext` and `PanZoomViewport` are the load-bearing pair for an
 * editor: the viewport publishes the zoom, every piece of editing chrome reads
 * it. Absent from this barrel until 0.185.0, which is why the first port of
 * this set could not keep its chrome screen-constant. */
/* THE CANVAS FAMILY (2026-10-23): `CanvasEditor` is the artboard (`Canvas`, its old name, is an alias
 * on the ledger — one default under two names), `CanvasStudio` the infinite dotted surface the rack and
 * the desk sit on; both read `useCanvasViewport`, one engine, one key table (`CANVAS_KEYS`). */
export { default as CanvasEditor, default as Canvas, CanvasFrame, PanZoomViewport, CanvasZoomContext, useFps, CANVAS_VIRTUAL_W, DEFAULT_ASPECTS, CANVAS_DEFAULTS } from './organisms/Canvas.jsx'
export { default as CanvasStudio } from './organisms/CanvasStudio.jsx'
export { useCanvasViewport, CANVAS_KEYS, SNAP_PADDING, CANVAS_GRID_CELL, CANVAS_GRID_IMAGE } from './hooks/canvasViewport.js'
/* The rulers and the guides, public since 2026-09-03 (rulers-and-guides-are-private):
 * they measure the RENDERED rect, so they work over a CSS-zoomed stage with no
 * PanZoomViewport anywhere — which is their second consumer on day one. */
export { CanvasRuler, CanvasGuides, useFrameGeom, niceStep, ticksFor } from './organisms/Canvas.jsx'
export { default as EditorShell } from './utilities/EditorShell.jsx'
export { default as GalleryCarousel } from './organisms/GalleryCarousel.jsx'
export { default as AsciiCursor } from './utilities/AsciiCursor.jsx'
export { default as TiltBento, default as BentoCard } from './molecules/TiltBento.jsx'
export { default as Carousel } from './molecules/Carousel.jsx'
/* EmblaNav — THE prev/next pair. Exported so a consumer building its own embla
 * stage reaches for it instead of re-typing the button markup, which is how the
 * three in-package copies (and kol-website's CarouselNavigation) happened. */
export { default as EmblaNav } from './molecules/EmblaNav.jsx'
export { default as ContentFilters } from './organisms/ContentFilters.jsx'
export { default as PageHeader } from './molecules/PageHeader.jsx'
/* the one nav rail (2026-10-22) — `variant` app (the flat 48px rail) · site (the grouped site
 * sidebar, kol-framework's SideNav until then). Moved from kol-shell, which re-exports all three. */
export { default as NavRail, RAIL_PRESETS, registerRailPreset } from './organisms/NavRail.jsx'
/* any SVG by URL, inlined — `Logomark` until 0.308.0 (2026-10-28: "it just has a terrible name"); the alias dropped in 0.412.0 */
export { default as VectorLoader } from './atoms/VectorLoader.jsx'
export { RailSlotProvider, useRailSlot } from './hooks/railSlot.jsx'
export { MastheadContext, MASTHEADS, useMasthead, mastheadTitleClass } from './utilities/masthead.js'
export { default as ErrorBoundary } from './utilities/ErrorBoundary.jsx'
export { default as FeatureSplit } from './organisms/FeatureSplit.jsx'
export { default as FeaturedCarousel } from './organisms/FeaturedCarousel.jsx'
export { default as FeaturesCardSection } from './organisms/FeaturesCardSection.jsx'
/* the growing line on @kolkrabbi/kol-growth (GrowthLineStage, kol-atlas 2026-10-30) */
export { default as GrowthLineStage } from './organisms/GrowthLineStage.jsx'
/* the app loader's runtime half and its intro claim (LoaderAppIntro, kol-fxr 2026-11-01) — here because GrowthLineStage
 * claims it; kol-framework re-exports it, which stays its documented home */
export { hideLoaderApp, claimIntro, introClaimed, endIntro, releaseIntro } from './utilities/loaderApp.js'
export { default as SectionHero, default as FullBleedHero } from './organisms/SectionHero.jsx'
export { default as SectionSplit } from './organisms/SectionSplit.jsx'
export { default as SectionCards } from './organisms/SectionCards.jsx'
export { default as SectionCta, default as CtaGlobal } from './organisms/SectionCta.jsx'
export { default as SectionFaq } from './organisms/SectionFaq.jsx'
export { default as LoaderOverlay } from './molecules/LoaderOverlay.jsx'
/* dev chrome: name an element, agree on a cell, emit one sync line */
export { default as QuadrantSync } from './utilities/QuadrantSync.jsx'
export { default as MediaLibrary, MediaLibraryProvider, useMediaLibrary } from './organisms/MediaLibrary.jsx'
export { default as MediaPicker, level as mediaLevel } from './organisms/MediaPicker.jsx'
/* the full-screen file viewer — public 2026-09-04 (user ruling): it already
 * rendered both mobile viewer views and was module-private, so every consumer
 * needing a phone viewer hand-rolled one. */
export { MediaInspector, mediaSettingsSections, SETTINGS_BASE as MEDIA_SETTINGS_BASE } from './organisms/MediaLibraryPages.jsx'
export { default as MediaLibraryExplorer } from './organisms/MediaLibraryExplorer.jsx'
export { default as MediaTileGallery } from './organisms/MediaTileGallery.jsx'
export { default as MediaGalleryModes } from './organisms/MediaGalleryModes.jsx'
export { default as MediaViewer } from './organisms/MediaViewer.jsx'
export { default as SettingsPanel, LabeledControlSection, SettingsRow, SettingsSwitch, SettingsChoice, SettingsMulti, SettingsChipRow, SettingsFooter } from './organisms/SettingsPanel.jsx'
/* the settings BODY as data — one call for the page, the drawer and a sheet
 * (user 2026-09-03: "lets normalise a component they can grab") */
export { default as SettingsSections } from './organisms/SettingsSections.jsx'
/* the rail kit (RailKit, kol-monitor 2026-10-24): the parts a Rail's content is built from. Its sections and rows are
 * LabeledControlSection and SettingsRow. @deprecated 2026-11-08: the RailSection / RailRow aliases below are retired by
 * the user's ruling ("I always called it labeledControl and LabeledControlSection… I never approved the rename") */
export { default as RailHeader } from './molecules/RailHeader.jsx'
/* Header — the one header, variant nav · property · modal · settings (plan-2026-11-12-one-header W1.1) */
export { default as Header } from './molecules/Header.jsx'
/* ButtonSplit — the main action, a divider and a ⌄ menu (plan-2026-11-12-one-header W4.1) */
export { default as ButtonSplit } from './molecules/ButtonSplit.jsx'
/* MenuFloat + MenuFloatRows — the float menu card and its rows, moved from kol-shell 2026-11-12 so ButtonSplit's float menu
 * is the same menu (plan-2026-11-12-one-header W6.1); kol-shell re-exports both */
export { default as MenuFloatRows, MenuFloat } from './molecules/MenuFloat.jsx'
export { RailTabs, RailHint, RailActions, RailFoot, RailNav } from './organisms/RailKit.jsx'
export { LabeledControlSection as RailSection, SettingsRow as RailRow } from './organisms/SettingsPanel.jsx'
export { default as SectionNewsletter } from './organisms/SectionNewsletter.jsx'
export { default as NewsletterBand } from './organisms/NewsletterBand.jsx'
export { default as ColumnBrowser, ResizeHandle } from './organisms/ColumnBrowser.jsx'
export { default as KindPreview } from './molecules/KindPreview.jsx'
/* MediaPlayer — the one player (2026-10-02): `variant` video · audio, `frame` for the Quick Look
 * window. Its aliases VideoSheet, AudioSheet, AudioPreview and AudioPlayer dropped in 0.412.0. */
export { default as MediaPlayer } from './molecules/MediaPlayer.jsx'
export { AudioTile, VideoTile, formatLength } from './molecules/PlayTile.jsx'
export { default as PlaybackBar } from './molecules/PlaybackBar.jsx'
export { default as QuickLookFrame } from './molecules/QuickLookFrame.jsx'
export { default as FileQuickLook } from './organisms/FileQuickLook.jsx'
export { default as FlipCard } from './utilities/FlipCard.jsx'
export { default as Kanban } from './organisms/Kanban.jsx'
export { default as SortableGrid } from './organisms/SortableGrid.jsx'
export { default as ProgressBar } from './atoms/ProgressBar.jsx'
export { default as formatAge } from './utilities/formatAge.js'
export { default as MediaTile } from './molecules/MediaTile.jsx'
export { default as RowMenuButton } from './molecules/RowMenuButton.jsx'
export { default as DocPage } from './molecules/DocPage.jsx'
export { default as DocFrontmatter } from './molecules/DocFrontmatter.jsx'
export { default as ProfileCard } from './molecules/ProfileCard.jsx'
export { parseFrontmatter, splitFrontmatter, joinFrontmatter } from '@kolkrabbi/kol-markdown'
export { readDraft, writeDraft, clearDraft, listDrafts, moveDrafts, DRAFTS_EVENT } from './utilities/localDrafts.js'
export { readCover } from './utilities/id3.js'
export { kindOf, extOf, isSystemFile, KINDS, KIND_LABEL, DEFAULT_KINDS, isSegment, groupSegments, groupVariants, posterFor, partition } from './utilities/mediaKinds.js'
export { nearestRatio, RATIOS } from './utilities/ratios.js'
/* the grab gesture — shared so kol-shell's NavRail and kol-framework's
 * useDragResize wear ONE implementation (OneGrabGestureBothRails, 2026-08-30) */
export { default as useGrabEdge } from './hooks/useGrabEdge.js'
export { default as markdownToHtml, inlineToHtml } from './utilities/markdownToHtml.js'
export { default as formatSize } from './utilities/formatSize.js'
export { default as imageToDataUrl, pickImage } from './utilities/imageToDataUrl.js'
export { default as RecordManager } from './organisms/RecordManager.jsx'
export { default as SpectrumGrid } from './organisms/SpectrumGrid.jsx'
export { default as Table } from './organisms/Table.jsx'
export { default as FileTable } from './organisms/FileTable.jsx'

// loaders (re-export — infrastructure, documented on /docs/loaders)
export { IconLoader, Icon } from '@kolkrabbi/kol-icons' // Icon = IconLoader's deprecated alias (2026-11-08)

// graphics (SVG illustration loader — globs its own ./graphics/svg/**)
export { default as Graphic, GRAPHICS } from './graphics/Graphic.jsx'
export { GRAPHIC_RAW } from './graphics/graphicData.js'

/* The glyph ladders, exported 2026-08-01. They were internal, so anything
 * OUTSIDE this package that pairs an icon with a label had to hardcode a
 * number — the shell header's tabs took `size={14}`, foundry's section header
 * took `20`, and neither could reference the rule it was meant to follow.
 * Cross-package imports go through the `@kolkrabbi/*` specifier (ARCHITECTURE
 * §3), so an export is the only way another package can obey the ladder. */
export { SOLO, ADJACENT, INDICATOR, INSET, glyphSize, indicatorSize, insetGlyph } from './hooks/glyphLadders.js'

// hooks
export { default as usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js'
export { default as useFloatPresence } from './hooks/useFloatPresence.js'
export { default as useReveal } from './hooks/useReveal.js'
export { default as useScrollSpy } from './hooks/useScrollSpy.js'
export { default as useScrollFade } from './hooks/useScrollFade.js'
/* the time set — Timeline · Month · Week · Day over one model (TimeSetAndSiteRailFade, 2026-10-29; kol-atlas's views) */
export { default as TimeSet } from './organisms/TimeSet.jsx'
export { timelineModel } from './organisms/time/model.js'
export { renderTimeline, mountTimeline, printTimeline } from './organisms/time/view.js'
export { default as useTilt } from './hooks/useTilt.js'
export { default as usePlayback } from './hooks/usePlayback.js'
export { default as useCoarsePointer } from './hooks/useCoarsePointer.js'
export { default as useLongPress } from './hooks/useLongPress.js'
export { default as useInViewAttention } from './hooks/useInViewAttention.js'
export { default as useAxisAnimation } from './hooks/useAxisAnimation.js'
export { useEyedropper, pickFromCanvasElement } from './hooks/useEyedropper.js'
/* The general form of `useCoarsePointer` / `usePrefersReducedMotion` — for a
 * STRUCTURAL responsive fork, where the markup itself changes and a stylesheet
 * cannot express it (ColumnBrowserStackMode, 2026-09-03). Sizes stay Tailwind's. */
export { default as useMediaQuery } from './hooks/useMediaQuery.js'
/* The two seams kol-client-olina asked for by name after copying both
 * (export-and-history-want-packaging, 2026-09-04). The SVG BUILDER is
 * deliberately absent — it welds to an app's own layer schema. */
export { svgToPngBlob, inlineFontFaces, embedFontFace, downloadBlob } from './hooks/svgExport.js'
export { default as useHistory } from './hooks/useHistory.js'
/* The rail gesture's other half. It lived in kol-framework until 2026-09-03 and
 * moved here for the same reason `useGrabEdge` did: kol-component's own
 * `EditorShell` needs resizable rails and cannot import framework. framework
 * re-exports it, so no consumer specifier changed. */
export { default as useDragResize } from './hooks/useDragResize.js'
/* one keyboard rule for every nav rail — `\` expand ↔ collapse, `⇧\` hide ↔ show (RailShortcutsAllFrames, 2026-11-04);
 * AppShell, FloatLayout and kol-framework's SiteLayout call it with their own setters */
export { default as useRailKeys, RAIL_KEYS, railShortcuts } from './hooks/useRailKeys.js'
export { default as usePlaceholders } from './hooks/usePlaceholders.js'
export { resolveCssVar, resolveCssColor, isLight } from './hooks/cssVar.js'

// color math (support module — HSL/hex conversion + harmony generation)
export {
  hexToHsl, hslToHex, rgbToHex, normHue, hexToHsva, hsvaToHex,
  HARMONIES, harmonyById, harmonyColors, generateHarmony,
  SEED_MODE_IDS, seedHarmony,
} from './hooks/colorMath.js'
// kol-fxr's tool windows, lifted (plan-2026-12-08-ds-owns-the-ui 3.2): the window frame and the rail-tab pane
export { default as WindowFrame, THIN_SCROLL } from './organisms/WindowFrame.jsx'
export { default as WindowGenerator } from './organisms/WindowGenerator.jsx'
export { default as WindowPane } from './organisms/WindowPane.jsx'
export { default as WindowExport } from './organisms/WindowExport.jsx'
export { default as MotionWindow } from './organisms/MotionWindow.jsx'
export { default as WindowColorModes } from './organisms/WindowColorModes.jsx'
export { default as ModalColorModes } from './organisms/ModalColorModes.jsx'
export { PaletteBody } from './organisms/PaletteBody.jsx'
export { default as WindowFile } from './organisms/WindowFile.jsx'
export { default as WindowAssets } from './organisms/WindowAssets.jsx'
export { default as WindowColor } from './organisms/WindowColor.jsx'
export { default as WindowSwatches } from './organisms/WindowSwatches.jsx'
export { default as WindowVersions } from './organisms/WindowVersions.jsx'
export { default as WindowSaveAs } from './organisms/WindowSaveAs.jsx'
export { default as WindowBatchExport } from './organisms/WindowBatchExport.jsx'
export { default as WindowLayerEffects } from './organisms/WindowLayerEffects.jsx'
export { default as WindowBaking } from './organisms/WindowBaking.jsx'
/* kol-fxr's deck and tuner chrome (plan-2026-12-08-ds-owns-the-ui 3.2); DeckScreenChrome is kol-shell's (its dock is ToolRail) */
export { default as DeckSections, TemplateWindow } from './organisms/DeckSections.jsx'
export { default as WindowNewSlide } from './organisms/WindowNewSlide.jsx'
export { default as PresentChrome } from './organisms/PresentChrome.jsx'
export { default as TunerScreenChrome } from './organisms/TunerScreenChrome.jsx'
export { default as WindowExportFrame } from './organisms/WindowExportFrame.jsx'
// kol-fxr's type lab, lifted (plan-2026-12-08-ds-owns-the-ui 3.2): its glyph cell, left bar, panels, font window and screen chrome
export { default as GlyphCell, GlyphArt, LABELS as GLYPH_LABELS, labelFill, midCut } from './atoms/GlyphCell.jsx'
export { default as RailResize, useRailResize, RailResizeSplit } from './utilities/RailResize.jsx'
export { EditBar, FontBar, narrow as narrowGlyphs, pickTitle as glyphPickTitle, FILTERS as GLYPH_FILTERS } from './organisms/LeftBar.jsx'
export { default as StrokePanel, ENDS as STROKE_ENDS, JOINS as STROKE_JOINS } from './organisms/StrokePanel.jsx'
export { default as TransformationsPanel } from './organisms/TransformationsPanel.jsx'
export { default as FontWindow } from './organisms/FontWindow.jsx'
export { default as TypeScreenChrome, FONT_TAB } from './organisms/TypeScreenChrome.jsx'
export { TypeInfoLetter, TypeInfoSelection } from './organisms/TypeInfoBoxes.jsx'
export { default as RailRecipe } from './organisms/RailRecipe.jsx'
// kol-fxr's editor windows, popovers and the randomiser, lifted (plan-2026-12-08-ds-owns-the-ui 3.2): the engine arrives as props
export { default as WindowHistory } from './organisms/WindowHistory.jsx'
export { default as WindowNavigator } from './organisms/WindowNavigator.jsx'
export { default as WindowOutput } from './organisms/WindowOutput.jsx'
export { default as WindowStroke } from './organisms/WindowStroke.jsx'
export { default as ModalRollScopes } from './organisms/ModalRollScopes.jsx'
export { default as StepPicker } from './organisms/StepPicker.jsx'
export { EntryScreen, CategoryScreen, EffectScreen, SourceScreen, useSheetFrame } from './organisms/RandomiserScreens.jsx'
export { default as RailRandomiser } from './organisms/RailRandomiser.jsx'
export { default as WindowLineSwell } from './organisms/WindowLineSwell.jsx'
export { default as LineSwellSettings } from './organisms/LineSwellSettings.jsx'
export { default as PopoverStroke, EndPointSelect } from './organisms/PopoverStroke.jsx'
export { default as PopoverEffect } from './organisms/PopoverEffect.jsx'
export { default as PopoverPaint, PopoverSolid } from './organisms/PopoverPaint.jsx'
export { default as PopoverStyles } from './organisms/PopoverStyles.jsx'
export { default as PopoverTypeSettings } from './organisms/PopoverTypeSettings.jsx'
export { default as RailFind } from './organisms/RailFind.jsx'
export { default as RailFile } from './organisms/RailFile.jsx'
export { default as PresentFrame } from './organisms/PresentFrame.jsx'
export { RailAct, RailHeadAct, RailHeadSplit, RailDim, RailField, RailFieldMode, RailAlignment, RailPosition, RailSizeRow, RailLayout, RailAppearance, RailHeaderActions, RailPaintField, RailStrokeLine } from './organisms/RailSections.jsx'
export { RailForms, RailCameraPoses } from './organisms/RailLabs.jsx'
export { default as RailEffectRow } from './organisms/RailEffectRow.jsx'
// kol-fxr's rails, cards and panels, lifted (plan-2026-12-08-ds-owns-the-ui 3.2): the folder card, the Pages and Layers
// rail, the tweaks rail, the kinetic and effect panels, Monitor's two rails; the engine arrives as props
export { default as FolderCard } from './molecules/FolderCard.jsx'
export { default as LeftRail, RailPill } from './organisms/LeftRail.jsx'
export { default as RailTweaks } from './organisms/RailTweaks.jsx'
export { default as KineticPanel } from './organisms/KineticPanel.jsx'
export { default as EffectBody, EFFECT_TABS, StackCards, EffectChips, EffectSourceCard } from './organisms/EffectBody.jsx'
export { default as RailModules } from './organisms/RailModules.jsx'
export { default as RailRack } from './organisms/RailRack.jsx'
// kol-fxr's phone kit (src/editor/mobile, plan-2026-12-08-ds-owns-the-ui 3.2): the parts KOL lacked; the screens are kol-shell's
export { default as MobileLargeTitle } from './molecules/MobileLargeTitle.jsx'
export { default as MobileThumbnail } from './atoms/MobileThumbnail.jsx'
export { default as MobileSectionHeader } from './atoms/MobileSectionHeader.jsx'
export { default as MobileEmptyState } from './atoms/MobileEmptyState.jsx'
export { default as MobileTitlePill } from './atoms/MobileTitlePill.jsx'
export { default as TooltipMobile } from './atoms/TooltipMobile.jsx'
export { default as MobileFileRow } from './molecules/MobileFileRow.jsx'
export { default as MobileFileCard } from './molecules/MobileFileCard.jsx'
export { default as MobileNotification } from './molecules/MobileNotification.jsx'
export { default as MobileAnnouncementCard } from './molecules/MobileAnnouncementCard.jsx'
export { default as MobileActionsPill } from './molecules/MobileActionsPill.jsx'
