---
title: Molecules
type: reference
status: draft
created: 2026-12-23
updated: 2026-12-26
description: Molecule masters cut into the rebuilt file
aliases:
  - figma molecules
  - molecules page
  - molecules list
tags:
  - domain/figma
  - domain/components
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[10-atoms|Atoms]]"
  - "[[12-organisms|Organisms]]"
  - "[[08-variables|Variables]]"
---

# Molecules

The old library's Molecules page (`1103:28123` in `n48kE2bJtrFjl7wxst30xH`) held 210 masters, read 2026-12-23. The cut to the rebuilt file (`60:2961` in `pkH8n7uJB7rIZltD92GtFk`) happened the same day. The showcase lists 40 Molecules pages. A Figma section follows a showcase page and holds the parts that page lists.

## Rebuilt file

One row per master. Flags are what the next step corrects against the code: the doc header names another folder than the code's (`packages/` before each path), a two-value variant that is not true/false (none found), a colour or a size drawn as variants. The arrived ControlSlider was a double of the one on Atoms and is in `_trash`.

| Master | Showcase page | Variants | Flags |
|---|---|---|---|
| Accordion | Accordion | 1 | treated 2026-12-23 |
| AccordionPanel | Accordion | 2 | treated 2026-12-23 |
| Alert | Alert | 1 | treated 2026-12-23 |
| Breadcrumb | Breadcrumb | 6 | treated 2026-12-23 |
| FolderCount | Breadcrumb | 1 | treated 2026-12-23 |
| ButtonGroup | ButtonGroup | 5 | treated 2026-12-23 |
| ButtonSplit | ButtonGroup | 2 | treated 2026-12-23 |
| ToolSplit | ButtonGroup | 2 | treated 2026-12-23 |
| ButtonExpand | ButtonGroup | 2 | treated 2026-12-23 |
| Card | Card | 1 | treated 2026-12-23 |
| Carousel | Carousel | 2 | treated 2026-12-23; gained the slot `nav` 2026-12-25, `51:17390` |
| CodeBlock | CodeBlock | 4 | `header` and `footer` are slots 2026-12-24, the variant is `showHeader` |
| CodeBlock/header | none, CodeBlock nests it | 2 | new 2026-12-24, holds the file name |
| CodeBlock/footer | none, CodeBlock nests it | 2 | new 2026-12-24 |
| Collapsible | Collapsible | 4 | treated 2026-12-23; gained `sm` 2026-12-25, `51:17448` |
| ContextMenu | ContextMenu | 1 | treated 2026-12-23 |
| ControlGroup | ControlGroup | 2 | treated 2026-12-23 |
| ControlSliderGroup | ControlSliderGroup | 2 | treated 2026-12-23 |
| ControlsCard | ControlsCard | 2 | treated 2026-12-23 |
| MenuDropdown | MenuDropdown | 1 | treated 2026-12-23 |
| EmptyState | EmptyState | 3 | treated 2026-12-23; gained `size` 2026-12-25, `625:57033` |
| Input | Input | 4 | treated 2026-12-23 |
| SegmentedField | SegmentedField | 1 | treated 2026-12-23 |
| InputGroup | InputGroup | 2 | treated 2026-12-24 |
| InputSuggest | InputSuggest | 1 | treated 2026-12-24 |
| Item | Item | 3 | treated 2026-12-24 |
| LabeledControl | LabeledControl | 7 | treated 2026-12-24 |
| LabeledControlSection | LabeledControl | 2 | treated 2026-12-24 |
| FieldGroup | LabeledControl | 1 | treated 2026-12-24 |
| FieldSet | LabeledControl | 1 | treated 2026-12-24 |
| FieldLegend | LabeledControl | 1 | treated 2026-12-24 |
| FieldSeparator | LabeledControl | 1 | treated 2026-12-24 |
| LinkPreview | LinkPreview | 2 | treated 2026-12-24 |
| MediaPlayer | Media | 2 | treated 2026-12-24 |
| PlaybackBar | Media | 2 | treated 2026-12-24 |
| QuickLookFrame | Media | 1 | treated 2026-12-24 |
| FileQuickLook | Media | 0 | retired to `_trash` 2026-12-25, now MediaViewer `window` |
| Menu | Menu | 1 | treated 2026-12-24 |
| MenuTrigger | Menu | 1 | treated 2026-12-24 |
| MenuBar | MenuBar | 2 | treated 2026-12-24 |
| MenuItem | MenuBar | 2 | treated 2026-12-24, new |
| MenuNavigation | MenuNavigation | 1 | treated 2026-12-24 |
| MenuSelect | MenuSelect | 1 | treated 2026-12-24 |
| NavRow | NavRow | 4 | treated 2026-12-24 |
| Pagination | Pagination | 2 | treated 2026-12-24 |
| PopoverPanel | PopoverPanel | 2 | the window's header is a PanelShellHeader 2026-12-24 |
| RadioGroup | RadioGroup | 1 | treated 2026-12-24 |
| ResizableGroup | Resizable | 2 | treated 2026-12-24 |
| ResizableHandle | Resizable | 2 | treated 2026-12-24 |
| ResizablePanel | Resizable | 1 | treated 2026-12-24, new |
| Figure | Rich text | 2 | treated 2026-12-24 |
| ImageBlock | Rich text | 0 | retired to `_trash` 2026-12-25, now Figure or Image |
| VideoBlock | Rich text | 0 | retired to `_trash` 2026-12-25, now Figure or Image |
| MarkdownBody | Rich text | 1 | treated 2026-12-24, new |
| MarkdownBody/heading | Rich text | 3 | treated 2026-12-24, new |
| MarkdownBody/paragraph | Rich text | 1 | treated 2026-12-24, new |
| MarkdownBody/code | Rich text | 1 | treated 2026-12-24, new |
| MarkdownBody/quote | Rich text | 1 | treated 2026-12-24, new |
| MarkdownBody/callout | Rich text | 3 | treated 2026-12-24, new |
| MarkdownBody/list | Rich text | 1 | treated 2026-12-24, new |
| MarkdownBody/list item | Rich text | 3 | treated 2026-12-24, new |
| ScrollArea | ScrollArea | 2 | treated 2026-12-24 |
| Skeleton | Skeleton | 1 | treated 2026-12-24 |
| Stepper | Stepper | 1 | treated 2026-12-24 |
| TabsRow | TabsRow | 5 | treated 2026-12-24 |
| Toast | Toast | 1 | treated 2026-12-24 |
| ToggleGroup | ToggleGroup | 4 | treated 2026-12-24 |
| Tooltip | Tooltip | 1 | treated 2026-12-24 |
| Tree | Tree | 1 | treated 2026-12-24 |
| TreeRow | Tree | 3 | treated 2026-12-24 |
| LayerRow | Tree | 2 | treated 2026-12-24 |
| LayerStack | Tree | 1 | treated 2026-12-24 |
| InputMode | none | 0 | retired to `_trash` 2026-12-24, no code and no users |
| ButtonGrip | none | 1 | treated 2026-12-24 |
| StepList | none | 2 | treated 2026-12-24 |
| StepList/item | none | 2 | treated 2026-12-24 |
| StepList/add | none | 1 | treated 2026-12-24 |
| VideoTile | none | 0 | retired to `_trash` 2026-12-25, now AudioTile `video` |
| AudioTile | none | 2 | treated 2026-12-24; gained `video` 2026-12-25, `614:35307` |
| _RadioGroup/item | none | 2 | treated 2026-12-24; renamed 2026-12-25, was Radio |
| _ResizableHandle/edge | none | 2 | treated 2026-12-24; renamed 2026-12-25, was ResizableHandle edge |
| MenuRow | none | 1 | treated 2026-12-23; renamed 2026-12-25, was _MenuRow |
| MenuList | none | 1 | treated 2026-12-23; renamed 2026-12-25, was _MenuList |
| MenuPanel | none | 1 | treated 2026-12-23 |
| MenuRow | none | 0 | retired to `_trash` 2026-12-24, users moved to _MenuRow |
| Dropdown | none | 0 | retired to `_trash` 2026-12-24, users moved to MenuDropdown |
| _LabeledControl/label | none | 1 | treated 2026-12-24; renamed 2026-12-25, was FieldLabel |
| _LabeledControl/description | none | 1 | treated 2026-12-24; renamed 2026-12-25, was FieldDescription |
| _LabeledControl/error | none | 1 | treated 2026-12-24; renamed 2026-12-25, was FieldError |
| Field | none | 0 | retired to `_trash` 2026-12-24, users moved to LabeledControl |
| ModalHeader | none | 3 | treated 2026-12-24; gained `settings` 2026-12-25, `51:22189` |
| CloseButton | none | 0 | retired to `_trash` 2026-12-24, users moved to Button |
| _ControlKnob/panel | none, now on Analog | 12 | treated 2026-12-24; renamed 2026-12-25, was KnobPanel |
| Image | none | 1 | treated 2026-12-24 |
| ContentMedia | none | 1 | treated 2026-12-24 |
| AssetPlaceholder | none | 1 | treated 2026-12-24 |
| MenuFilter | none | 1 | treated 2026-12-24 |
| ProsePreview | none | 2 | treated 2026-12-24 |
| PopoverLayer | none | 1 | treated 2026-12-24 |
| ControlKnob | ControlKnob (Analog) | 24 | treated 2026-12-24; the master is on the Analog page |
| ControlKnobGroup | ControlKnobGroup (Analog) | 19 | treated 2026-12-24; the master is on the Analog page |
| ContentRow | ContentRow | 8 | treated 2026-12-25, `51:63895` |
| ContentCard | ContentCard | 9 | treated 2026-12-25, `51:63970` |
| DocFrontmatter | none | 1 | new 2026-12-25, `620:61050`, built from the code |
| FieldPair | none | 2 | new 2026-12-25, `620:61279`, built from the code |
| MenuFlyout | none | 2 | new 2026-12-25, `621:56975`, built from the code |
| PageControls | none | 1 | new 2026-12-25, `621:57043`, built from the code |
| ProfileCard | none | 8 | new 2026-12-25, `620:62692`, built from the code |
| SectionCardItem | none | 2 | new 2026-12-25, `621:57016`, built from the code |
| StatusChip | none | 1 | new 2026-12-25, `620:61558`, built from the code |
| CardSection | CardSection | 1 | new 2026-12-26, `672:25118`, built from the code |
| NavGroup | NavGroup | 6 | new 2026-12-26, `672:25364`, built from the code; `open` true/false at three sizes |

Every master on the page is treated: 62 sections and 92 masters counted 2026-12-24, plus ContentRow and ContentCard from `_held` 2026-12-25. No library page still draws the old library's TabsRow, Tab, ToggleGroup, Slider or Image; an old Slider became ControlGroup with ControlSlider.

Code colours with no variable in this file, kept as plain values: `--kol-ui-selected` (the rail row of StepList and the tinted LayerRow, so both stay dark in light mode), `--kol-modal-dim` (PopoverLayer) and the white 16 % ground of a Tooltip key. `--kol-ui-track` and `--kol-ui-track-active` (TabsRow track at md) are bound to `surface/primary` and `ui/field`: exact in dark, up to 17 steps off in light.

## Cut list

Cut these: on a showcase Molecules page.

| Showcase page | Masters in Figma | Listed, not in Figma |
|---|---|---|
| Accordion | Accordion, AccordionPanel |  |
| Alert | Alert |  |
| Breadcrumb | Breadcrumb, FolderCount |  |
| ButtonGroup | ButtonGroup, ButtonSplit, ToolSplit, ButtonExpand |  |
| Card | Card |  |
| Carousel | Carousel |  |
| CodeBlock | CodeBlock |  |
| Collapsible | Collapsible |  |
| ContextMenu | ContextMenu |  |
| ControlGroup | ControlGroup |  |
| ControlSliderGroup | ControlSliderGroup |  |
| ControlsCard | ControlsCard |  |
| MenuDropdown | MenuDropdown |  |
| EmptyState | EmptyState |  |
| Input | Input |  |
| SegmentedField | SegmentedField |  |
| InputGroup | InputGroup |  |
| InputSuggest | InputSuggest |  |
| Item | Item |  |
| LabeledControl | LabeledControl, FieldGroup, FieldSet, FieldLegend, FieldSeparator | LabeledControlSection |
| LinkPreview | none | LinkPreview |
| Media | MediaPlayer, PlaybackBar, QuickLookFrame, FileQuickLook |  |
| Menu | Menu, MenuTrigger |  |
| MenuBar | MenuBar, MenuItem |  |
| MenuNavigation | MenuNavigation |  |
| MenuSelect | MenuSelect |  |
| NavRow | NavRow |  |
| Pagination | Pagination |  |
| PopoverPanel | PopoverPanel |  |
| RadioGroup | RadioGroup |  |
| Resizable | ResizableGroup, ResizableHandle, ResizablePanel |  |
| Rich text | Figure, ImageBlock, VideoBlock, MarkdownBody and its seven parts |  |
| ScrollArea | ScrollArea |  |
| Skeleton | Skeleton |  |
| Stepper | Stepper |  |
| TabsRow | TabsRow |  |
| Toast | Toast |  |
| ToggleGroup | ToggleGroup |  |
| Tooltip | Tooltip |  |
| Tree | Tree, TreeRow, LayerRow, LayerStack |  |

LinkPreview is already in the rebuilt file.

## Other pages

These sit on the old Molecules page, and the showcase puts them in another group.

| Master | Showcase page | Group |
|---|---|---|
| AlignmentGrid | AlignmentGrid | Alignment |
| ControlKnob | ControlKnob | Analog |
| ControlKnobGroup | ControlKnobGroup | Analog |
| ControlSlider | ControlSlider | Atoms |
| Eyedropper | Eyedropper | Color |
| GlyphMetrics | GlyphMetrics | Foundry |
| SliderStops | PickerFill | Color |
| Swatch | Swatch | Color |
| SwatchStack | SwatchStack | Color |
| TabsDocument | TabsDocument | Canvas |
| ToolRail | ToolRail | Canvas |
| TypeTester | TypeTester | Foundry |
| VariableLoader | VariableLoader | Foundry |
| VariablePlayer | VariablePlayer | Foundry |

## No page

On no showcase page. 137 masters. Each needs his word: a showcase page, another library, or out.

- AccountForm
- ActionButton
- AudioTile
- AuthorLine
- Banner
- ButtonGrip
- CaptureCard
- CardHead
- CardTab
- CategoryPageToc
- Chip
- CloseButton
- ColorField
- ColorInputRow
- ColorRamp
- ColorSwatch
- ContentCard
- ContentCardRecord
- ContentMedia
- ContentRow
- ContentText
- ContinueCard
- CopyButton
- DashTooltip
- DeltaBadge
- DocFrontmatter
- DocPage
- DocSection
- DocsFrontmatter
- DocumentIndex/group
- Dropdown
- ExhibitLinkCard
- Field
- FieldContent
- FieldDescription
- FieldError
- FieldLabel
- FieldPair
- FolderCard
- FullscreenOverlay
- Header
- IndexCard
- InputMode
- InspectorRail
- Jacket
- KanbanColumn
- KindPreview/note
- KnobPanel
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
- MenuFilter
- MenuFloat
- MenuFloatRows
- MenuHead
- MenuItem
- MenuMore
- MenuPanel
- MenuRow
- MenuScroll
- Modal
- ModalDialog
- ModalHeader
- NoteThumb
- OptionRow
- PageControls
- PageHeader
- ParamBindDot
- PasswordInput
- ProgressLine
- ProjectCard
- Prose
- QuantityInput
- Radio
- RailRow
- RailSection
- RankedList
- RankedListRow
- ReadingChapterNav
- ReadingHighlight
- ReadingNotes
- ReadingSettings
- ResizableHandle edge
- RowMenuButton
- SearchInput
- SectionCardItem
- SectionHead
- SectionText
- SettingsChoice
- SettingsGrid
- SettingsMulti
- SettingsRow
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
- StatTile
- StatTiles
- StepList
- StepList/add
- StepList/item
- Steps
- SwatchCaption
- SwatchGrid
- SwatchTile
- Tab
- TabVertical
- TabsDocumentTab
- TabsRow stacked
- TaskCard
- TocRow
- ToolRailSlot
- VariantsControl
- VariantsControl/axis
- VariantsControl/cell
- VideoTile
- _MenuList
- _MenuRow
- _SliderStopsThumb
- _SourcesReference
