---
title: Organisms
type: reference
status: draft
created: 2026-12-23
updated: 2026-12-25
description: Organism masters cut into the rebuilt file
aliases:
  - figma organisms
  - organisms page
  - organisms list
tags:
  - domain/figma
  - domain/components
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[11-molecules|Molecules]]"
  - "[[13-remaining-groups|Remaining groups]]"
  - "[[08-variables|Variables]]"
---

# Organisms

The old library's Organisms page (`1103:28124` in `n48kE2bJtrFjl7wxst30xH`) held 188 masters when read 2026-12-23. The showcase lists 7 Organisms pages. The 26 masters cut, five of them brought in from other pages, are gathered in one section on that page, `Cut to rebuild` (`4041:26374`), to the right of everything else. The cut to the rebuilt file (`114:7403` in `pkH8n7uJB7rIZltD92GtFk`) happened the same day.

## Rebuilt file

One row per master. Treated means checked against the code in the browser, dark and light, and cut to the variants that change layout. 100 variants became 35. Calendar/day arrived as CalendarDay; the code's CalendarDay is another part, a day in Schedule.

| Master | Showcase page | Variants | Flags |
|---|---|---|---|
| AlertDialog | AlertDialog | 1 | treated 2026-12-24 |
| CommandOverlay | CommandOverlay | 1 | treated 2026-12-24 |
| DatePicker | DatePicker | 2 | treated 2026-12-24 |
| Calendar | DatePicker | 1 | treated 2026-12-24 |
| ModalShell | ModalShell | 2 | treated 2026-12-24; gained `title` 2026-12-25, `614:42099` |
| Questionnaire | Questionnaire | 1 | treated 2026-12-24 |
| Rail | Rail | 5 | the variant is `showNav`, `nav` is the slot 2026-12-24 |
| Table | Table | 4 | treated 2026-12-24; gained `simple` 2026-12-25, `51:29557` |
| _CommandOverlay/footer | none | 1 | treated 2026-12-24; renamed 2026-12-25, was CommandOverlayFooter |
| _CommandOverlay/group | none | 1 | treated 2026-12-24; renamed 2026-12-25, was CommandOverlayGroup |
| CommandGroup | none | 0 | retired to _trash 2026-12-24 |
| Calendar/day | none | 1 | treated 2026-12-24 |
| SortControls | none | 1 | treated 2026-12-24 |
| RailHeader | none | 3 | treated 2026-12-24 |
| RailActions | none | 0 | retired to `_trash` 2026-12-25, now ButtonGroup |
| RailNav | none | 1 | treated 2026-12-24 |
| RailHint | none | 1 | treated 2026-12-24 |
| SettingsSections | none | 1 | treated 2026-12-24 |
| TableRow | none | 3 | treated 2026-12-24 |
| TableCell | none | 2 | treated 2026-12-24 |
| SettingsRow | none | 0 | retired to _trash 2026-12-24, users moved to LabeledControl |
| SettingsGrid | none | 0 | retired to _trash 2026-12-24, users moved to LabeledControl and LabeledControlSection |
| PanelShell | none | 0 | retired to `_trash` 2026-12-25, now ModalShell `title` |
| _ModalShell/header | none | 1 | treated 2026-12-24; renamed 2026-12-25, was PanelShellHeader |
| SortHeader | none | 1 | treated 2026-12-24 |
| LabeledControlSection | LabeledControl (Molecules) | 2 | treated 2026-12-24, on the Molecules page |
| AccountForm | none | 1 | new 2026-12-25, `582:6464`; `error` and `done` are booleans, busy is the Button's disabled state |
| SettingsShortcuts | none | 1 | new 2026-12-25, `583:6755` |
| SettingsShortcuts/section | none, SettingsShortcuts nests it | 1 | new 2026-12-25, `583:6657` |
| SettingsLinks | none | 1 | new 2026-12-25, `583:7172` |
| SettingsLinks/row | none, SettingsLinks nests it | 1 | new 2026-12-25, `583:7169` |
| SettingsColophon | none | 1 | new 2026-12-25, `583:7218` |
| CollectionTable | none | 1 | new 2026-12-25, `621:64298`, built from the code |
| FindBar | none | 1 | new 2026-12-25, `621:63878`, built from the code |
| ModalDialog | none | 2 | new 2026-12-25, `625:67732`, built from the code |
| RailSchema | none | 1 | new 2026-12-25, `620:69396`, built from the code |
| SectionHero | none | 2 | new 2026-12-25, `625:67559`, built from the code |
| SectionSplit | none | 1 | new 2026-12-25, `624:39513`, built from the code |
| SettingsFooter | none | 2 | new 2026-12-25, `621:64103`, built from the code |
| StatusBar | none | 2 | new 2026-12-25, `620:69188`, built from the code |

Nothing on the page is drawn from the old library. The four size differences left by the first pass (SortControls, Table, Rail footer, SettingsSections with lines) were closed 2026-12-24, and RailHeader has the code's `leading` slot.

## Cut list

Cut these: on a showcase Organisms page.

| Showcase page | Masters in Figma | Came along in the same section | Listed, not in Figma |
|---|---|---|---|
| AlertDialog | AlertDialog |  |  |
| CommandOverlay | CommandOverlay | CommandOverlayFooter, CommandOverlayGroup, CommandGroup |  |
| DatePicker | DatePicker, Calendar | CalendarDay |  |
| ModalShell | ModalShell |  |  |
| Questionnaire | Questionnaire |  |  |
| Rail | Rail |  |  |
| Table | Table | SortControls |  |

## Nested parts

Second row of the section. All eight are there because Rail nests them.

| Master | Node |
|---|---|
| RailHeader | `3130:34791` |
| RailActions | `1486:13749` |
| RailNav | `1486:13778` |
| RailHint | `3455:67649` |
| SettingsSections | `27:5` |
| LabeledControlSection | `1417:14004` |
| TableRow | `49:277` |
| TableCell | `49:188` |

LabeledControlSection is drawn twice. Rail nests the one in the `Held:` section, so that one is in the cut. The other (`3819:4026`) stays where it was.

## Brought in

Third row of the section: five masters the cut nests that sat on other pages of the old file.

| Master | Node | Came from | Nested by |
|---|---|---|---|
| SettingsRow | `1693:8733` | Molecules | Rail, SettingsSections |
| SettingsGrid | `1035:26080` | Molecules | LabeledControlSection |
| PanelShell | `3131:110` | Utilities | AlertDialog |
| PanelShellHeader | `3133:178` | Utilities | AlertDialog |
| SortHeader | `79:213` | Atoms | SortControls |

## Older doubles

Left out: older doubles. The only masters the cut still nests from a page of the old file. They are the older copies on `_held`; the rebuilt file has its own of each.

| Master | Nested by |
|---|---|
| Kbd | CommandOverlay, CommandOverlayFooter, SettingsSections |
| Progress | Questionnaire |
| Divider | Rail |
| Switch | Rail, SettingsSections, SettingsRow |
| Badge | TableCell |

## Other pages

These sit on the old Organisms page, and the showcase puts them in another group.

| Master | Showcase page | Group |
|---|---|---|
| CanvasEditor | Canvas | Canvas |
| CanvasGuides | CanvasGuides | Canvas |
| CanvasRuler | CanvasRuler | Canvas |
| LabeledControlSection (`3819:4026`) | LabeledControl | Molecules |
| ObjectControlGradient | PickerFill | Color |
| PaletteGenerator | PaletteGenerator | Color |
| PathNodeOverlay | PathNodeOverlay | Bezier |
| PhoneButton | PhoneRail | Phone |
| PhoneCatalog | PhoneRail | Phone |
| PhoneHoldButton | PhoneRail | Phone |
| PhoneRail | PhoneRail | Phone |
| PhoneTopBar | PhoneRail | Phone |
| PickerFill | PickerFill | Color |
| SelectionMeasure | SelectionMeasure | Canvas |
| Stroke | Stroke | Stroke |
| TimeStrip | TimeStrip | Time |
| TimelineDock | TimelineDock | Time |
| TransformationsPanel | TransformationsPanel | Alignment |
| Transport | Transport | Time |

## No page

On no showcase page. 148 masters. Each needs his word: a showcase page, another library, or out.

- AlphaStrip
- AppHub/header-actions
- ArticleHeader
- BrowseBar
- BrowseControls
- BrowserTopBar
- CanvasFrame
- CanvasStudio
- Case
- CatalogSearch
- ChessBoard
- ChessBoardWithSidebar
- ChessPiece
- ChessSidebar
- ColorPickerPopover
- CommandOverlayRow
- ContentCollection
- ContentFilters
- DeckSections
- DocsArticle
- DocumentationReader
- DocumentEditor
- DocumentHeader
- DocumentIndex
- EditBar
- EditorRightRail
- FileTable
- FileTableHead
- FileTableRow
- GamePicker
- GreyStrip
- GrowthLineStage
- HomeCard
- HomeCardHead
- HomeGame
- HomeRail
- HomeStatRow
- HomeTile
- HubSettingsRail
- HueStrip
- KindOverview
- KindOverview/tile
- KindPreview
- KindTile
- LayerStack/row
- LeftRail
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
- MarkdownBody
- MarkdownBody/block
- MaterialSummary
- MediaLibrary
- MediaLibraryExplorer
- MediaPicker
- MediaViewer
- MediaViewerChip
- NavRail
- NavRail/icon
- NavRail/item
- NavRail/row
- NavRail/site-collapsed
- NavRail/site-drawer
- NotationPanel
- NoteEditor
- Notes
- NotesCatalog
- PageHero
- PageSection
- ParallaxShelf
- PickerColor
- PiecePalette
- PlaybackControls
- PortableTextRenderer
- PortalFooter
- RailAct
- RailAlignment
- RailAppearance
- RailFoot
- RailHeadAct
- RailHeaderActions
- RailHeadSplit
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
- SBSquare
- SearchPopover
- SearchResult
- SectionCards
- SectionCta
- SectionFaq
- SectionHero
- SectionNewsletter
- SectionSplit
- SettingsPanel
- SetupPanel
- ShellHeader
- ShellHeaderTab
- ShellNavColumn
- ShortcutsOverlay
- SiteHero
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
- WebsiteFooter
- WebsiteNavbar
- WindowExport
- WindowExport/Group
- WindowFrame
- WindowNew
- WorkViewToggle
- _ChessSquare
- _PaletteCell
- _PhoneCatalogRow
