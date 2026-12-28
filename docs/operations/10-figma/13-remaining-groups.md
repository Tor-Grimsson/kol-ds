---
title: Remaining groups
type: reference
status: draft
created: 2026-12-23
updated: 2026-12-26
description: Remaining showcase groups, gathered for the cut
aliases:
  - figma remaining groups
  - remaining groups
  - later groups
tags:
  - domain/figma
  - domain/components
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[12-organisms|Organisms]]"
---

# Remaining groups

Everything else the showcase lists, read 2026-12-23 in the old library (`n48kE2bJtrFjl7wxst30xH`): Charts, Files, Workbox, Alignment, Bezier, Canvas, Color, Stroke, Functions, Analog, Time, Foundry and Phone. Eight piles, 137 masters, 52 of them listed on a showcase page. All were cut to the rebuilt file 2026-12-23: the Organisms pile (40) first, then the other seven (97) from one section named `Cut to rebuild`.

## Rebuilt file

The table also lists the Functions and Analog masters, which never sat in a pile.

All 137 masters are in the rebuilt file (`pkH8n7uJB7rIZltD92GtFk`), pasted and grouped 2026-12-23: 110 on the library pages, 27 on `_held`, of which ten went to `_trash`, two to Molecules and seven to Layouts 2026-12-25; the last eight went to `_trash` the same day and `_held` is empty. One row per master on a library page, the Organisms pile first. Flags are what the next step corrects against the code: the doc header names another folder than the code's (`packages/` before each path), sizes or colours drawn as variants. Every two-value variant is true/false, and no master is in the file twice. Treated means checked against the code in the browser, dark and light, and cut to the variants that change layout.

| Master | Figma page | Showcase page | Variants | Flags |
|---|---|---|---|---|
| MediaViewer | Files | none, Files nests it | 3 | treated 2026-12-24 |
| _MediaViewer/chip | Files | none, MediaViewer nests it | 1 | treated 2026-12-24; renamed 2026-12-25, was MediaViewerChip |
| TransformationsPanel | Alignment | TransformationsPanel | 1 | treated 2026-12-24 |
| OriginPicker | Alignment | OriginPicker | 6 | treated 2026-12-24 |
| Bezier | Bezier | Bezier | 2 | treated 2026-12-24 |
| PathNodeOverlay | Bezier | PathNodeOverlay | 1 | treated 2026-12-24 |
| CanvasEditor | Canvas | Canvas | 1 | treated 2026-12-24 |
| CanvasGuides | Canvas | CanvasGuides | 1 | treated 2026-12-24 |
| CanvasRuler | Canvas | CanvasRuler | 2 | treated 2026-12-24 |
| SelectionMeasure | Canvas | SelectionMeasure | 2 | treated 2026-12-24 |
| CanvasFrame | Canvas | none | 1 | treated 2026-12-24 |
| PickerFill | Color | PickerFill | 5 | treated 2026-12-24; gained `swatches` 2026-12-25, `51:48309` |
| ObjectControlGradient | Color | PickerFill | 5 | treated 2026-12-24 |
| PaletteGenerator | Color | PaletteGenerator | 1 | treated 2026-12-24 |
| PickerColor | Color | none | 3 | treated 2026-12-24 |
| SBSquare | Color | none | 1 | treated 2026-12-24 |
| HueStrip | Color | none | 1 | treated 2026-12-24 |
| AlphaStrip | Color | none | 1 | treated 2026-12-24 |
| _PickerColor/GreyStrip | Color | none | 1 | treated 2026-12-24; renamed 2026-12-25, was GreyStrip |
| Stroke | Stroke | Stroke | 3 | treated 2026-12-24 |
| TimelineDock | Time | TimelineDock | 2 | its toolbar is TimelineDock/toolbar 2026-12-24 |
| TimelineDock/toolbar | Time | none, TimelineDock nests it | 1 | new 2026-12-24 |
| TimeStrip | Time | TimeStrip | 2 | treated 2026-12-24 |
| Transport | Time | Transport | 1 | treated 2026-12-24 |
| PhoneRail | Phone | PhoneRail | 1 | treated 2026-12-24 |
| PhoneTopBar | Phone | PhoneRail | 1 | treated 2026-12-24 |
| PhoneButton | Phone | PhoneRail | 1 | treated 2026-12-24 |
| PhoneCatalog | Phone | PhoneRail | 1 | treated 2026-12-24 |
| PhoneHoldButton | Phone | PhoneRail | 1 | treated 2026-12-24 |
| PhoneNav | Phone | PhoneNav | 1 | new 2026-12-25, `558:33382` |
| _PhoneNav/tab | Phone | PhoneNav | 1 | new 2026-12-25, `558:33377`, the part inside PhoneNav; renamed 2026-12-25, was _PhoneNavTab |
| FloatActionMenu | Layouts | FloatActionMenu | 4 | redrawn from Button and MenuPanel and moved off `_held` 2026-12-25, `51:65008` |
| ContentRow | Molecules | ContentRow | 8 | rebuilt and moved off `_held` 2026-12-25, `51:63895` |
| ContentCard | Molecules | ContentCard | 9 | rebuilt and moved off `_held` 2026-12-25, `51:63970` |
| ZoomBar | Canvas | ZoomBar | 1 | new 2026-12-25, `584:1763`; `children` and `actions` are slots |
| SpecList | Molecules | none | 1 | new 2026-12-25, `583:31598`; its rows touch, as the code |
| SpecList/row | Molecules | none, SpecList nests it | 1 | new 2026-12-25, `583:31593` |
| PageShell | Layouts | none | 8 | rebuilt and moved off `_held` 2026-12-25, `51:64390` |
| AppShell | Layouts | none | 5 | rebuilt and moved off `_held` 2026-12-25, `51:64708` |
| ShellLayout | Layouts | none | 2 | rebuilt and moved off `_held` 2026-12-25, `51:64822`; the docs and site bars are not drawn |
| ShellHeader | Layouts | none | 2 | new 2026-12-25, `571:4381`, the default bar inside ShellLayout |
| SiteLayout | Layouts | none | 3 | rebuilt and moved off `_held` 2026-12-25, `51:64640` |
| WebsiteLayout | Layouts | none | 2 | rebuilt and moved off `_held` 2026-12-25, `51:64607` |
| CatalogGrid | Layouts | CatalogGrid | 3 | rebuilt and moved off `_held` 2026-12-25, `51:65865`; its slot wraps, a Figma slot cannot be a grid |
| _PhoneCatalog/row | Phone | none | 1 | treated 2026-12-24; renamed 2026-12-25, was _PhoneCatalogRow |
| CanvasStudio | Layouts | none | 2 |  |
| _CanvasStudio/case | Layouts | none | 1 | renamed 2026-12-25, was Case |
| ContentFilters | Layouts | none | 4 |  |
| DocumentHeader | Layouts | none | 1 | path: framework/src/DocumentHeader.jsx, header says Organisms |
| HubSettingsRail | Layouts | none | 4 | path: shell/src/HubSettingsRail.jsx, header says Organisms |
| NavRail | Layouts | none | 5 | the collapsed site rail added 2026-12-25, `571:2212` |
| NavRail/item | Layouts | none | 2 | path: no code file of this name |
| NavRail/row | Layouts | none | 2 | path: no code file of this name |
| SettingsPanel | Layouts | none | 2 |  |
| _ShellLayout/nav-column | Layouts | none | 1 | renamed 2026-12-25, was ShellNavColumn |
| SiteHero | Layouts | none | 1 | path: framework/src/SiteHero.jsx, header says Organisms |
| WebsiteFooter | Layouts | none | 2 | path: no code file of this name |
| WebsiteNavbar | Layouts | none | 2 | path: no code file of this name |
| TopStats | Charts | Chart | 3 | treated 2026-12-24 |
| Histogram | Charts | Chart | 2 | treated 2026-12-24; gained `current` 2026-12-25, `614:3549` |
| LineChart | Charts | Chart | 1 | treated 2026-12-24 |
| TrendChart | Charts | Chart | 1 | treated 2026-12-24 |
| ChartHead | Charts | Chart | 1 | treated 2026-12-24 |
| ChartWithLegend | Charts | Chart | 0 | retired to `_trash` 2026-12-25, now a TrendChart with a Legend under it |
| Legend | Charts | Chart | 2 | treated 2026-12-24; gained `dots` 2026-12-25, `614:3492` |
| WeeklyBars | Charts | Chart | 0 | retired to `_trash` 2026-12-25, now Histogram `current` |
| FunnelChart | Charts | Chart | 1 | treated 2026-12-24 |
| Heatmap | Charts | Chart | 2 | treated 2026-12-24 |
| CalendarHeatmap | Charts | Chart | 1 | treated 2026-12-24 |
| DonutChart | Charts | Chart | 1 | treated 2026-12-24 |
| ScatterPlot | Charts | Chart | 1 | treated 2026-12-24 |
| Sparkline | Charts | Chart | 1 | treated 2026-12-24 |
| WorldMap | Charts | Chart | 1 | treated 2026-12-24 |
| JourneyExplorer | Charts | Chart | 1 | treated 2026-12-24 |
| ProportionBar | Charts | Chart | 1 | treated 2026-12-24 |
| StatTiles | Charts | none, Chart nests it | 3 | treated 2026-12-24; gained `metric` 2026-12-25, `51:63192` |
| _StatTiles/tile | Charts | none, StatTiles nests it | 2 | treated 2026-12-24; renamed 2026-12-25, was StatTile |
| DeltaBadge | Charts | none, Chart nests it | 2 | treated 2026-12-24 |
| _Card/head | Charts | none, Chart nests it | 1 | treated 2026-12-24; renamed 2026-12-25, was CardHead |
| _Card/tab | Charts | none, CardHead nests it | 1 | treated 2026-12-24; renamed 2026-12-25, was CardTab |
| MenuMore | Charts | none, CardHead nests it | 1 | treated 2026-12-24 |
| SearchInput | Charts | none, Chart nests it | 0 | retired to _trash 2026-12-24, users moved to Input |
| CalendarScale | Charts | none, Chart nests it | 1 | treated 2026-12-24 |
| Files | Files | Files | 3 | treated 2026-12-24 |
| FileRow | Files | Files | 1 | treated 2026-12-24 |
| ColumnBrowser | Files | Files | 2 | treated 2026-12-24 |
| MediaTile | Files | Files | 2 | treated 2026-12-24 |
| OptionRow | Files | none, a Files part nests it | 4 | treated 2026-12-24 |
| RowMenuButton | Files | none, a Files part nests it | 0 | retired to _trash 2026-12-24 |
| ContentText | Files | none, a Files part nests it | 14 | treated 2026-12-24 |
| ColumnBrowser/row | Files | none, ColumnBrowser nests it | 2 | treated 2026-12-24 |
| ColumnBrowser/tile | Files | none, ColumnBrowser nests it | 1 | treated 2026-12-24 |
| ColumnBrowser/column | Files | none, ColumnBrowser nests it | 1 | treated 2026-12-24 |
| ColumnBrowser/preview | Files | none, ColumnBrowser nests it | 2 | treated 2026-12-24 |
| _ColumnBrowser/fact | Files | none, a Files part nests it | 1 | treated 2026-12-24; renamed 2026-12-25, was PreviewFact |
| FullscreenOverlay | Files | none, MediaViewer nests it | 1 | treated 2026-12-24 |
| Schedule | Workbox | Schedule | 4 | treated 2026-12-24 |
| ScheduleDate | Workbox | none, Schedule nests it | 0 | retired to _trash 2026-12-24, a plain layer in Schedule as in the code |
| AlignmentGrid | Alignment | AlignmentGrid | 2 | treated 2026-12-24 |
| TabsDocument | Canvas | TabsDocument | 2 | treated 2026-12-24 |
| ToolRail | Canvas | ToolRail | 4 | treated 2026-12-24 |
| _TabsDocument/tab | Canvas | none, TabsDocument nests it | 2 | treated 2026-12-24; renamed 2026-12-25, was TabsDocumentTab |
| SliderStops | Color | PickerFill | 1 | treated 2026-12-24 |
| Eyedropper | Color | Eyedropper | 1 | treated 2026-12-24 |
| Swatch | Color | Swatch | 1 | treated 2026-12-24 |
| SwatchStack | Color | SwatchStack | 7 | treated 2026-12-24; gained `children` 2026-12-25, `51:62815` |
| SwatchCaption | Color | Swatch | 2 | built from the code 2026-12-24 |
| SwatchTile | Color | Swatch | 2 | built from the code 2026-12-24 |
| ColorRamp | Color | Swatch | 1 | built from the code 2026-12-24 |
| SwatchControls | Color | Swatch | 0 | retired to `_trash` 2026-12-25, now SwatchStack `children` |
| PaletteHarmonyWheel | Color | PaletteGenerator | 1 | built from the code 2026-12-24 |
| _SliderStops/thumb | Color | none, SliderStops nests it | 1 | treated 2026-12-24; renamed 2026-12-25, was _SliderStopsThumb |
| SwatchGrid | Color | none, PickerFill nests it | 1 | treated 2026-12-24 |
| ColorInputRow | Stroke | none, Stroke nests it | 4 | treated 2026-12-24 |
| ColorSwatch | Stroke | none | 0 | retired to _trash 2026-12-24, users moved to Swatch |
| TransparentX | Stroke | none, Swatch nests it | 1 | treated 2026-12-24 |
| Timecode | Time | Timecode | 1 | treated 2026-12-24 |
| GlyphMetrics | Foundry | GlyphMetrics | 1 | treated 2026-12-24 |
| TypeTester | Foundry | TypeTester | 1 | treated 2026-12-24 |
| VariableLoader | Foundry | VariableLoader | 1 | treated 2026-12-24 |
| VariablePlayer | Foundry | VariablePlayer | 2 | treated 2026-12-24 |
| FunctionPlot | Functions | FunctionPlot | 2 | treated 2026-12-24 |
| ControlKnob | Analog | ControlKnob | 24 | treated 2026-12-24 |
| ControlKnobGroup | Analog | ControlKnobGroup | 19 | treated 2026-12-24 |
| FlipToggle | Analog | FlipToggle | 10 | treated 2026-12-24 |
| RockerSwitch | Analog | FlipToggle | 2 | built from the code 2026-12-24 |
| JackSocket | Analog | JackSocket | 2 | treated 2026-12-24 |
| LabeledJack | Analog | JackSocket | 4 | built from the code 2026-12-24 |
| PatchCableOverlay | Analog | JackSocket | 1 | built from the code 2026-12-24 |
| KnobCv | Analog | JackSocket | 3 | built from the code 2026-12-24; gained `slider` 2026-12-25, `355:1506` |
| SliderCv | Analog | JackSocket | 0 | retired to `_trash` 2026-12-25, now KnobCv `slider` |
| ParamBindDot | Analog | ControlKnob | 2 | built from the code 2026-12-24 |
| LED | Analog | LED | 2 | treated 2026-12-24 |
| LedKey | Analog | LED | 1 | built from the code 2026-12-24 |
| LedKeyGrid | Analog | LED | 0 | retired to `_trash` 2026-12-25, now a LedKey for each |
| LedToggle | Analog | LED | 4 | built from the code 2026-12-24 |
| XYPad | Analog | XYPad | 1 | treated 2026-12-24 |
| ThemeToggle | Layouts | none | 7 | path: framework/src/ThemeToggle.jsx, header says Atoms; sizes as variants: xs, sm, md, lg |
| FpsChip | Layouts | none | 1 | renamed 2026-12-25, was FpsReadout |
| SectionText | Layouts | none | 17 | sizes as variants: `headlineSize` |
| SettingsMulti | Layouts | none | 2 | path: drawn in component/src/organisms/SettingsPanel.jsx, header says Molecules; gained `chips` 2026-12-25, `625:71085` |
| SettingsChoice | Layouts | none | 0 | retired to `_trash` 2026-12-25, now MenuDropdown at full width |
| _TabsRow/tab | Layouts | none | 18 | renamed 2026-12-25, was Tab |
| Image | Molecules | none | 1 | path: component/src/atoms/Image.jsx |
| ContentMedia | Molecules | none | 1 |  |
| AssetPlaceholder | Molecules | none | 1 | path: component/src/utilities/AssetPlaceholder.jsx |
| MenuFilter | Molecules | none, nothing nests it | 1 | path: drawn in component/src/molecules/Menu.jsx |
| ProsePreview | Molecules | none, nothing nests it | 2 | path: component/src/utilities/ProsePreview.jsx |
| PopoverLayer | Molecules | none, nothing nests it | 1 | path: drawn in component/src/utilities/Popover.jsx |
| CurveEditor | Bezier | none | 1 | new 2026-12-25, `621:71613`, built from the code |
| DashChartCard | Charts | none | 5 | new 2026-12-25, `624:43573`, built from the code |
| DashMetricCard | Charts | none | 2 | new 2026-12-25, `620:78034`, built from the code |
| DashStackedBarCard | Charts | none | 2 | new 2026-12-25, `624:43685`, built from the code |
| RankedList | Charts | none | 4 | new 2026-12-25, `621:71196`, built from the code |
| DocumentEditor | Files | none | 1 | new 2026-12-25, `625:73498`, built from the code |
| FileTable | Files | none | 1 | new 2026-12-25, `620:71608`, built from the code |
| FolderCard | Files | none | 1 | new 2026-12-25, `620:71575`, built from the code |
| MediaLibrary | Files | none | 2 | new 2026-12-25, `625:74757`, built from the code |
| BrowseBar | Layouts | none | 2 | new 2026-12-25, `621:75919`, built from the code |
| BrowseControls | Layouts | none | 1 | new 2026-12-25, `621:75723`, built from the code |
| DocHeader | Layouts | none | 1 | new 2026-12-25, `621:75947`, built from the code |
| DocSection | Layouts | none | 1 | new 2026-12-25, `621:75970`, built from the code |
| DocsCards | Layouts | none | 1 | new 2026-12-25, `621:75994`, built from the code |
| DocsCopyPage | Layouts | none | 1 | new 2026-12-25, `621:76051`, built from the code |
| DocsHome | Layouts | none | 1 | new 2026-12-25, `621:76154`, built from the code |
| DocsRail | Layouts | none | 1 | new 2026-12-25, `621:76237`, built from the code |
| DocsSearchField | Layouts | none | 1 | new 2026-12-25, `621:76096`, built from the code |
| DocsTopRail | Layouts | none | 2 | new 2026-12-25, `621:76469`, built from the code |
| DocumentIndex | Layouts | none | 1 | new 2026-12-25, `621:76497`, built from the code |
| PageHero | Layouts | none | 1 | new 2026-12-25, `625:71061`, built from the code |
| ShortcutsOverlay | Layouts | none | 1 | new 2026-12-25, `625:70500`, built from the code |
| TakeoverMenu | Layouts | none | 2 | new 2026-12-25, `621:76685`, built from the code |
| WalkthroughPanel | Layouts | none | 1 | new 2026-12-25, `621:76565`, built from the code |
| OutputFrame | Layouts | OutputFrame | 1 | new 2026-12-26, `672:25366`, built from the code |
| MobileAnnouncementCard | Phone | none | 2 | new 2026-12-25, `618:33629`, built from the code |
| MobileFileRow | Phone | none | 2 | new 2026-12-25, `618:33677`, built from the code |
| MobileLargeTitle | Phone | none | 2 | new 2026-12-25, `618:33532`, built from the code |
| MobileNotification | Phone | none | 1 | new 2026-12-25, `618:33560`, built from the code |
| MobileSectionHeader | Phone | none | 3 | new 2026-12-25, `618:33471`, built from the code |
| MobileThumbnail | Phone | none | 4 | new 2026-12-25, `618:33427`, built from the code |
| MobileTitlePill | Phone | none | 1 | new 2026-12-25, `618:33503`, built from the code |
| PhoneTitleBar | Phone | PhoneScreen | 1 | new 2026-12-26, `665:1102`, built from the code |
| PhoneFootBar | Phone | PhoneScreen | 2 | new 2026-12-26, `665:1250`, built from the code |
| _PhoneFootBar/press | Phone | PhoneScreen | 2 | new 2026-12-26, `665:1121`, built from the code; the part inside PhoneFootBar |
| PhoneTabs | Phone | PhoneScreen | 2 | new 2026-12-26, `665:1270`, built from the code |
| _PhoneTabs/tab | Phone | PhoneScreen | 2 | new 2026-12-26, `665:1255`, built from the code; the part inside PhoneTabs |
| PhoneCard | Phone | PhoneScreen | 2 | new 2026-12-26, `668:1674`, built from the code |
| PhoneFigures | Phone | PhoneScreen | 1 | new 2026-12-26, `668:1461`, built from the code |
| _PhoneFigures/figure | Phone | PhoneScreen | 2 | new 2026-12-26, `668:1441`, built from the code; the part inside PhoneFigures |
| PhoneTable | Phone | PhoneScreen | 1 | new 2026-12-26, `668:1557`, built from the code |
| _PhoneTable/head | Phone | PhoneScreen | 1 | new 2026-12-26, `668:1489`, built from the code; the part inside PhoneTable |
| _PhoneTable/row | Phone | PhoneScreen | 4 | new 2026-12-26, `668:1526`, built from the code; the part inside PhoneTable |
| _PhoneTable/cell | Phone | PhoneScreen | 2 | new 2026-12-26, `668:1479`, built from the code; the part inside PhoneTable |
| PhoneValueRow | Phone | PhoneScreen | 2 | new 2026-12-26, `668:1474`, built from the code |
| PhoneChips | Phone | PhoneScreen | 2 | new 2026-12-26, `668:1613`, built from the code |
| _PhoneChips/action | Phone | PhoneScreen | 2 | new 2026-12-26, `668:1565`, built from the code; the part inside PhoneChips |
| _PhoneChips/chip | Phone | PhoneScreen | 2 | new 2026-12-26, `668:1570`, built from the code; the part inside PhoneChips |
| PhoneStepper | Phone | PhoneScreen | 1 | new 2026-12-26, `668:1621`, built from the code |
| PhonePress | Phone | PhoneScreen | 2 | new 2026-12-26, `669:1797`, built from the code; draws its own box, not a Button |
| PhoneListRow | Phone | PhoneScreen | 2 | new 2026-12-26, `669:1807`, built from the code |
| PhoneRow | Phone | PhoneRail | 2 | new 2026-12-26, `669:1820`, built from the code |
| PhoneCaption | Phone | PhoneScreen | 1 | new 2026-12-26, `669:1822`, built from the code |
| PhoneHero | Phone | PhoneScreen | 1 | new 2026-12-26, `669:1825`, built from the code |
| TimeSet | Time | none | 4 | new 2026-12-25, `624:45430`, built from the code |
| Kanban | Workbox | none | 1 | new 2026-12-25, `621:67105`, built from the code |
| KanbanColumn | Workbox | none | 1 | new 2026-12-25, `621:67010`, built from the code |
| TaskCard | Workbox | none | 3 | new 2026-12-25, `621:66979`, built from the code |

### Slots added for the showcase pages

| Master | Slot |
|---|---|
| Sparkline, ProportionBar | the drawing |
| CanvasRuler | `top`, `left` |
| CanvasGuides | `guides` |
| Bezier, FunctionPlot | `drawing` |
| XYPad | `pad` |
| TimelineDock | `ruler`, `lanes`, `lane 1`, `lane 2` |

### Still pointing at the old library

Counted 2026-12-24, instances placed on the library pages. Charts, Files, Workbox, Alignment, Bezier, Canvas, Color, Stroke, Functions, Analog, Time, Foundry and Phone have none.

| What | Where | Count |
|---|---|---|
| kolkrabbi logomark and wordmark | NavRail 3, WebsiteNavbar 2 | 5 |

Colours with no variable here, on a master's own layers:

| Token | Where |
|---|---|
| `--kol-ui-selected` | MediaTile, ColumnBrowser/tile, NavRow, StepList and LayerRow, drawn exactly in dark and light with three plain fills; PickerFill, the picked stop row |
| `--kol-ui-card` | TopStats, drawn exactly in dark and light with three plain fills |
| `--kol-ui-field` at 50% | ColumnBrowser/row 2 |
| `--kol-color-ab-black` | FullscreenOverlay 1, and at 48% CloseButton 1 |
| `--kol-modal-dim` | PopoverLayer 1 |
| `--kol-app-well` | PickerFill, the image, video and pattern wells |
| `--kol-ui-field-deep` | _SliderStopsThumb |
| `--kol-ui-track`, `--kol-ui-track-active` | TabsDocument, the bar and the open tab |
| `--kol-ui-ruler-ink` | CanvasRuler, plain |
| the stop flag's light grey, d6d6d6 | ObjectControlGradient |
| `--kol-color-absolute-white` | a doc frame on Molecules 1 |
| status error and success tints | SegmentedField 2 |
| the hero overlay mix | SiteHero 1 |
| the hardware blacks and greys: 17181a, 333333, 161616, 050505, 2e2e2e, 060606, 0e0e0e, 141414, and black and white at part strength | ControlKnob, ControlKnobGroup |
| the lit marks: f4cafc, e4ddfe, fdf0ff at part strength | ControlKnobGroup |
| the white mark, ffffff | RockerSwitch |
| `--kol-ctl-cable`, f59e0b | PatchCableOverlay |
| the lit wash, e74c3c at 15% | LedKey |

### What looks different after the swap

- Labels the old file drew at weight 500 are lighter in light mode: the file has no weight variable.
- ToolRail's split tools show the chevron when the rail lies down and the small corner mark when it stands, as in the code.
- Playback and search placeholders are the real icons.
- VariableLoader and VariablePlayer draw the slider knob at 50%, the slider master's fixed place.
- Timecode and Transport's field are up to 6.5 narrower: Figma cannot set equal-width figures.
- MediaViewer's window uses QuickLookFrame directly.

### On `_held`

Empty since 2026-12-25. The last eight are in `_trash` section `568:14168`, with the `_` prefix: AccountForm 8, AppHub 3, AppStudio 2, HubHome 6, HubSettings 3, CatalogPage 14, StudioCreate 2, StudioDetail 2. No library page used any of them. AccountForm is one new master on Organisms; the six pages are screens, below.

### Hub screens

Page `Screens: hub` (`585:2840`), section `hub` (`585:2841`). Each is 1440 by 900, one instance of its frame with the slots filled by library parts.

| Screen | Node | Frame |
|---|---|---|
| hub-landing | `585:2842` | AppShell |
| hub-app | `585:2843` | AppShell |
| hub-home | `585:2844` | AppShell |
| hub-settings | `585:2845` | AppShell |
| hub-catalog | `585:2846` | PageShell |
| hub-create | `585:2847` | PageShell |
| hub-detail | `585:2848` | PageShell |

hub-app and hub-home are the same page, in Recent and in Saved. The rail is 48 as the code; the NavRail master is 49. SectionText has no slot beside its title, so FloatActionMenu is placed on its own. ContentFilters' buttons are the code's 24, and its closed search is an Input 28 wide.

Nine left for `_trash` 2026-12-25, whole sets with the `_` prefix, in section `_held trashed 2026-12-25` (`552:93439`): PageHeader 3, ActionButton 4, SiteLayoutTocSlot 1, VariantsControl 1, VariantsControl/axis 1, VariantsControl/cell 2, MenuFloat 1, MenuFloatRows 1, AppFloatNav 9. No library page uses any of them. TabsRow stacked followed the same day, into section `_Held masters, what left 2026-12-25` (`568:14168`), with a copy of each rebuilt master as it was and the variants that were cut.

These masters, now in `_trash` themselves, still nest a trashed one:

| Trashed master | Still in |
|---|---|
| PageHeader | HubSettings, StudioCreate, and the page slots of AppHub, HubHome and CatalogPage |
| VariantsControl, axis and cell | CatalogPage |
| AppFloatNav, with TabsRow stacked inside it | AppStudio, HubHome |
| ContentMedia, an old copy | AppHub, HubHome |

## Held verdicts

Twelve masters read against the code, 2026-12-25. He gave his go the same day. The four frames, PageShell and CatalogGrid are rebuilt since, so their "master today" notes describe the old drawing; the six screens are built and AppStudio's master is in `_trash`.

4 frames, 1 part, 6 screens, 1 out.

| Master | Verdict | What the code draws itself | What it takes | Props that change layout | Depth, master against code | Trashed masters inside |
|---|---|---|---|---|---|---|
| AppShell | frame | A ground, the rail, the content column; on a phone PhoneNav, or a drawer with its button and scrim | `children` | `touch`, `railHidden`, `railTrigger`, `drawerBelow`, `barHiddenOn`, `railComponent`, `rail` | 8 against 2, to the page | AppFloatNav |
| AppHub | screen | No element of its own: AppShell with a page in it, and the search, shortcuts, media and settings overlays | `children`, the tool | none of its own; `shell` passes AppShell's | 8 against 4, to the card grid | PageHeader, ActionButton, ContentMedia, AppFloatNav |
| AppStudio | out | Nothing: AppHub with five fixed routes | page data | none of its own; `shell` passes AppShell's | 4 against 0 | AppFloatNav |
| ShellLayout | frame | The bar, the left rail column, the page column, the right rail column, the overlays | `siteMark`, `mark`, `brand`, `renderSidebar`, `defaultTocContent`, `actions`, `barTools`, the route | `bar`; the rails and bars also hide from saved settings, not props | 4 against 4, to the bar's buttons | none |
| SiteLayout | frame | The grid, SideNav, the page plane, the right rail, the phone drawer with its button and scrim | `header`, `footer`, `defaultTocContent`, the route | `bare`, `defaultTocContent` (adds a column), `sideNav` | 3 against 2 and the route, to the page | SiteLayoutTocSlot |
| WebsiteLayout | frame | A ground, a skip link, the fixed bar, the footer, the cursor layer | `children` or the route, `tools` | `hideChrome` | 6 against 1, to the page | none |
| HubHome | screen | Signed in, nothing: CatalogPage filled. Signed out, a full-window stage with the mark, the menu button and the sign-in form | files as data, `stage`, `touch.doors` | `signedOut`, `signInForm`, `actionsInBar`, `touch` | 5 against 2, to the card grid | PageHeader, ActionButton, ContentMedia, AppFloatNav |
| HubSettings | screen | A two-column body; the page around it is SettingsScaffold on PageShell | sections as data, `content`, `tabs`, `picker` | `filters`, `splitShortcuts`, `drawer` | 9 in the shortcuts list, all of it demo | PageHeader |
| CatalogGrid | part | One grid element | `children`, the cards | `layout`, `listLayout`, `minColumn`, `maxColumns`, `listColumns`, `browser` | 2 against 1, to the card | ActionButton |
| CatalogPage | screen | One column inside PageShell, a scroll region and an action row; as `browser`, a second and different frame | items as data, `lead`, `actions`, `children`, `sidebar` | `preset`, `mode`, `width`, `layouts`, `listLayout`, the column props, `phoneLayout`, `browser`, `home` | 4 against 2, to the card grid | PageHeader, VariantsControl with its axis and cell, ActionButton |
| StudioCreate | screen | The dot grid, two wrapping columns, the zoom bar | `children` or `canvas`, `caseControls`, `caseActions`, parts as data | `page`, `showCase` | 4 against 5, to the case link | PageHeader |
| StudioDetail | screen | Two columns, the text sections, the preview box, two full-window overlays | `preview`; the rest is data | `notFound`, `preview` (adds the column) | 8 against 7, to a row | none |

Depth counts the frames, slots and nested masters down to the named node, the master's own frame included. The code side counts the elements the component and its shells draw, not those inside ContentFilters.

### AppShell
- Slots: `page`. Properties: `rail` true or false for `railHidden`, `phone` true or false, and `drawer` true or false on the phone for `touch="drawer"`. The phone bar is PhoneNav.
- Master today: `page` is `children`; `phone` is the window's width with `touch`.
- Demo: a Hub home in loose layers ("Shell", three cards, "Morph W 1791484577796"). Frames with no element here: `section-text`, `hub-home`, `tabs`, `filters-row`, `catalog-grid`, `card` and everything in them.

### AppHub
- Screen: AppShell with the Home screen in `page`. The settings picture is the same screen with the settings rail and its scrim over it.
- Master today: `settings` is the rail being open, a state and not a prop; `phone` is the window's width.
- Broken: the settings variant shows AppShell's own demo page. The phone variant shows the menu button and the float bar together; the code hides the button there.

### AppStudio
- Every picture it can make is AppShell with one of the other screens in it.
- Master today: `page`, `rail` and `showRail` belong to AppShell, `settings` and `settingsRail` to AppHub; `masthead` and `floatNav` stand for nothing (the code's `masthead` is a type voice).
- Broken: it draws HubHome's signed-out page (big mark, plus button, dock) and names it AppStudio. `content`, `logomark`, `settings` and `scrim` are frames the code has no element for.

### ShellLayout
- Slots: `mark`, `nav`, `page`, `rightRail`, `actions`. Variants: `bar` as tabs, docs or site; `icons` true or false for the narrow left rail; `phone` true or false. Booleans: left rail, right rail.
- Master today: `page`, `mark` and `rightRail` are real; `phone` is the window's width. It draws the docs bar only, and `tabs` is the code's default.
- Broken: the section tabs are there and do not show, the left rail's filter reads "X 100", and the bar's buttons are loose Buttons instead of ButtonGroup. No demo content, no extra frame.

### SiteLayout
- Slots: `header`, `page`, `footer`, `toc`. Variants: `phone` true or false, `collapsed` true or false for the rail. Boolean: `showToc`. No `bare` variant, since that is the page alone.
- Master today: `sideNav`, `header`, `page` and `toc` are real, `footer` is missing. `variant` stands for no prop: its four values are window widths, and wide is only a wider rail.
- Demo: the Voyager hero, and the eleven Voyager rows in the rail.
- Broken: the nearly empty variant is the phone, an empty page slot under one button, and that button shows a search glyph where the code has the hamburger. The tablet variant squeezes the open rail to 60, so its labels run down one letter at a time; the code hides them there.

### WebsiteLayout
- Slots: `page`. Variant: `phone` true or false. Boolean: bar and footer, for `hideChrome`. Redrawn from nothing at window height. Used from the package by one site, kolkrabbi.io.
- Master today: `page`, `navbar` and `footer` are real, `overlay` is `cursor`, `phone` is the window's width.
- Demo: the hero "Notes from the print room". Frames with no element here: `main`, `full-bleed-hero`, `relative`, `content`.
- Broken: the bar is fixed over the page in the code too, so a page must start with its own room for it. The demo hero has 40 of padding under a 74 bar, and the frame hugs it to 314 high, so the bar cuts the title.

### HubHome
- Two screens. Signed in: AppShell, PageShell, SectionText with FloatActionMenu, ContentFilters, CatalogGrid with app cards. Signed out: AppShell with the rail hidden, the stage, the mark, FloatActionMenu, and AccountForm when it is open.
- Master today: `stage`, `signedOut` and `signInForm` are real; `phone` is the window's width.
- Demo: the files Alpha to Lima. Extra levels: HubHome and CatalogPage each add a frame around PageShell.
- Broken: the signed-out desk shows a dock. The code draws PhoneNav there on a phone only.
- The code is the problem: one component holds two unrelated pages.

### HubSettings
- Screen: AppShell, PageShell, SectionText, SettingsSections and SettingsShortcuts; with `filters`, ContentFilters between them.
- Master today: `filters` is real; `header` and `body` are slots the code does not have; `phone` is the window's width.
- Demo: every setting, shortcut, the Studio text and the links. Frame with no element: `catalog`.
- Broken: PageShell is missing, so it has no page padding. In the first variant the gear sits at 2468 on a page 1296 wide, out of sight.

### CatalogGrid
- Slot: `children`. Properties: `list` true or false for `layout`, `stack` true or false for `listLayout`. Column counts follow the width.
- Master today: `children` and `layout` are real, but `shelf` is not a layout, it is `maxColumns` at 3. `card` stands for nothing: the cards are children.
- Demo: 18 cards in each of 7 variants, 126 in all. No extra frame.

### CatalogPage
- Screen: PageShell with SectionText, ContentFilters and CatalogGrid. One screen per preset is enough.
- Master today: `preset`, `card` (`cardVariant`), `list` (`layout`), `browser`, `sidebar` and `children` are real; `phone` is the window's width. `state` stands for no prop: filters open and search belong to ContentFilters, saved is a view, variants open is a retired control. `variantsControl` stands for nothing.
- Demo: the "Catalog" title and its 18 items. Extra levels: `page`, and the master's own frame around PageShell. The grid sits beside ContentFilters; the code draws it inside.
- Broken: the grey variant is not a mistake but `browser`, two empty slots, sidebar and page, with a sidebar of 100.
- The code is the problem: `browser` is another component behind a true or false. Split out, it would be a frame with the slots `sidebar` and `page`.

### StudioCreate
- Screen: PageShell with SectionText, ContentFilters, CanvasStudio and the zoom bar.
- Master today: `children`, `caseLink` and `caseActions` are real; `phone` is the window's width.
- Demo: "Untitled", "Design a new case", "Open in Studio". Frame with no element: `chrome`.
- Broken: only the case view is drawn, the parts view is missing. `children` lies over CanvasStudio; the code puts it inside.
- The code draws the zoom bar by hand, so the screen has no part to use for it.

### StudioDetail
- Screen: PageShell with SectionText, Divider, the text sections, the preview and Button.
- Master today: `preview` is real; `phone` is the window's width.
- Demo: the whole Clock module. Frame with no element: `rest`.
- Broken: on the phone the Tags line touches the rule under it. The button is an old one at 32, where the code asks for `xs`.
- The code writes its headings and rows by hand in mono, so the screen has no part to use for them.

### Overlaps
- AppShell, AppHub and AppStudio are one frame. AppHub is AppShell with its page filled, and AppStudio is AppHub with its routes fixed; neither draws an element of its own around it.
- HubHome signed in is CatalogPage with the app preset and a menu button in the title. HubHome signed out shares nothing with it.

## The piles

As they stood in the old library before the cut. Section `4052:14546` held every row below except Organisms.

| Page | Section | Masters | Listed | In the same section | Nested | There only because of Timecode |
|---|---|---|---|---|---|---|
| Atoms | `4052:14546` | 3 | 0 | 0 | 1 | 2 |
| Molecules | `4052:14546` | 44 | 11 | 2 | 15 | 16 |
| Organisms | `4048:29236` | 40 | 18 | 3 | 6 | 13 |
| Modules | `4052:14546` | 17 | 1 | 0 | 0 | 16 |
| Utilities | `4052:14546` | 4 | 0 | 3 | 1 | 0 |
| Charts | `4052:14546` | 18 | 17 | 1 | 0 | 0 |
| Files | `4052:14546` | 9 | 4 | 5 | 0 | 0 |
| Workbox | `4052:14546` | 2 | 1 | 1 | 0 | 0 |

Timecode sits in the Layouts section on Modules, and that section moved whole. It brought the ten other layouts and the parts they nest: 47 masters that are not needed for any other listed part.

## Listed masters

Listed on a showcase page.

| Group | Showcase page | Masters | Pile |
|---|---|---|---|
| Alignment | AlignmentGrid | AlignmentGrid | Molecules |
| Alignment | TransformationsPanel | TransformationsPanel | Organisms |
| Bezier | PathNodeOverlay | PathNodeOverlay | Organisms |
| Canvas | Canvas | CanvasEditor | Organisms |
| Canvas | CanvasGuides | CanvasGuides | Organisms |
| Canvas | CanvasRuler | CanvasRuler | Organisms |
| Canvas | SelectionMeasure | SelectionMeasure | Organisms |
| Canvas | TabsDocument | TabsDocument | Molecules |
| Canvas | ToolRail | ToolRail | Molecules |
| Color | PickerFill | PickerFill, ObjectControlGradient | Organisms |
| Color | PickerFill | SliderStops | Molecules |
| Color | Eyedropper | Eyedropper | Molecules |
| Color | PaletteGenerator | PaletteGenerator | Organisms |
| Color | Swatch | Swatch | Molecules |
| Color | SwatchStack | SwatchStack | Molecules |
| Stroke | Stroke | Stroke | Organisms |
| Time | Timecode | Timecode | Modules |
| Time | TimelineDock | TimelineDock | Organisms |
| Time | TimeStrip | TimeStrip | Organisms |
| Time | Transport | Transport | Organisms |
| Foundry | GlyphMetrics | GlyphMetrics | Molecules |
| Foundry | TypeTester | TypeTester | Molecules |
| Foundry | VariableLoader | VariableLoader | Molecules |
| Foundry | VariablePlayer | VariablePlayer | Molecules |
| Phone | PhoneRail | PhoneRail, PhoneTopBar, PhoneButton, PhoneCatalog, PhoneHoldButton | Organisms |
| Charts | Chart | TopStats, Histogram, LineChart, TrendChart, ChartHead, ChartWithLegend, Legend, WeeklyBars, FunnelChart, Heatmap, CalendarHeatmap, DonutChart, ScatterPlot, Sparkline, WorldMap, JourneyExplorer, ProportionBar | Charts |
| Files | Files | Files, FileRow, ColumnBrowser, MediaTile | Files |
| Workbox | Schedule | Schedule | Workbox |

Already in the rebuilt file, so not in a pile: OriginPicker, Bezier, FunctionPlot, ControlKnob, ControlKnobGroup, FlipToggle, JackSocket, LED and XYPad. All treated 2026-12-24.

## Never drawn

Listed, drawn nowhere in the old file. All seven were built from the code in the rebuilt file 2026-12-24.

| Group | Showcase page | Parts |
|---|---|---|
| Analog | FlipToggle | RockerSwitch |
| Analog | JackSocket | LabeledJack, PatchCableOverlay, KnobCv |
| Analog | LED | LedKey, LedKeyGrid, LedToggle |

## Section mates

Came along in the same section.

| Pile | Masters |
|---|---|
| Molecules | TabsDocumentTab, MenuFilter |
| Organisms | _PhoneCatalogRow, GreyStrip, MediaViewerChip |
| Utilities | ProsePreview, AssetPlaceholder, PopoverLayer |
| Charts | CalendarScale |
| Files | ColumnBrowser/column, ColumnBrowser/preview, ColumnBrowser/row, ColumnBrowser/tile, PreviewFact |
| Workbox | ScheduleDate |

## Nested parts

| Pile | Masters |
|---|---|
| Atoms | Image |
| Molecules | _SliderStopsThumb, SwatchGrid, ColorInputRow, ColorSwatch, StatTiles, StatTile, DeltaBadge, CardHead, CardTab, MenuMore, SearchInput, OptionRow, RowMenuButton, ContentText, FullscreenOverlay |
| Organisms | PickerColor, SBSquare, HueStrip, AlphaStrip, CanvasFrame, MediaViewer |
| Utilities | TransparentX |

## Timecode extras

There only because of Timecode.

| Pile | Masters |
|---|---|
| Atoms | ThemeToggle, FpsReadout |
| Molecules | SectionText, PageHeader, VariantsControl, VariantsControl/axis, VariantsControl/cell, ContentRow, ContentMedia, ContentCard, ActionButton, TabsRow stacked, Tab, MenuFloat, MenuFloatRows, AccountForm, SettingsMulti, SettingsChoice |
| Organisms | CanvasStudio, Case, ContentFilters, NavRail, NavRail/item, NavRail/row, WebsiteFooter, WebsiteNavbar, DocumentHeader, SiteHero, ShellNavColumn, HubSettingsRail, SettingsPanel |
| Modules, Layouts section | PageShell, AppHub, WebsiteLayout, SiteLayout, AppShell, ShellLayout, AppStudio, SiteLayoutTocSlot, AppFloatNav, FloatActionMenu |
| Modules, Hub pages section | HubHome, HubSettings, CatalogGrid, CatalogPage, StudioCreate, StudioDetail |

## Left out

Nested, left out. The piles still nest these from the old file.

| Master | Where it is | Nested by |
|---|---|---|
| Badge | `_held` | VariablePlayer |
| Kbd | `_held` | SearchInput |
| Checkbox | `_held` | ContentCard, CatalogGrid, CatalogPage |
| Avatar | `_trash` | MenuFloat, MenuFloatRows and the old FloatActionMenu |
| Divider | `_held` | ContentFilters, HubSettingsRail, SettingsPanel, PageShell, AppHub and the hub pages |
| Switch | `_held` | HubSettingsRail, SettingsPanel, AppHub, HubSettings |
| ToggleGroup (`3618:3321`) | Molecules, older double | Schedule |
| MediaPlayer/false/true, QuickLookFrame/video | `_trash` | MediaViewer |
| Two old TabsRow variants | `_trash` | HubSettingsRail, ShellLayout |
| One old _Button variant | `_trash` | StudioDetail |

## Staying behind

242 masters on no showcase page. Each needs his word: a showcase page, another library, or out.

| Page | Masters |
|---|---|
| Atoms | 11 |
| Molecules | 81 |
| Organisms | 126 |
| Modules | 9 |
| Utilities | 4 |
| Charts | 11 |
| Files | 0 |
| Workbox | 0 |

Two older doubles stay as well: ToggleGroup (`3618:3321`) on Molecules and LabeledControlSection (`3819:4026`) on Organisms. The rebuilt file has its own of each, as it has of DividerLabel and VectorLoader since 2026-12-24. Card on Charts is a dashboard card, not the showcase's Card.

### Atoms

- CodeCell
- GlyphCell
- IconPlate
- KeyBar
- LiveDot
- RailGrip
- SectionHeader
- Slot
- StudioCreateAction
- TagPath
- ViewToggle

### Molecules

- AuthorLine
- Banner
- CaptureCard
- CategoryPageToc
- Chip
- ColorField
- ColorRamp
- ContentCardRecord
- ContinueCard
- CopyButton
- DashTooltip
- DocFrontmatter
- DocPage
- DocSection
- DocsFrontmatter
- DocumentIndex/group
- ExhibitLinkCard
- FieldContent
- FieldPair
- FolderCard
- Header
- IndexCard
- InspectorRail
- Jacket
- KanbanColumn
- KindPreview/note
- LinkAddRow
- LiveCard
- LoaderOverlay
- MediaLibrary/file-row
- MediaLibrary/filters
- MediaLibrary/get-info
- MediaLibrary/header
- MediaLibrary/pathbar
- MediaLibrary/settings
- MediaLibrary/sort
- MediaLibrary/stats
- MediaLibrary/tags
- MediaLibrary/toolbar
- MenuDivider
- MenuHead
- MenuItem
- MenuScroll
- Modal
- ModalDialog
- NoteThumb
- PageControls
- ParamBindDot
- PasswordInput
- ProgressLine
- ProjectCard
- Prose
- QuantityInput
- RailRow
- RailSection
- RankedList
- RankedListRow
- ReadingChapterNav
- ReadingHighlight
- ReadingNotes
- ReadingSettings
- SectionCardItem
- SectionHead
- ShareButtons
- ShellSidebar
- SourceCard
- SourcesReferences
- SpecList
- SpecimenFooterGroup
- SpecimenHeader
- SpecimenNote
- SpecimenRampSection
- SplitToolButton
- Steps
- SwatchCaption
- SwatchTile
- TabVertical
- TaskCard
- TocRow
- ToolRailSlot
- _SourcesReference

### Organisms

- AppHub/header-actions
- ArticleHeader
- BrowseBar
- BrowseControls
- BrowserTopBar
- CatalogSearch
- ChessBoard
- ChessBoardWithSidebar
- ChessPiece
- ChessSidebar
- ColorPickerPopover
- CommandOverlayRow
- ContentCollection
- DeckSections
- DocsArticle
- DocumentEditor
- DocumentIndex
- DocumentationReader
- EditBar
- EditorRightRail
- FileTable
- FileTableHead
- FileTableRow
- GamePicker
- GrowthLineStage
- HomeCard
- HomeCardHead
- HomeGame
- HomeRail
- HomeStatRow
- HomeTile
- KindOverview
- KindOverview/tile
- KindPreview
- KindTile
- LayerStack/row
- LeftRail
- MarkdownBody
- MarkdownBody/block
- MaterialSummary
- MediaLibrary
- MediaLibraryExplorer
- MediaPicker
- NavRail/icon
- NavRail/site-collapsed
- NavRail/site-drawer
- NotationPanel
- NoteEditor
- Notes
- NotesCatalog
- PageHero
- PageSection
- ParallaxShelf
- PiecePalette
- PlaybackControls
- PortableTextRenderer
- PortalFooter
- RailAct
- RailAlignment
- RailAppearance
- RailFoot
- RailHeadAct
- RailHeadSplit
- RailHeaderActions
- RailLayout
- RailModules
- RailPill
- RailPillRight
- RailPosition
- RailRack
- RailSizeRow
- RailSwitcher
- RailSwitcher/row
- RailTabs
- Rich
- RightRail
- RightRailTop
- RowAction
- SearchPopover
- SearchResult
- SectionCards
- SectionCta
- SectionFaq
- SectionHero
- SectionNewsletter
- SectionSplit
- SetupPanel
- ShellHeader
- ShellHeaderTab
- ShortcutsOverlay
- SpecimenFontFace
- SpecimenFontSheet
- SpecimenRamp
- SpecimenSheet
- SpecimenSpread
- StackHero
- StatusBar
- SwitcherTools
- TakeoverMenu
- TerminalHome
- TerminalRail
- Tile
- ToolRow
- TypeInfoLetter
- TypeInfoSelection
- TypeScreenChrome
- WalkthroughPanel
- WalkthroughStep
- WindowExport
- WindowExport/Group
- WindowFrame
- WindowNew
- WorkViewToggle
- _ChessSquare
- _PaletteCell
- markdown-page/chapters
- markdown-page/document
- markdown-page/figure
- markdown-page/heading
- markdown-page/kv
- markdown-page/link
- markdown-page/list
- markdown-page/paragraph
- markdown-page/quote
- markdown-page/sources
- markdown-page/table

### Modules

- CatalogHome
- CatalogPage browser
- Folio
- FolioBrowser/foot
- FolioBrowser/head
- FolioBrowser/shelves-label
- HubDev
- ReaderPage
- SettingsScaffold

### Utilities

- EditorShell
- RailResize
- RailResizeSplit
- SelectionOverlay

### Charts

- CalendarIcon
- Card
- DashChartCard
- DashMetricCard
- DashStackedBarCard
- DashTableCard
- DashboardGrid
- DashboardWall
- GridCard
- _CardFooter
- _CardHeader
