# Plan — A small KOL in code: kolbox, Core and Tools

**Raised:** 2026-12-16, the user, walking the library after the colour cut. Points verbatim in `_local/retired/413-notes-and-plan-drafts/283-figma-notes/notes.md` (20 points). His ruling: *"I think we should be focusing on the basics for showcase, non descript components that have frequent use. following shadcn. once we have that then we can go through each group to build in figma. then when all the components are in we can build the views without problems because all the parts will already be in. but it makes no sense building views without having done the componets. which is what you have been doing."* Then: *"my point with this is that we are trying to maintain 700+ components in code and figma and its just too much, it drifts too quickly and its not managable"*; the second set is design tools, not AI elements; *"we make kolbox default and default secondary, and we dont build secondary, we just build default"*. Earlier drafts: `_local/retired/413-notes-and-plan-drafts/283-figma-notes/plan-draft-1.md`, `plan-draft-2.md`, `plan-draft-3.md`.
**Status:** Agreed 2026-12-16. W1, W2, W3 and W4.1 built in code 2026-12-17 (the run's notes: `_local/retired/413-notes-and-plan-drafts/295-code-run/lead-log.md`; what other repos change: `publish-tickets.md`). 2.61, 2.62, 4.2, 2.63, 2.64 and 5.1 built 2026-12-17. **Reopened 2026-12-17** (parked earlier the same day), run in one goal loop with `plan-2026-12-17-figma-showcase.md`. Published 2026-12-17 (14 packages). 2.65 and W6 built 2026-12-17, nothing published. Open: his walk, and a publish of what they change, which closes this plan. After it: the Figma plan (`plan-2026-12-16-figma-core-and-tools.md`), then the design tools as a plan of their own. 2.28 stays open for new entries; Schedule's height waits with the design tools. Nothing published.
**Shape:** W › phase › list.
Showcase families: `showcase/src/nav/families.js`, doc `docs/documentation/03-components/00-taxonomy.md` § Family.
**Laws carried:** never delete (retire to `_local/retired/`); /upig for every publish; a consumer-facing change goes out with a ticket to each consumer. The Figma half is its own plan: `plan-2026-12-16-figma-core-and-tools.md`, started when this one closes.
**How a phase closes:** on its acceptance line, read from the code. When the plan closes: one look at the public showcase, kolbox light and dark.

## The cause

KOL keeps 700-plus components level across code, showcase and Figma, in two styles. That is more than can be kept true: it drifts faster than it is fixed, and every Figma view was built on drifted or missing parts. The fix is to keep less: one style built, a public set of Core and Tools, the rest in code only.

## W1 — The new showcase, empty

### 1.1 — The app — ✅ built 2026-12-16
- `apps/showcase`, run with `pnpm showcase`: the shell, the sections and the component page shape, kolbox only. Header tabs, agreed 2026-12-16: Home, Docs, Components (Core and Tools in one list by tier; the split is this plan's, not the site's), Blocks, Charts, Theme, Type.
- One list in the app names every Core and Tools part; nav, home grid and pages are drawn from it. Props are read from the `@param` lines of the component's own comment (the extract scripts hold no types or descriptions); a part without them gets them in its source.
- **A component page:** title, one sentence, live preview with its code, install, usage, examples, props. No tags shown. Frontmatter opens only behind an unlisted keyboard shortcut.
- **Acceptance:** the app runs with one Core part on a finished page; adding a name to the list adds its nav row, grid cell and page.

### 1.2 — The old showcase, parked — ✅ built 2026-12-16
- `showcase/` stays as it is, dev only, as `pnpm showcase:all`. It stays the public site until W3 closes.
- No checks in this rebuild (his ruling 2026-12-16: *"why do we need any checks now?"*): `pnpm validate` is not run and no gate is written or sorted. The three validate steps come out of `pnpm build`, so a new component cannot break the public site's deploy.
- **Acceptance:** `pnpm showcase:all` runs the old showcase; `pnpm build` runs no validate script.

### 1.3 — Four real control sizes — ✅ built 2026-12-16; superseded by 2.59 (24, 28, 32 and 40); the tickets to other repos go out with the publish
- Cause: since 2026-12-09 both themes draw xs, sm and md at 24 and lg at 32, with one text size, so three size names give one button.
- Kolbox and classic take 22, 24, 32 and 40 (`--kol-size-xs/sm/md/lg`), each step with its own text (`--kol-ctl-text-*`) and glyph. Every control reads the step: Button, Input, Dropdown, Combobox, ToggleSwitch and the rest of the 2026-12-13 list.
- The size drawn when none is set becomes `sm`, so a control without a size stays 24. Apps here that ask for `md` move to `sm`, and those that ask for `lg` to `md`, so nothing in them grows.
- Other repos get a ticket with the same two swaps before publish.
- Built before 2.4, so every page is made at the right sizes.
- **Acceptance:** Button and Input at the four sizes compute 22, 24, 32 and 40 in kolbox; a control with no size computes 24; the apps in this repo compute the control heights they did before.

## W2 — Core and Tools

### 2.0 — The shadcn walk, first for every part (2026-12-16: *"you walk shadcn and see how they treat their version of whatever is incomming, that should tell you something?"*)
- Cause: the first 18 pages were written from our own code, so they showed what the code has and not what the part is for.
- Holds for every phase below that makes or changes a page or a part: 2.2, 2.2b, 2.4 to 2.8, 2.10 and 2.12. The walk comes before any code.
- **Open their live page** for the part (https://ui.shadcn.com/docs/components) and look at it, light and dark, with its states pressed, hovered and typed in. Never from memory.
- **Read five things:** what they call it; what the first preview mixes; which examples they give and in what order; which parts it is made of; what moves.
- **Put ours beside it** and ask: is ours one part or several, is the name the short one, is the size, spacing, corner and text weight off, does it have a border it does not need, is something missing that ours should do.
- **Then decide:** change the part, merge it, or keep it, and only then write the page. Layout and how it works follow shadcn; the look is kolbox; their text is never copied.
- A part they do not have (the Tools, the calendar views) is walked against the nearest thing they do have, or against kol-fxr where it is used.
- One line per part goes in the notes in `_local/retired/408-component-versions/286-shadcn-walk/`: their page, what we took, what we left and why.
- **Acceptance:** every page in `apps/showcase/src/content/` has its line in the notes, with the address that was opened.

### 2.1 — The Core list
His source: shadcn's component list (https://ui.shadcn.com/docs/components, pasted 2026-12-16), less Direction, Typography and Trace (*"we dont need direction typography or trace"*). Mapped to KOL exports by name, 2026-12-16.

- **Core, KOL has it:** Accordion, Avatar, Badge, Breadcrumb, Button, ButtonGroup, ButtonSplit, CodeBlock, Combobox, CommandOverlay (Command), ContextMenu, ModalShell (Dialog), Dropdown (Select), Menu and MenuRow (Dropdown Menu), EmptyState (Empty), LabeledControl (Field, Label), Input, Kbd, MenuBar (Menubar), PopoverPanel (Popover), ProgressBar (Progress), ResizeHandle (Resizable), Divider (Separator), Rail (Sheet, Drawer, Sidebar), Slider, ToggleCheckbox (Checkbox), ToggleSwitch (Switch), Table (Table, Data Table), TabsRow (Tabs), Textarea, Toast, Toggle (new, 2.7), ToggleGroup (new, 2.7), Tooltip, MenuDatePicker (Date Picker), Carousel, LinkPreview (Hover Card).
- **Core, Calendar:** the whole calendar system: CalendarMonth, CalendarWeek, CalendarDay and CalendarTimeline (component organisms, sharing `calendarDates.js`). Workbox uses them; it does not own them. Figma's CalendarEvent and CalendarHead masters are read against the parts these views draw.
- **Charts (its own tab, not Core):** the chart parts every dashboard draws: LineChart, TrendChart, WeeklyBars, FunnelChart, Heatmap, ChartHead, ChartWithLegend, Legend, CalendarHeatmap and its CalendarScale (kol-dashboards). The dashboard cards built on them stay in Dashboard.
- **Core, KOL adds:** Tag, SearchInput, PasswordInput, QuantityInput, IconLoader (with IconFrame on its page). Pill, Link and Image came off 2026-12-16 (2.8).
- **Core, KOL lacks, built in 2.2:** Alert, Alert Dialog, Radio Group, Skeleton, Spinner, Pagination, Scroll Area, Aspect Ratio, Native Select, Item, Card. Input OTP is dropped (*"we have never used that"*, 2026-12-16).
- **Core, extended in 2.2:** Input Group as examples on Input's page (it has prefix, suffix and slots), Collapsible from SettingsDisclosure (kol-component).
- **Card** is new and plain. The dashboards' Card (a tabbed panel) and ContentCard (a website media card) do other jobs and stay as they are, outside Core.
- A Core part stays in the package it lives in; its page names that package.
- The chat parts (Attachment, Bubble, Message, Message Scroller, Marker, Questionnaire) are dropped.
- **Acceptance:** Core holds this list and nothing else, sorted into atoms, molecules and organisms.

### 2.2 — Build what Core lacks
- Each built in kol-component from KOL parts and tokens, its behaviour taken from shadcn's, its look from KOL. Each gets its page in the new showcase.
- Published once, when Core is done.
- **Acceptance:** every part on the two lists is exported, has its page, and renders in kolbox light and dark without a console error.

### 2.2b — One search field (agreed 2026-12-16)
- Two parts draw a search field (`Input` with a search icon, and `SearchInput`), each screen at its own size. One stays: `SearchInput`, with the Chassis field's look, 32 for a page's main search and 24 in menus, windows and rails.
- Every search field in KOL moves to it; kol-fxr and kol-website get a ticket with the publish.
- **Acceptance:** no `Input` with `iconLeft="search"` is left in `packages/` or `apps/`; the field draws only at 32 or 24; it has one page in the showcase.

### 2.3 — The Tools list (his ruling 2026-12-16: "fine at least for now")
- Proposed from the Editor, Timeline and Type lab families (screens, windows and rails left out; they are views or Chassis):
  - Canvas: CanvasRuler, CanvasGuides, AlignmentGrid, ZoomReadout, SelectionMeasure.
  - Paths: BezierPathEditor, PathNodeOverlay, CurveEditor, CurveOverlay, FunctionPlot.
  - Colour: ColorPickerPopover, PopoverPaint, PopoverSolid, PopoverStroke, PaletteBody, ColorSwatch, SwatchStack, EyedropPick.
  - Shape and layers: OriginPicker, StrokePanel, TransformationsPanel, EffectChips, LayerStack, AddLayerButton.
  - Controls: SliderStops, SegmentedToggle, ToolRail and ToolRailSlot (the dock).
  - Time: TimelineDock, TimeStrip, Timecode.
  - Type: TypeTester, GlyphCell.
- **Acceptance:** the ruled list written here, sorted into atoms, molecules and organisms.

### 2.4 — Pages for the rest
- Built 2026-12-16, every name on the list.
- No publish until Core is done (his ruling 2026-12-16).
- Every Core and Tools part KOL already has gets its page, its preview taken over from the old showcase where one exists.
- **Acceptance:** every part on the list has a page in the 1.1 shape; the home grid renders every Core part in kolbox light and dark without a console error.

### 2.5 — Atom previews that show the part
- Cause: the pages followed the code files, one plain sample each. A page is a thing people look for, and its first preview is the best mix of its looks, as shadcn's is.
- Controls in previews are drawn at 32. The default size stays 24.
- **Avatar:** portraits from kol-torg-01 (media) mixed with letters, one with a status dot, and an overlapping group that ends in +3. The dot and the group are new parts of Avatar.
- **Badge:** all its looks in one row.
- **Button:** text, icon only, and icon with text.
- **Kbd:** a row of keys, and a combination under it.
- **Progress:** fills up on load with CSS, still under reduced motion, round ends.
- **Divider and Tag:** stay as they are.
- **Acceptance:** Avatar's first preview holds a photo, letters, a dot and a +3; Badge's holds every look; Button's holds the three kinds; every Button, Input, Toggle and ToggleGroup in a first preview computes 32 high; Progress starts at 0 and ends at its value.

### 2.6 — Fields and choices with a label and a description
- Cause: the label, the description and the control were never one set, so each control drew its own small text.
- **LabeledControl** takes a description under the control. Input's page shows label, field and description in its first preview, then icons, text and buttons at both ends.
- **Textarea** in kolbox: no border, 14 text, 12 padding at the sides and 8 top and bottom, 8 corners.
- **Checkbox** in kolbox: 16 box, on is white with a black tick in dark and the reverse in light, never blue. Label 14 without letter spacing, and a description under it. Its preview starts unticked.
- **Switch:** its own page, the same label and description as Checkbox.
- **Acceptance:** Textarea computes a 0 or clear border, 14, 12/8 and 8; a ticked Checkbox computes the page's text color as fill in both modes; Checkbox and Switch labels compute 14 with normal letter spacing; all four pages show a label and a description.

### 2.7 — Toggle and ToggleGroup
- Cause: four parts draw "a button that is on" (IconToggle, ViewToggle, SegmentedToggle, ButtonGroup joined), each its own way.
- **Toggle:** a button that stays on, with an icon, text or both. Takes IconToggle's uses, its tones and its second icon.
- **ToggleGroup:** joined buttons as in Media; one can be on, or several (bold and italic). Takes ViewToggle's uses and the choices ButtonGroup joined draws. ButtonGroup keeps groups of actions.
- IconToggle and ViewToggle go to `_local/retired/` when nothing here uses them; other repos get the swap in the publish ticket.
- **Acceptance:** 0 uses of IconToggle and ViewToggle in `packages/` and `apps/`; ToggleGroup holds two on at once when it is set to several.

### 2.8 — Fewer atom pages
- **IconLoader:** one icon page, with IconFrame as an example on it. IconFrame stays in the code.
- **Pill** folds into Badge: Badge says something, Tag is clickable. Pill's uses move to Badge, then it goes to `_local/retired/`.
- **Image and Link:** no page. Both stay in the code.
- **Acceptance:** the Atoms list is exactly these 14: Avatar, Badge, Button, Checkbox, Divider, IconLoader, Input, Kbd, Progress, Switch, Tag, Textarea, Toggle, ToggleGroup; 0 uses of Pill in `packages/` and `apps/`.

### 2.9 — Short names (ruled 2026-12-16: *"make it short, Checkbox, Switch, Progress yes"*)
- ToggleCheckbox, ToggleSwitch and ProgressBar become Checkbox, Switch and Progress in kol-component: files, exports and pages. Every use in this repo moves over.
- The old names still work until the other repos have moved; the publish ticket carries the three swaps.
- Built first, so 2.5 to 2.8 are made under the new names.
- **Acceptance:** 0 uses of the old names in `packages/` and `apps/`; importing an old name still gives the same component.

### 2.10 — SegmentedField (ruled 2026-12-16, in place of Input OTP)
- Several small fields joined in one box, for values that belong together: X, Y, W and H; a size; a date. The look is Input's, with a thin line between the fields.
- Takes a list of fields, each with its letter, value and change. Arrow keys at the end of a field move to the next.
- FieldPair stays for two separate fields on a rail's grid.
- **Acceptance:** exported, with a page whose first preview holds X, Y, W and H; the box computes the same height and corners as Input at each size.

### 2.11 — One button in the site header
- His point 2026-12-16: the header icons are too small, and should have the tabs' hover at the search field's height, with room for an icon.
- Cause: three things on one line at three sizes. The search field is 32 with 8 corners, the tabs 32 with 4, the GitHub and theme buttons 24 with 4.
- Suggested: the header has one button, the tabs' own, and it takes text, an icon or both. GitHub, the theme toggle and the phone's search and menu buttons use it.
- 32 high, 8 corners like the search field, the tabs' hover fill, nothing at rest. An icon alone is 32 by 32 with an 18 icon, the size of the search icon. The thin lines between them stay.
- In kol-workshop's ShellLayout, `bar="site"` only; the other shells keep theirs.
- **Acceptance:** every button in the header computes 32 high with 8 corners, the icon-only ones 32 wide with an 18 icon; a hovered tab and a hovered icon compute the same fill.

### 2.12 — Every other atom and molecule gets one place (2026-12-16: *"what can we append to w2? all atoms and molecules?"*)
- Cause: kol-component holds 47 atoms and 120 molecules, and most were never sorted, so the showcase and Figma had to carry them all. Each one now has a page, sits on another part's page, stays in the code, or is retired.
- **Own page, Core:** Figure (with ImageBlock and VideoBlock), MediaPlayer (with PlaybackBar and PlayTile), SpecList, Stepper, TreeRow, NavRow, DocsToc.
- **Own page, Tools:** Knob (with KnobPanel and ParamBindDot), XYPad.
- **On another part's page:**
  - Button: ActionButton, CopyButton, CloseButton. Divider: DividerLabel. IconLoader: IconPlate, VectorLoader.
  - Input: InputMode, FieldPair. LabeledControl: Label, FieldRow. Dropdown: DropdownStepper, MultiSelect. Slider: SliderPanel.
  - Menu: MenuList, MenuFloat, AccountMenu. MenuBar: MenuItem. ModalShell: Modal, ModalHeader, FullscreenOverlay. Rail: RailHeader.
  - Table: SortHeader, SortControls. TabsRow: TabsDocument.
  - ColorSwatch: ColorInputRow, ColorRamp, SwatchGrid, SwatchTile, SwatchCaption, SwatchControls. PaletteBody: PaletteHarmonyWheel. LayerStack: LayerRow, StepList, ButtonGrip.
- **Code only, no page:**
  - Phone: MobileEmptyState, MobileSectionHeader, MobileThumbnail, MobileTitlePill, MobileActionsPill, MobileAnnouncementCard, MobileFileCard, MobileFileRow, MobileLargeTitle, MobileNotification, TooltipMobile.
  - Files and media: FileIcon, FolderCard, KindPreview, MediaTile, QuickLookFrame, PdfPage, BucketSplit, DocPage, DocFrontmatter, SizeOrDownload.
  - Website and page layout: ContentCard, ContentMedia, ContentRow, ContentText, AppItem, SectionCardItem, SectionText, SectionHeader, PageHeader, Header, PageControls, VariantsControl, ProfileCard, AnimatedTitle.
  - Inside other parts: TabChips, Chip, CodeCell, ConstructionForm, EmblaNav, FpsChip, LiveDot, OptionRow, RowMenuButton, Slot.
- **Retired to `_local/retired/`** (no import here or in any other kol repo, read 2026-12-16; read again before moving): BentoCard, CardFeatureItem, ColorField, ContentItem, Delta, DropdownTagFilter, IndexRow, InlineAddRow, InspectorRail, LinkAddRow, LoaderOverlay, PropertyInput, ReadingChapterNav, ReadingHighlight, ReadingNotes, ReadingSettings, SectionFooter, SectionLabel, SettingsControls, ShapeDropdown, SizeChip, SplitToolButton, TableColumnSummary, TaskRow, TiltBento, TocRow, ValueField. Their pages in the old showcase go with them.
- SegmentedToggle is imported by kol-atlas, kol-branding, kol-mirror and kol-website, so the old name keeps working and points at ToggleGroup.
- **Acceptance:** every file in `atoms/` and `molecules/` is named in this plan; the two page groups are on a page; 0 imports of a retired part in any kol repo; `pnpm showcase:all` still opens.

### 2.13 — How W2 is built: several Opus agents, one lead (2026-12-16: *"as many as you fucking please"*)
- **Stage 1, the lead alone**, because the rest stands on it: 2.9 short names, 2.11 header button, 2.7 Toggle and ToggleGroup, LabeledControl's description (2.6), 2.2b one search field. One finished page, Checkbox, is the pattern the agents copy.
  Built 2026-12-16: the header, the short names, Toggle, ToggleGroup, SearchInput, Checkbox and LabeledControl's description.
- **Stage 2, eight Opus agents at once**, each with its own parts. Each walks shadcn (2.0), fixes or builds the part, and writes its page and examples.
  1. Small parts: Avatar, Badge (takes Pill), Button, Divider, IconLoader, Kbd, Progress, Tag.
  2. Fields: Input, Textarea, Switch, LabeledControl, PasswordInput, QuantityInput, Stepper, SegmentedField, Radio Group, Native Select.
  3. Menus: Dropdown, Combobox, Menu, MenuBar, ContextMenu, PopoverPanel, Tooltip, LinkPreview, CommandOverlay.
  4. Windows and messages: ModalShell, Alert Dialog, Alert, Toast, EmptyState, Skeleton, Spinner, Rail, ResizeHandle, Scroll Area, Collapsible.
  5. Content: Accordion, Aspect Ratio, Breadcrumb, ButtonGroup, ButtonSplit, Card, Carousel, CodeBlock, DocsToc, Figure, Item, MediaPlayer, NavRow, Pagination, SpecList, Table, TabsRow, TreeRow.
  6. Calendar and values: CalendarMonth, CalendarWeek, CalendarDay, CalendarTimeline, MenuDatePicker, Slider.
  7. Tools, canvas and time: the Canvas, Paths, Shape and layers, Time and Type lists in 2.3, and the dock.
  8. Tools, colour and controls: the Colour list in 2.3, SliderStops, Knob, XYPad.
- **Stage 3, the lead alone:** the retirements (2.8, 2.12), then one look at every page, light and dark.
  Stages 2 and 3 built 2026-12-16: 100 pages, each looked at in light and dark with no console error. Retired to `_local/retired/242-unused-parts`. `TabChips` stays in the code, because kol-monitor imports it. `Pill` still works as a name and draws a Badge.
  At the publish: run `pnpm install`, restart the showcase, and move TimeStrip's two examples to the import from kol-hardware. Look through the kolbox apps (chess, tools, folio, media) for the new toggles, search fields, menus and popover cards.
- **Who touches what:** an agent edits only its own parts, their own CSS rules, and their pages. Exports, the showcase's list, changelogs, the plan and shared tokens are the lead's; an agent hands in the lines it needs.
- A part that needs another agent's part uses it as it is and says so; it never changes it.
- Each agent keeps its own notes file, `_local/retired/413-notes-and-plan-drafts/286-shadcn-walk/NN-<set>.md`, and its own browser tab. No agent starts a server, publishes, runs a gate or touches git.
- The lead reads each page that comes in against 2.0 and sends it back when it falls short.
- **Acceptance:** every part named in stages 1 and 2 has its page and its line in the notes; no page has a console error.

### 2.14 — Groups in place of Tools — ✅ built 2026-12-16
Source: `docs/operations/13-new-showcase/01-tools-walk.md`, his words and pictures for every part.
- Cause: 33 parts stood in one pile under the names of their code files.
- The Tools and Calendar groups go. The list reads Atoms, Molecules, Organisms, then the groups: Files, Workbox, Alignment, Bezier, Canvas, Color, Stroke, Functions, Analog, Time, Foundry.
- Atoms, Molecules and Organisms say what a part is made of; a group says what it is for. A part used in many places stands in the first three (Tree is a molecule, though files and layers both use it); a part made for one job stands in its group. Each part has one place.
- **Acceptance:** no group is named Tools or Calendar; every part in the walk stands in the group its line names; the five with no page (AddLayerButton, CurveEditor, EffectChips, GlyphCell, ZoomReadout) have none.

### 2.15 — One part where there were several — ✅ built 2026-12-16
- ColorPicker from ColorPickerPopover, PopoverPaint and PopoverSolid: no border, no empty space above. SliderStops is its gradient part.
- One calendar with four views (day, week, month, timeline), in Workbox. Workbox's home draws it.
- Stroke from PopoverStroke and StrokePanel, with the stroke section of fxr's rail.
- Bezier from BezierPathEditor and CurveOverlay: fills its box, a reset, the three mirroring choices.
- ControlsCard, new: a preview, a dropdown and fields or sliders. CurveEditor and TypeTester are drawn on it.
- **Acceptance:** each of the five is one export with one page; the old names still work and draw the new part.

### 2.16 — Short names — ✅ built 2026-12-16
- Swatch (ColorSwatch), Eyedropper (EyedropPick), ColorPicker, Bezier, Stroke, DatePicker (MenuDatePicker), Schedule (the four-view calendar), PaletteGenerator (PaletteBody).
- **Acceptance:** each page carries the short name; each old name still imports.

### 2.17 — A button made for one purpose belongs to its owner — ✅ built 2026-12-16
- AddLayerButton goes into LayerStack as a plain icon button. CloseButton, CopyButton, RowMenuButton, ButtonGrip, RailTrigger, ThemeToggle and hardware's IconButton are read the same way: one that is only an icon and a press becomes a Button in its owner.
- EffectChips becomes a Dropdown in fxr, by ticket, then retires.
- **Acceptance:** every one of them has a line in the walk's doc: kept with its reason, or gone.

### 2.18 — The parts that need work — ✅ built 2026-12-16
- PaletteGenerator: button groups, split buttons, a color spectrum with flags to drag.
- TransformationsPanel: ButtonGroup and Stepper, solid icons, the align row taken from AlignmentGrid.
- FunctionPlot and Bezier fill their preview.
- Foundry: the variable player, the variable loader and the glyph metrics view come over from kol-website.
- **Acceptance:** the palette's spectrum has one flag per color and dragging it changes that color; each Foundry part has a page.

### 2.19 — States drawn wrong at their source — ✅ built 2026-12-16
Source for 2.19 to 2.26: `docs/operations/13-new-showcase/02-core-walk.md`, his words and pictures for every part.
- The inverted button's hover stops mixing in `--kol-surface-inverse`, which is cream in kolbox.
- The focus ring shows on Tab only: the seven files that draw it as a shadow use the same outline as the rest.
- No border on a field while typing (`--kol-input-focus-w`), and no grey border on a secondary button's hover: the accent takes its place.
- The state colors (danger, success, warning, info) get kolbox values. The contents list drops its weight of 100.
- **Acceptance:** the inverted button's hover is a pure grey; a click followed by Shift leaves no ring on a TreeRow and Tab draws one; a focused Input computes 0 outline; danger text on a menu reads 4.5 or more; DocsToc's rows compute weight 400 or more.

### 2.19b — One base under everything you press (agreed 2026-12-16) — ✅ built 2026-12-16
- His point: *"unless we had a base button 'skeleton' that button and any other text + icon would use?"*
- Cause: Button, the rows and the tabs each write their own hover, focus ring and disabled state, so each drifts alone. The seven rings in 2.19 are that.
- **ButtonBase**, new, in kol-component: the press, hover, focus ring, pressed and disabled states, and an icon beside a text. It draws a button, or a link when given an address.
- It holds no padding, alignment, height or color. The part sets those, and the base reads the part's hover color. A request for one of them on the base means it belongs in the part.
- Drawn on it: Button, TreeRow, NavRow, the menu rows (MenuItem), OptionRow and TabsRow's tabs. A control inside a row (arrow, eye, lock) stands beside the pressed area, never inside it.
- Code only: no page in the showcase, like Slot. Any new part with an icon, a text and a press starts from it.
- **Acceptance:** those six hold no `<button>` and no focus or hover rule of their own; changing the ring in ButtonBase changes it on all six; none of them changes size or place; ButtonBase has no prop for size, padding, alignment or color.

### 2.20 — The part fills its preview — ✅ built 2026-12-16
- Cause: the box grows with its part, and the parts are too small in it.
- Carousel shows one large slide with an arrow on each side. ContextMenu's area fills the box, CodeBlock is the box, the toast rises inside it, MenuBar has room for its open menu.
- Tooltip says where to hover. DocsToc opens with the ticker wheel, with no white scroll bar.
- The size examples go from TreeRow, SegmentedField and IconLoader.
- **Acceptance:** the toast's and MenuBar's open menu's boxes lie inside their preview; ContextMenu's area and CodeBlock compute the preview's inner width.

### 2.21 — Core's pages, regrouped — ✅ built 2026-12-16
- Button group: ButtonGroup with ButtonSplit in it, drawn as Copy Page is. Button links to it.
- Input: every kind under one another (text, letter, icon, unit, group, form). The code field is SegmentedField redone, one character per box (`InputCode`, my name); this replaces 2.10's X, Y, W and H.
- Rich text, new: text styles, inline code, CodeBlock, Figure, quote, lists, pull-out.
- Link with LinkPreview (Link gets a page after all, in place of 2.8). Media with MediaPlayer and Quick Look. DatePicker with Calendar.
- TabsRow keeps the row; TabsDocument goes to Canvas; the column is no tab, gets no page and moves into the window (WindowFrame), where ModalDialog's hand-drawn copy of it also goes. It has no name: a title with a text under it, on its own, is an Item.
- Files, a new group: one page with the columns (ColumnBrowser), the rows and the grid as three views, linked to Tree. Solid folders. The rows come out of the media library as a part.
- Tree, new, under Molecules, in place of TreeRow's page and the Layers group. It is given a list and draws the rows, the steps in and the opening; today every caller writes the rows out by hand.
  - TreeRow stays in the code as its row, drawn on ButtonBase (2.19b), and its two looks (plain and `list`) become one. LayerRow is that row with an eye, a lock, a rename and a drag, as it already is.
  - The page shows files, counts, and layers (LayerStack, which has no page of its own). The folder rows in Files are drawn with the same row.
- Breadcrumb's page also carries the folder and file count, which becomes a part of its own.
- No page for LabeledControl, Figure, SpecList or Slot. Item takes over SpecList's job as a list with lines between.
- **Acceptance:** Tree draws a three-deep list from data alone; a file row and a layer row at the same size compute the same height, hover and corners; each page above exists and no part on it has a second page; every box of the code field computes the same width.

### 2.22 — Sizes that look uneven — ✅ built 2026-12-16
- Button: 10 on the icon's side and 12 on the other; icons at 16 for every button that stands in a row with text.
- Breadcrumb at 14 in the showcase, with a chevron and a folded middle, and an example with the folder and file count.
- The player's bar after QuickTime: small padding, the timeline takes what is left.
- **Acceptance:** the computed paddings are 10 and 12; the timeline is at least half the bar's width.

### 2.23 — Code in kolbox's colors — ✅ built 2026-12-16
- CodeBlock drops One Dark and reads kolbox's palette, which already is his terminal's; kitty's soft blue is added as one new color.
- Examples: jsx, bash, zsh, js, ts, python, c++, go, rust, markdown, a file tree, a dashboard in text.
- **Acceptance:** 0 colors from One Dark in a rendered block; twelve examples on the page, in light and dark.

### 2.24 — Parts that gain something — ✅ built 2026-12-16
- LinkPreview's first example has a thumbnail. Item gets hover, press and an opening row. Card's Edit has no fill and shows an icon on hover.
- Button and Badge get a spinner example; Badge gets a link, colors, and a first preview named by role.
- MenuBar gets an example opened from the app's mark. The filled star is yellow, folders are solid.
- **Acceptance:** each of these is an example on its page; Item's second row opens and closes.

### 2.25 — Search finds more than names — ✅ built 2026-12-16
- His point: "vertical" is the title of an example on the TabsRow page, and search said nothing found.
- Cause: the site's search list holds page names only.
- Every example title is a hit of its own that opens the page at that example. A page is also found by its description, prop names, tags and old names.
- **Acceptance:** typing any example's title gives that example; "spinner", "folder" and "SegmentedToggle" each find a page.

### 2.26 — The metadata behind F — ✅ built 2026-12-16
- The shortcut is there: F on a component page shows its frontmatter, and nothing on the page says so. It shows nothing useful, because all 100 pages carry the same one tag.
- Each page gets: what it is (atom, molecule, organism), its group, what it is drawn with, what draws it, which apps use it, its related pages and its old names. The first four are read from the code, so they cannot go stale.
- Pressing a tag or a name there opens search with it, so the connections can be followed.
- **Acceptance:** F on Tree shows molecule, LayerStack among what draws it, and TreeRow among its old names; pressing a tag lists every page that has it.

### 2.27 — How 2.14 to 2.26 are built — ✅ built 2026-12-16
- Same rules as 2.13: Opus agents, one lead, each agent in its own parts, notes in `_local/retired/413-notes-and-plan-drafts/287-walks-build/`. shadcn for layout and how things work, kolbox for the look. His words in the two walks decide, then these phases.
- **Stage 1, the lead alone:** 2.19, 2.19b (before any agent starts, because their parts stand on it), 2.25, 2.26, the list and names (2.14, 2.16), and which small buttons stay (2.17).
- **Stage 2, eight agents at once**, each with its parts' share of 2.15, 2.18 and 2.20 to 2.24:
  1. Button, Button group, Badge, IconLoader with IconFrame, Breadcrumb with the count, Item (takes SpecList), Card, EmptyState, Carousel.
  2. Input with SearchInput, InputCode, Stepper, LabeledControl's examples.
  3. Menu, MenuBar, ContextMenu, Tooltip, Toast, TabsRow, the window and its list.
  4. Rich text, CodeBlock and its colors, Link with LinkPreview, DocsToc.
  5. Files, Tree with the layers, Media with the player and Quick Look.
  6. ColorPicker, Swatch, Eyedropper, SwatchStack, PaletteGenerator, Stroke.
  7. Bezier, Functions, ControlsCard, TransformationsPanel, Alignment, Canvas with TabsDocument.
  8. Schedule, DatePicker, Time, Analog, Foundry.
- **Stage 3, the lead alone:** the retirements, then one look at every changed page, light and dark.
- kol-fxr and kol-website are read, never changed. An old name that another repo uses keeps working. No publish, no checks, no tickets until the publish.
- **Acceptance:** every acceptance line from 2.14 to 2.26 is true; no page has a console error; every part in the two walks has what its "Goes to" or "Group" line says.

### The third walk, 2.28 to 2.39
Source: `docs/operations/13-new-showcase/03-third-walk.md`, his words and pictures, with the earlier notes that did not hold. 2.29, 2.30 and 2.31 are built; the rest is not.
- Cause of the whole round: parts were built by many agents at once, against values and not against his notes, and questions were taken as orders. There was no rule for state, size, corner, gap, label, menu width or surface, so every part made its own.
- Three laws for the rest of W2:
  - **A question or a thought from him is answered, not built.**
  - **No name, color or look changes without his yes.**
  - **Every part is asked "do we need this, what does this solve?"** (his words). A part with no clear answer goes on the list in 2.28.

### 2.28 — One job, one component — TALK: an open list, added to as we go (what stands below is ruled in 2.62)
- His ruling: *"we dont have to have a hard ceiling, its more about the principle, like you say in popover button, 10 times same function is rediculous."* shadcn's 67 pages are the measure for how small it should feel, not a limit.
- Cause: parts that do the same job have a name and a page each. The left menu has 91 names.
- A page joins another when both do the same job. It becomes an example there under its own name, and search still finds it. A part with a job of its own keeps its page.
- His ruling: *"we dont have to decide, just keep adding to that list."* Nothing below is final, and a part only moves or leaves on his word.
- **Might join another page:**
  - Menu takes NativeSelect. Input takes PasswordInput. Stepper takes QuantityInput.
  - ContextMenu, MenuBar and Collapsible keep their pages (ruled 2026-12-17: shadcn has each, and *"they are valuable"*).
  - Badge takes Tag. IconLoader takes IconFrame. Media takes AspectRatio.
  - ColorPicker takes Eyedropper. Swatch takes SwatchStack. Canvas takes CanvasGuides and CanvasRuler. Bezier takes PathNodeOverlay.
- **Might go out altogether:**
  - AspectRatio: it keeps a box in one shape, which one line of CSS does. Until then it sits with Media.
  - NativeSelect: it shows what the browser draws by itself. Until then it sits with Menu.
  - IconPlate: it shows an icon on its drawing grid, for the one who draws icons.
  - Slider's many kinds. His words: *"it has like million variations, I'd be extra looking out for do we need all that?"* Each one (minimal, dual, scrub, panel, steps, vertical, the three ways to show the value, SliderPanel) is asked what it solves and where it is used, before 2.32 redraws any.
  - The Size examples on every page but Button and Input (18 of them), as 2.31 says. They still stand, and go on his yes.
  - CodeBlock's ten language examples, for one with a language picker. They stay until his yes.
- **Get a page:** Chart (2.38), Field (2.47) and States (2.42).
- A new part is first looked for among the ones we have; it is added only when none does its job.
- The names Schedule, PaletteGenerator and Eyedropper were mine, and are his to change.
- **Acceptance:** every page left can say in one sentence what it solves, and no two say the same; a part that joined another has no row in the left menu and still gives a hit in search.

### 2.62 — The 2.28 list, ruled (2026-12-17: he took the suggestion; corrected by the Fable review the same day) — ✅ built 2026-12-17
- **Pages that join, the part stays exported:** PasswordInput becomes an example on Input, QuantityInput on Stepper (Folio draws it), Tag on Badge (15 package files draw it). Each old name goes into the new page's `aka:`.
- **Parts that go out:** AspectRatio and NativeSelect are retired to `_local/retired/` with their pages; no other repo draws either. Card's and Carousel's examples take Tailwind's `aspect-*` in its place, and search for the two names opens Media and Dropdown.
- **Slider, page only:** it shows plain, range, stops and vertical, plus disabled, with the value box as the one value display. No kind leaves the package: `scrub` is the video seek bar in PlaybackBar, `panel` is drawn by kol-hardware, fxr, monitor and mirror, and the plain-text value has call sites in fxr and the website.
- **Size examples:** 16 pages have one besides Button and Input. Eleven go now (Avatar, Badge, Card, Combobox, Dropdown, Item, Kbd, NavRow, Switch, Toggle, ToggleGroup), two go with their pages (NativeSelect, PasswordInput), and OriginPicker, Swatch and TypeTester wait with the design tools.
- **CodeBlock:** the ten language examples become one, with a language picker.
- **Breadcrumb's Slash text:** "Without `chevron` a slash stands between the crumbs."
- **With the parked design tools:** Eyedropper into ColorPicker, SwatchStack into Swatch, CanvasGuides and CanvasRuler into Canvas, PathNodeOverlay into Bezier; IconPlate and SliderPanel. Schedule and PaletteGenerator keep their names. Eyedropper keeps its name (ruled 2026-12-17, after the review).
- **Acceptance:** the five have no row in the left menu, and a search for each name opens the page named above; no file here imports AspectRatio or NativeSelect; no Core page but Button and Input has a Size example; Slider's page shows one value display, and PlaybackBar and the hardware sliders compute as before; CodeBlock has one language example and it switches between ten.

### 2.29 — What he never approved goes back — ✅ built 2026-12-16
- Code gets its earlier colors (One Dark) back.
- InputCode is SegmentedField again: page, export and file. CodeBlock is its own page again, and Rich text links to it.
- The blue border on a dark button's hover goes (View Code, Save for later, every secondary button). The hover becomes a change of fill, as on the other buttons.
- **Acceptance:** a rendered block computes One Dark's colors; `/components/segmented-field` and `/components/code-block` open; no button computes the accent on its border when hovered.

### 2.30 — One rule for every state — ✅ built 2026-12-16
- Cause, read frame by frame: three hover speeds (0, 150 and 200 ms), neighbours that touch, and fades that run both ways, so two parts are lit at once on the way from one to the next. On has the same fill as hover, so a click shows nothing until the pointer leaves.
- Hover changes at once, in and out, on everything. On, off and opening keep their short movement.
- On is one step stronger than hover, and stays stronger while hovered. It changes the fill only; the text and icon keep their color. Pressing down shows its own step.
- An icon fills when its toggle is on, where the set has the solid one. `bookmark-solid` is missing and is drawn.
- Every kind of button has a hover fill, Dropdown's button and the dark one included. (Changed 2026-12-17: 2.42 for ToggleGroup and View Code, 2.51 for what opens a menu.)
- The ring is drawn on Tab only. Everything you can press has the pointer cursor. Words on controls, menus, tabs and headers cannot be selected.
- Drawn once, in ButtonBase and its `--kol-press-*` values. TabsRow, MenuBar, Tree, Item and the calendar's days read the same ones.
- **Acceptance:** recorded from neighbour to neighbour on ToggleGroup, DatePicker, Tree, Item and Menu, no frame has two lit; with the pointer still on it, a pressed toggle computes another fill than before the click; after a click no ring, after Tab a ring.

### 2.31 — One size, and one table of measures — ✅ built on Button, Toggle, ToggleGroup, Input and Menu 2026-12-16
- His words: *"We also have to maintain ONE breakpoint size on shocase"*; *"are we opperating without corner rules?"*; *"are there any rules on texts and lables?"*; *"what is chosing surfaces???"*
- **Size:** the showcase is a website, and its base is 32 high with text at 14 (`md`). His ruling: *"one size, 32 is agreed for most things."* Only Button's and Input's Size examples show the others; the other Size examples go.
- **Compact is its own set** (his ruling: *"compact ui is a seperate thing. f.e. fxr uses mainly small buttons"*): 24 high, for settings and rails in apps like fxr. Parts made for a rail (Stroke, TransformationsPanel, ColorPicker, PaletteGenerator, TimelineDock, Tree's layers) are shown at it, and one part never mixes the two.
- **Text at the base:** label 14 medium, description 14 in the quieter ink, value 14. Nothing under 12, no capitals. Analog keeps the small print on its hardware.
- **Corners:** 8 on controls and fields at 32, 4 on compact ones and on what stands inside a control (Kbd, checkbox, badge), 12 on cards, menus and windows.
- **Gaps:** 8 inside a part, 16 between parts, and nothing at 1, 2 or 3. Joined buttons keep their line.
- **Surfaces:** page, card, field and preview are four tones, each a visible step from the one it stands on.
- **Preview:** three heights, 288, 384 and 480. The part fills its box to 32 from the edges where it can stretch (chart, table, canvas, media, carousel, files, calendar), and sits centred where it cannot.
- The table is written in `docs/documentation/01-foundations/09-sizes.md`, and the parts read it. The apps keep their compact sizes.
- **Acceptance:** measured over every page: controls are 32 high, or 24 throughout on the compact parts named above; text 12, 13 or 14 in previews except headings, samples of type and compact parts, corners 4, 8 or 12, three preview heights, and no first preview below the fold at 1280 by 780.

### 2.32 — Slider is an atom — ✅ built 2026-12-17
- First the question in 2.28: which kinds do we need. Only those that stay are redrawn.
- Cause: one rule paints every word inside a slider as a box (8 padding, a fill, 64 wide), and the field variant puts the track in a container with a gap of 2.
- No container in any variant, disabled included. The track is 4 high and full round, the thumb 12, the ring round the thumb on hover, as in shadcn.
- Label to the left, value to the right, 12 between them. Steps are small marks under the track. Two ends have two equal thumbs, the filled track between them and one value, "20 to 80". Vertical numbers stand centred over their track.
- Its examples are shadcn's: range, several thumbs, vertical, controlled, disabled. SliderPanel's own label style goes. TypeTester, VariableLoader, VariablePlayer and ControlsCard get the same slider.
- **Acceptance:** no element round a track computes a background; 0 gaps of 2; a vertical number's centre is within half a pixel of its track's; Slider stands under Atoms.

### 2.33 — What opens — ✅ built 2026-12-17
- **Windows** (ModalShell, AlertDialog, the prompt) open centred in the screen over a dimmed page. A field inside is as wide as the window. A floating window, like the inspector, opens beside the button that opened it.
- **A press outside closes** all of them, AlertDialog included, and counts as Cancel.
- **Menu width and side:** as wide as its content, at least 160, and never narrower than the button that opened it. It lines up with that button's left edge, and with the right edge only where the screen ends. It opens upward where there is no room below and follows its button on scroll; the code does both today, so this is checked and not rebuilt.
- **DatePicker** stays open after a pick, until a press outside or Escape. The days are 28 with corners of 8 and a gap of 4; a range still runs unbroken between its ends.
- **Selected text** is a soft blue and keeps its ink, in fields and on the page, as in Chrome.
- **Acceptance:** each window's centre is the screen's centre; a press at the screen's corner closes each; every menu's left edge equals its button's and its width is at least the button's; the month is still open after a pick; a selected field's text keeps its color; a menu near the screen's foot opens upward.

### 2.34 — Rail, after shadcn's drawer — ✅ built 2026-12-17
- Stands in from the screen's edges by 8, corners of 16, the page behind it dimmed and blurred. Title and description, options as cards you pick, and buttons across its width at the bottom.
- Same for left, right and bottom. The docked Rail of an app keeps its straight edge; only the one that slides over changes.
- **Acceptance:** 8 from three edges, a blur computed on the page cover, and a recording of it opening and closing with no jump.

### 2.35 — Table and Data table — ✅ built 2026-12-17
- One table drawn after shadcn: no grid of cells, lines between rows only, one padding, the full width of the preview. It gets a total row and a caption.
- Data table is an example on the same page: filter field, Columns menu, checkboxes, sort, a menu on each row, the count of picked rows, Previous and Next.
- SortControls shows an arrow on every label, quiet until it is the one sorted by, drawn with IconLoader at 16.
- **Acceptance:** every cell in every example computes the same padding; the data table's sort, filter, column menu and pages work; three arrows on three labels.

### 2.36 — One popover, one window, one menu in the code — ✅ built 2026-12-17 but MenuFloat, which draws no box and does not go through Menu; list in docs/operations/13-new-showcase/05-one-box.md
- His question: *"what popover button is this? in one shape or form it exist muliple times with different names."* It is a Button that opens PopoverPanel. kol-component holds that card under ten names: Popover, PopoverEffect, PopoverPaint, PopoverStroke, PopoverStyles, PopoverTypeSettings, ColorPickerPopover, SearchPopover, SettingsPanel and MenuFloat.
- PopoverPanel is the one card. The others give it their content and hold no box, corner, shadow or placement of their own.
- The same for windows: the 21 `Window*` files are content in one ModalShell. The same for menus: MenuFloat, AccountMenu and MenuList are Menu.
- A name nothing imports in any KOL repo retires to `_local/retired/`. A name in use keeps working.
- **Acceptance:** one file draws a popover's box, one a window's, one a menu's; a list of every name says kept, content only, or retired.

### 2.37 — Page by page — ✅ built 2026-12-17 for Core but Rich text's and Schedule's first previews, 583 and 598 high
Each first preview shows one thing, beside shadcn's page for the same part.
- **Alert:** a close button. **Textarea:** grows as you type, the corner pulls both ways.
- **LinkPreview:** the two links in the sentence open two different cards: one upright with a small picture, one a row with the picture left and the text right. Both stay inside the preview.
- **Kbd:** one gap of 4, caps of one size, "+" between keys pressed together.
- **IconLoader:** one row of icons. IconPlate leaves the site. IconFrame is an example. **Breadcrumb:** 14 in every example.
- **Menu:** the first preview is the whole dropdown menu: a label, shortcuts, a submenu, lines, one disabled and one red row. One sentence says Menu runs a command and Dropdown picks a value.
- **Media:** a landscape video that plays with sound, inside 384. Every icon in the bar is 16.
- **Stepper:** stepping keeps the cursor in the field until a press outside. The unit stands right after the number.
- **Tooltip:** on a button, its tip 6 from it. **Tree:** the lit row stands in from both edges with corners of 4 (4 because a row is 24 high).
- **Split icon button:** holds the tool picked from its menu, each half lights by itself, the name and key show on hover. The two in PaletteGenerator are drawn as Copy Page.
- **Card:** Edit stands on the card's own edge. **Bezier:** gets the pen and the bend. **FunctionPlot, Stroke, TransformationsPanel:** fill their box, and the borders inside Stroke, TransformationsPanel and ColorPicker go.
- **Carousel, GlyphMetrics, Rich text, Schedule:** their first preview fits in 480.
- **Acceptance:** each line above is true on the live page, tried with mouse and keys.

### 2.38 — The site — the left list scrolling to the lit row built 2026-12-17; the Chart page ✅ built 2026-12-17
- Opening a page, from search, Home or a link, scrolls the list at the left to its lit row. Today the row is lit out of view: the list is 3640 high in a 676 window, so a page in the lower groups cannot be seen there.
- Charts opens with one large card that fills the preview: totals in the header, bars under it. The kinds (line, bar, donut, scatter, heat map and the rest of kol-dashboards) follow as examples on the one Chart page.
- **Acceptance:** after search picks Table's page, and after Home's link to it, the lit row is inside the visible list; the Chart page opens from the Charts tab and from Components.

### 2.39 — How these are built: a few at a time
- His words: *"it much easier to maintain a beautiful system if its done incrementally and well. like we started."* One builder, no agents at once.
- **Order:** 2.29, 2.30 and 2.31 came first, on five pages, and he looked: that was the fourth walk. The sets that follow stand under W2's order, and he looks at each.
- **Before a set is shown:** shadcn's page is opened beside ours for each part. Each of his notes on those parts, from all four walks, is tried on the live page, and gets yes or no in `_local/retired/413-notes-and-plan-drafts/288-note-check/`. A no is fixed before he sees it.
- Hover and opening are recorded and read frame by frame.
- He gets the set's links and nothing that was not asked for.
- **Acceptance:** every note in the four walks has a yes with the page it was tried on.

### The fourth walk, 2.40 to 2.53 (2026-12-17)
Source: his messages of 2026-12-17 on the five pages and Home, with shadcn's pages as the reference. Pictures 435 to 534 in `_local/trash/_media/289-fourth-walk/`. Written up in `docs/operations/13-new-showcase/04-fourth-walk.md`, as the third was, when the first set is built. Built 2026-12-17 but for what the headings say.
- Cause of the round: 2.30 and 2.31 set values, not one ladder. Each part still picks its own step for hover and on, and its own corner, so "one stop too bright" turns up part by part.
- His ask: *"can we account for these as a priority, and see where what we have in our code falls there into?"* 2.49 is that map.

### 2.40 — A page that is done says so — ✅ built 2026-12-17
- A page he has cleared gets `status: cleared` in its frontmatter and a green dot by its name in the left list. It is not touched again unless he opens it. Only his word sets it.
- **Acceptance:** a page with the field shows the dot; a page without it shows none.

### 2.41 — The info card links, it does not search — ✅ built 2026-12-17
- A name on the card (Drawn with, Draws it, Related) that has a page is a plain link, underlined on hover, and a press goes there. A name with no page (BrowseControls, ChessSidebar, an app) is plain text.
- No boxes round them, as shadcn's link under a title. A long Draws it shows its first line and folds the rest, as the code does.
- Cause of "Atoms" beside "molecule": Group is read from the site's list and Is from the file's folder. Is follows the group on Atoms, Molecules and Organisms pages, and the folder only on the others.
- His ruling (2026-12-17): Control is a kind of part (button, input, dropdown and more), a link through the metadata and not a place on the site. A page that is a control gets `kind: control` in its frontmatter; no other kind is made up, and the card and the left list do not change for it.
- **Acceptance:** no name on the card computes a background or border; every link on it opens a page and no name without a page is a link; ToggleGroup and Slider say one thing in Is and Group; Button, Input and Dropdown carry `kind: control`.

### 2.42 — One state ladder, set once, on its own page — ✅ built 2026-12-17
- Cause: the steps live in each part, in four of the theme's files. They move to one block in `packages/theme/kol-components-atoms.css`, beside `--kol-press-*`, and every part reads them.
- **The steps:** rest field, hover field-hover, pressed down and on field-strong, on while hovered field-strong. On was field-deep (ruled 2026-12-17). Light mode takes the same names.
- **The page:** States, under Docs. It shows rest, hover, down, on, focus, disabled and the movement (what is instant, what moves, how long) live, each with its token's name. The CSS is the source and the page reads it (his words: *"so hover and animations in css would have a source of truth to reference"*).
- From shadcn's button we take the one small step on hover and the ring on Tab. Its border is a look and is not taken. The 1 pixel press is taken, on his word (2.54).
- ToggleGroup at rest has quieter letters; hover raises the letters, not the fill; on keeps them full and takes the on fill. "One at a time" becomes "Exclusive".
- Replaced by 2.54: View Code is a ghost button. Was: View Code alone shows a border on hover and keeps its fill. The border is the theme's own line, not the accent he turned down in 2.29.
- **Acceptance:** the steps are written in one block and no part's rule names a field step for hover, down or on; on is one step above hover in light and dark; View Code's fill is the same at rest and hovered, and its border is not the accent; ToggleGroup's idle letters compute below full ink and its hover changes no fill.

### 2.43 — Corners worked out from 32 and 8 — ✅ built 2026-12-17
- His rule: 32 high has 8. (Heights are 24, 28, 32 and 40 since 2.59.) A control's corner is a quarter of its height, to the nearest step of 4 at or under it: 24 has 4 (ruled 2026-12-17), 28 has 4, 32 and 40 have 8.
- What is not a control has its own: 12 on cards, menus and windows, 16 on the Rail that slides over (2.34). Round things (switch, avatar, a slider's thumb) stay round. The calendar's days keep 8 (2.33).
- The header row of a page (Copy Page and the two arrows) goes from 28 to 32 with 8.
- **Acceptance:** every control's corner is the table's value for its height; Copy Page and both arrows compute 32 and 8; the table in `09-sizes.md` says the same.

### 2.44 — Input after shadcn's Field — ✅ built 2026-12-17
- Built after 2.47, as its label and help are Field's parts. The first example is a field with the label "API Key", "sk-..." in it and the line "Your API key is encrypted and stored securely." under it, his words.
- Letter and Unit are one FieldPair example named Geometry (ruled 2026-12-17): a symbol on the left stands for the value, a letter, number, degree or icon, and any unit stands in the value, "0°", as "10%" does.
- The button inside a field is 24 with corners of 4, and has no fill of its own at rest. Today it is lighter than the field.
- Focus is a faint border as in fxr (ruled 2026-12-17).
- Selected text is blue and keeps its ink (2.33 holds it).
- **Acceptance:** the first preview reads those three lines; one example imports FieldPair; a button inside a field computes 24 high, corners of 4 and no fill at rest; a focused field computes a border and it is not the accent.

### 2.45 — One search — ✅ built 2026-12-17
- Cause: the top bar's search (32, icon 18, text 11) and Input's search (text 14, 12 at the sides) are two drawings of one thing.
- One SearchInput, used by both, at the showcase's measures: 32 high, icon 16, text 14, 12 at the sides. The top bar's 11 goes, as nothing is under 12.
- **Acceptance:** both compute 32, 16, 14 and 12.

### 2.46 — Icons and inline code — ✅ built 2026-12-17
- His rule: an icon never takes an `fg-*` ink, as its lines show through where they cross. Read live on Input: icons at .48, .64 and .72, the error's info icon among them.
- Every icon takes the solid ladder (`text-oq-*`), which the theme has. IconLoader does it for an icon inside quiet text, so no caller has to.
- Inline code is TG Rot Mono. Today it computes Inter at 12, in the text and in the props table.
- **Acceptance:** no icon on any page computes a see-through color; every `code` on a page computes TG Rot Mono.

### 2.47 — Field, done properly (ruled 2026-12-17) — ✅ built 2026-12-17
- His ruling: *"I think we should make the Fields page really good, because its so CORE UI"*; what goes in is mine to choose.
- Cause: a label, its help and its error are drawn in four places today: Label, LabeledControl (which has four looks), FieldRow, and Input, which draws its own error. None ties the help or the error to the control. Form sits in Input, though it is layout.
- **One Field, in parts**, after shadcn's: Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldSet with FieldLegend, FieldSeparator. Field stands stacked or beside (label left, control right, for settings).
- Label and LabeledControl's form look become Field. About 50 files import LabeledControl, so it keeps its name and its compact looks (settings, hardware) and is drawn with Field's parts; it retires when nothing imports it (2.36's rule).
- FieldRow keeps its own job, one row of a record that picks its control, and takes its label and hint from Field. Input's `error` text is drawn by FieldError. FieldPair stays a control and sits in a Field.
- The label is tied to its control, the help and the error are read out with it, and an error marks the control invalid, all done by Field and not by the page.
- Measures from 2.31: label 14 medium, help and error 14 in the quieter ink, 8 inside a field, 16 between fields. 24 between sets is new, and goes in the table in `09-sizes.md`.
- **Examples, eight:** a whole settings form first (sets, a separator, Save and Cancel); input with help; textarea; select; checkbox and switch beside their text; radio as choice cards; a fieldset with its legend; error and disabled.
- Input's form example moves here. Every control page's first preview with a label uses Field.
- **Acceptance:** `/components/field` opens with the eight examples; every label's `for` matches its control's id; every help and error is in its control's `aria-describedby`; an error sets `aria-invalid`; gaps compute 8, 16 and 24; Input has no form example; no showcase example on a Core page imports Label or LabeledControl; one file draws a field's error.

### 2.48 — CodeBlock after shadcn's — ✅ built 2026-12-17
Read against `ui.shadcn.com/docs/components/base/code-block`, 2026-12-17.
- Today: a file name, line numbers, copy, and a fold after 12 lines with "Show all". Long lines wrap, with no way to turn it off.
- **The header:** an icon and the file name at the left, and wrap, download and copy at the right as small quiet icon buttons (ruled 2026-12-17). Without a header the buttons float at the top right, on hover and on focus, always on touch.
- **Lines:** long lines scroll, and Wrap turns them. Numbers can start at any line and are never copied. A line can be marked, added or removed, the last two with a + or − as well as a tint.
- **Height:** a cap with faded edges as it scrolls. Show more is a quiet button in a footer, in place of the bar with a line over it.
- **Kinds:** a terminal with its colors, an error, and a small size, which we have.
- It stays one component with props, and stays on the highlighter we have.
- Not taken: Trace, Message, streaming, right to left and server drawing. Nothing in KOL asks for them.
- **Examples, as shadcn's page has them:** first the whole header on real code, then plain, header, floating buttons, line numbers, start line, wrap, marked lines, diff, height, show more, small, error, tabs with one file each, terminal, markdown.
- The code under a preview keeps its copy button only. The ten language examples wait for his yes (2.28); shadcn's page has none, only a list of the languages.
- **Acceptance:** wrap turns long lines both ways; the download has the language's ending and the same text; copy gives the whole text while folded and no line numbers or diff marks; the floating buttons show on Tab; a long block opens and closes; a terminal sample shows its colors and no escape codes.

### 2.49 — shadcn's pages first, and where ours fall — ✅ built 2026-12-17 from Field to Dialog; Sidebar, Table and Tabs wait for sets 5 and 6
His priority list, each beside what we have. A page is built short, as shadcn's is.
- **Field:** no page today; 2.47. **Slider:** Slider; 2.32. **CodeBlock:** CodeBlock; 2.48.
- **Collapsible:** Collapsible; a settings example where one corner field opens to four, as Figma's. Accordion keeps its page.
- **Combobox:** Combobox; one and many, with a clear button. **Command:** CommandOverlay; groups and a list that scrolls.
- **Context menu:** ContextMenu; groups, icons, checks, a red row, opens where the mouse is.
- **Dialog:** ModalShell and AlertDialog (2.33); a share link, a footer that stays. **Drawer and Sheet:** Rail (2.34).
- **Menubar:** MenuBar. **Tabs:** TabsRow. **Radio group:** RadioGroup; choice cards. **Table:** Table (2.35).
- **Sidebar and File tree:** Files, Tree and NavRow; Tree gets an example inside a rail. The whole sidebar is a block (3.2).
- **Skeleton:** Skeleton has 3 examples, shadcn 8. Those that stand for a part we have are added.
- **Message, Message scroller, Group chat:** no part in KOL; PARKED, see the list at the end. **Navigation menu, Questionnaire:** set 6 (2.58).
- **Acceptance:** every example named above is on its page, and works with mouse and keys.

### 2.50 — Home shows what we have walked (2026-12-17) — ✅ built 2026-12-17
- Cause: Home's cards list every component page, design tools included, which he has not walked yet.
- The cards show Core (Atoms, Molecules, Organisms) and Charts only. The design-tool groups, Alignment down to Foundry, leave Home, the left list and search while we are on Core (2.53). Charts has no page until 2.38, and its card comes with it.
- The hero starts higher, as shadcn's does. Today it is at least 60 of the screen's height, with its words in the middle (`apps/showcase/src/Home.jsx`).
- A card's title is a Link, which underlines on hover, at 14 and without capitals. It was a label of 10 in capitals that only changed its ink.
- One preview per card. Button showing several kinds is his to talk about later.
- **Acceptance:** no card on Home is from a design-tool group; at 1280 by 780 the headline's top is within 160 of the header and the first row of cards starts above the fold; each title computes 14, underlines on hover and opens its page.

### 2.51 — A dropdown shows it is open by opening (2026-12-17) — ✅ built 2026-12-17
- His words: *"dropdown doesnt in my opinion need hover or selected state, unless it just chevron turning, because its already producing a ddropdown, which shoudl be select enough."*
- Cause: the button that opens a menu takes the same hover and open fills as every other button. The hover fill on Dropdown's button was added in 2.30, and it goes.
- Every button that opens a menu (Dropdown, Combobox, Copy Page's chevron, NativeSelect, the menu bar's triggers, Menu's Open) keeps one fill at rest, hovered and open. Where it has a chevron, the chevron turns when the menu opens. NativeSelect's list is the browser's, so its chevron stays still.
- Menu's Open looks disabled at rest (ink at .48), goes full on hover and turns grey when open. It takes full ink at rest and the one fill.
- Focus after Tab still shows its ring.
- **Acceptance:** on every such button the fill is the same at rest, hovered and open, and the ink is full at rest; each chevron but NativeSelect's turns when the menu opens and turns back when it closes; Tab still draws the ring.

### 2.52 — Y shows the YAML, F keeps the card (2026-12-17) — ✅ built 2026-12-17
- His words: *"this is not frontmatter, this is a childprooof list of relations. which again is super nice. and i wanna keep it."* and *"BOTH. so F will give this current, and Y gives Yaml in codeblock"*.
- Cause: 2.26 swapped the page's YAML for a card read from it, so the YAML itself can no longer be seen.
- F keeps the card as it is (2.41 makes its words links).
- Y shows the page's frontmatter exactly as it stands in `apps/showcase/src/content/<slug>.md`, from `---` to `---`, in a CodeBlock with its buttons (2.48). Both can be open at once, the card first. Y again or Escape closes it.
- **Acceptance:** Y on Dropdown shows a CodeBlock whose text equals the frontmatter of `content/dropdown.md`, `---` lines included; F on the same page still shows the card; Y in a text field types a y and opens nothing.

### 2.53 — Core first, design tools later (ruled 2026-12-17) — ✅ built 2026-12-17
- His words: *"I think we can skip the design tools, so we can just focus on the CORE"* and *"isnt that the golden rule, solid base. then futher out?"*
- Alignment, Bezier, Canvas, Color, Stroke, Functions, Analog, Time and Foundry leave the left list, Home and search. Their files and their addresses stay, so nothing is lost and one line in `catalog.js` brings them back.
- They are not built on, checked or counted in any acceptance line in W2. Their lines in 2.37 move with them to PARKED.
- **Acceptance:** the left list, Home and search name none of the nine groups; `/components/glyph-metrics` still opens.

### 2.54 — One Button, after shadcn's (talked 2026-12-17; with 2.57 folded in) — ✅ built 2026-12-17
- His words: *"they have ONE icon button, not 100"*, *"secondary isnt correct here since its hidden? and tone isnt button specifc"*, *"grow the button to take aim from shadcn"*. Pictures: `_local/trash/_media/291-button-talk/`.
- Cause: `tone` names looks by our history, seven of them in one row; and ActionButton and CopyButton are not Buttons at all. They draw their own box (`.kol-copy-btn`) with their own colors and a 200 ms fade, where every other button changes at once. That fade is the strobe he sees on hover (his 555).
- **One prop, `variant`:** `primary` (the ink fill, one per screen), `secondary` (the grey fill), `outline`, `ghost`, `destructive`, `link`. shadcn says `default` for the first; ours is `primary`, because a Button here with nothing set is the grey one in 309 places.
- **Old words keep working**, each with one warning in dev: tone primary is secondary, inverted is primary, danger is destructive, and the page-colored secondary and sunken draw as they do today. Accent stays in the code, unlisted on the page: it is the one blue action in fxr and is used 90 times.
- About 7 places in other repos write `variant="primary"` or `"secondary"` with the old meaning. They are named in the publish ticket.
- **One icon button:** `iconOnly`, at the size's own height; no icon sizes beside it. ActionButton, CopyButton and CloseButton are drawn by Button and keep their names for their callers. `confirmIcon` on Button is the tick after a press.
- **The press:** a held Button stands 1px lower. Only Button: not one that opens a menu, and not a cell in a joined group, where it would break the row.
- **The ghost for opening and closing** (his 553 and 565): 24 high, words 12, a chevron and the words, no fill and no line ever. Quiet ink, full ink on hover; open, the chevron turns and the words say Show less. View Code, CodeBlock's Show more and the info card's fold use it.
- **Behaviour**, after Base UI, React Aria and Radix: a real button, or a real link with `href`; `focusableWhenDisabled` keeps a disabled one in the tab order; `loading` shows the Spinner, keeps the width, sets `aria-busy` and stops presses; an icon alone without a name warns in dev.
- **The page**, one look per example in shadcn's order: Size, Primary, Outline, Secondary, Ghost, Destructive, Link, Icon, With icon, Rounded, Spinner, Group, As link. ActionButton, CopyButton, CloseButton and Tone leave it.
- **Acceptance:** 13 examples; `.kol-copy-btn` holds no color or fade of its own; on hover the fill changes within one frame on every button of the page, read from a recording; a held Button is 1px lower, a menu's button and a joined cell 0; the opening ghost computes no fill and no border at rest, hovered and open; a Button with nothing set computes what it does today; a loading Button keeps its width; each old word warns once.

### 2.55 — Dropdown, one text size from button to list (talked 2026-12-17) — ✅ built 2026-12-17
- His words: *"tiny text relative to dropdown?"*, *"the labels are way to big currently"*, *"why do they share a preview?"*, *"better to just demo with labels"*. Pictures: `_local/trash/_media/292-dropdown-avatar-talk/`.
- Cause, measured: at 32 the button's words are 14 and the list's are 11 on rows of 24. MultiSelect's headings take the button's 14 over rows of 11, so they look too big. The row's text is one fixed value in the theme and never reads the size.
- The size sets the button, the rows and the headings together: 14 on rows of 32 at `md`, and 11 on rows of 24 at 24 high as now. Menu, ContextMenu and Combobox read the same step.
- MultiSelect then matches the one in use (his 559): quiet headings, two columns, a dot on the chosen row.
- DropdownStepper takes `size` and hands it to its Dropdown and both arrows.
- The label example goes: it held an Input and a Dropdown. The first example is a Dropdown in a Field with its label, so the code shows the label's import.
- **Acceptance:** at every size the button, its rows and MultiSelect's headings compute one text size; rows are 32 high at `md`; DropdownStepper's three parts are one height at 24 and at 32; no Input on the page.

### 2.56 — Avatar is the account's face (talked 2026-12-17) — ✅ built 2026-12-17
- His words: *"none of those are in avatar - shouldnt they?"* (fxr's, folio's and media's account corner, its menu and the Account tab).
- Avatar's page gains two examples: With menu (the avatar and its chevron opening AccountMenu: the name, Account settings, Sign out) and Upload (the avatar beside an Upload button in a Field). The account-menu example moves here from Menu's page.
- The whole Account tab (Picture, Name, Email) is a block, the settings window's, in 3.2.
- **Acceptance:** the Avatar page opens the menu from the chevron and closes on Escape; Menu's page no longer has the account example; one Upload press opens a file picker.

### 2.57 — Folded into 2.54 (review 2026-12-17: one button, one phase)

### 2.58 — The fifth walk, part by part (2026-12-17) — ✅ built 2026-12-17
- His words: *"YOU DID NOT FUCKING DO what i asked"* and *"reference is key. and king."* Pictures: `_local/retired/413-notes-and-plan-drafts/293-fifth-walk/`.
- **Slider's value.** Cause: every value stands in a box 40 wide and is set to its right side. So it is far from the track, and off center under a vertical one, where the box was centered and the number was not. Range has no box, so its track grows and shrinks with the words (185 to 190 wide, measured).
  - The value's box is as wide as its longest value, with even figures, set left beside a track and centered under one. The first example is the full control: label, track and a field, Opacity.
- **The ring that comes by itself.** Cause: after a click, any key lights the browser's keyboard focus (Shift and letters do here). Radio already switches it off with `data-pointer-focus`; Slider does not read it.
  - Every ring in the theme reads that one mark, so it shows after Tab and nothing else (his ruling 2026-12-05). Built 2026-12-17: the slider thumbs, cards, radio and the stops' and palette's thumbs now read it; they drew their ring as a shadow, which the mark did not reach.
- **Textarea's corner.** Cause: the part drags both ways, but the theme hides its corner and sets the browser's own to up and down only. Those two lines go.
- **Kbd in a button.** Cause: a button with words and a key and no icon has no gap at all. It is 8. "+" stands as plain text between keys pressed together, as on shadcn's page.
- **Inline code.** Cause: 12 text takes the 20 line of its paragraph. It takes the ramp's Utility step in mono, U6, whose line is its own size.
- **Tag.** Cause: Tag has its own fill for on, 24 percent in kolbox dark, where the ladder's is 16. It reads the ladder in 2.42. The example lets several be on. Fully round, so it is not a Badge. A tag that does nothing has no hover.
- **Switch.** Cause: the phone's size sets its own blue. The line goes, so on is the ink at both sizes, as Checkbox is on his word (2.6, *never blue*).
- **Link:** 11 high today, under the 12 floor. It takes its paragraph's size, and every link in the showcase underlines on hover. Pressing Reset it swaps the line for "We sent you a link."
- **Field:** its examples follow shadcn's list whole: Form, Input, Textarea, Select, Slider, Fieldset, Checkbox, Radio, Switch, Choice card, Field group, then Error. Missing today: Slider, Radio, Switch on its own and Field group.
- **RadioGroup:** the first preview is three plain choices; then description, choice card, fieldset, disabled, invalid.
- **Progress:** takes Spinner's page, and reading progress: DocsToc, and In this article, which is the website's `StickyNavCard` from kol-content (built 2026-12-17; `ReadingChapterNav` was the wrong part and stays retired). DocsToc and Spinner leave the list; search finds both.
- **Places:** ToggleGroup and Input are Molecules.
- **FieldRow** is CollectionTable's row. Its example leaves Input's page.
- **Missing pages:** NavigationMenu and Questionnaire come out of PARKED into set 6, as he has asked for them twice. Every name on shadcn's list finds our part in search (Dialog, Sheet, Select, Hover card, Separator).
- **Acceptance:**
  - the number's ink, not its box, is 12 from the track, and within half a pixel of a vertical track's center; dragging a Range end moves no other box;
  - after a click on any control, Shift, Alt and a letter light no ring, and Tab does;
  - dragging Textarea's corner changes both its width and its height;
  - 8 between a button's words and its key; a "+" between Ctrl and B;
  - inline code computes 12 on 12; a line of text with code in it is as high as one without;
  - Tag's fills equal the ladder's, two are on at once, its corner is half its height;
  - both Switch sizes compute one on color;
  - Field has the twelve examples; each name on shadcn's list gives a hit in search, or stands in PARKED.

### 2.59 — Heights 24, 28, 32 and 40 (his question 2026-12-17: *"what do we use 22 for?"*) — ✅ built 2026-12-17; 22 only in hardware panels and IconFrame
- Answer: only hardware panels need 22. Everywhere else it is a step of 2 nobody can see.
- The names are then shadcn's: `xs` 24, `sm` 28, `md` 32, `lg` 40. Corners 4, 4, 8 and 8, from 2.43.
- Cause for care: `sm` is 24 today and stands in 641 places here. Those become `xs`, the eight at 28 become `sm`, and a control with no size stays 24. Nothing in an app changes height but what is 22 today.
- It is done before the publish, because 1.3's size change is not out yet. Other repos then get one swap and not two.
- The hardware panel keeps its 22 as its own value.
- **Acceptance:** the four names compute 24, 28, 32 and 40 on Button, Input, Dropdown, Combobox, Toggle and Stepper; 22 is computed only inside a hardware panel; the apps here compute the heights they did before, 22 aside.

### 2.60 — How a note is closed, from here on — ✅ walked 2026-12-17 by a reader who built nothing: 138 of 144 hold, T17 and T39 close with 2.62, T21 and T35 with 4.2, F29 and A1 are parked
- Cause of his repeating himself: 2.39 says every note is tried on the live page and written down before he sees a set. That was done for five pages on 2026-12-16 and not for sets 1 to 4. What was checked instead was this plan's own numbers.
- **The list first:** every note from all five walks, and from the talks after, is a row in `_local/retired/413-notes-and-plan-drafts/294-notes/notes.md` before anything is built: his words, his picture, the reference, the phase. A note with no phase is visible there at once.
- **Closing a row:** a crop of our live page stands beside his picture and the reference. One who did not build it looks and writes yes or no. A no goes back.
- What the eye sees is measured: the ink, not the box; the recording, not the rule.
- **Acceptance:** no row without a phase, no row without yes when he is told a set is ready; the report names any that are not.

### W2's order
Sets 1 to 4 are built. What follows runs in this order, and he looks after the second.
1. **The shared causes:** the list in 2.60, then 2.59, the ring, 2.55's text size, and Tag, Switch and Kbd in 2.58.
2. **The pages:** 2.54, the rest of 2.55 and 2.58, 2.56, and 2.37's lines for Core's pages. Pages: Button, Field, RadioGroup, Slider, Dropdown, Avatar, Progress, Link, Kbd, Textarea, Tag, Switch, then the rest of 2.37. **He walks here.**
3. **Set 5, rows and charts:** 2.35 and Chart in 2.38. Pages: Table, TabsRow, Tree, Files, NavRow, Item, Pagination, Chart.
4. **Set 6, the rest of Core:** NavigationMenu, Questionnaire, and any Core page no set has touched.
No publish inside it.

### 2.61 — What the 2026-12-17 run left loose — ✅ built 2026-12-17
- ControlsCard's Dropdown trigger is the card's grey in light: it takes the field tone, as Input does in the same card.
- Six example files still pass `tone="secondary"` (Card basic and size, Alert action, Field form, Item basic, Quick Look files). It paints the page's surface, so they become `variant="outline"`, as shadcn's Cancel is; `variant="secondary"` would turn them grey.
- Spinner imports nothing, so it is an atom: its file moves to `atoms/`, and Button's import follows.
- Descriptions inside a Checkbox, RadioGroup or Switch label cannot be selected; Field's own description, which is reading text, still can.
- Chart's axis labels are 12 at every width: measured first in metric at 320 wide, and if months collide or clip they thin out by width.
- FieldSeparator carries its own spacing, as shadcn's does; Field's Form example drops its margin classes (Group has none).
- **Acceptance:** in ControlsCard the field and the dropdown compute one fill, different from the card and the preview; 0 tone warnings in the console on every page; no file in `atoms/` that Button imports sits in `molecules/`; those three descriptions compute `user-select: none`; no axis label overlaps or clips in metric at 320; no class on FieldSeparator in Field's examples, and Form's first preview is still 480.

### 2.63 — The sixth walk (2026-12-17, his notes S1 to S20 in `_local/retired/413-notes-and-plan-drafts/294-notes/notes.md`, pictures in `_local/retired/413-notes-and-plan-drafts/301-sixth-walk/`; corrected by the Fable review the same day) — built 2026-12-17: every acceptance line measured in light and dark; open menus hold the page and stay on their button (recordings in `_local/trash/_media/302-previews/`); Tag's `active` warns, kol-mirror's swap is publish ticket 10; RailFlyout and MenuFloat do not lock the page yet
His words: *"previews need to have fixed heights, not fit to height, then everything breaks. I was saying it could have different fixed heights."* And: *"so far, fucking dope, good work."*
- **Fixed preview heights (S1, S4).** Cause: `usePreview` in ComponentPage.jsx measures the part and any open card, and grows. It goes. An example exports its height, 288 unless it says 384 or 480, and nothing that opens changes it. A menu that is taller than the room left floats over the code, as on shadcn's. Below 768 wide the height is a least height, so a part that wraps is not cut.
- **A menu left behind by its button (S2, S3).** Cause, read frame by frame in both recordings: the preview keeps its height, and the open menu trails its button while the page scrolls. The menu is `fixed` and is moved by script after each scroll, inside a page that scrolls in its own box. Menu, Dropdown, Combobox, ContextMenu and MenuBar hold the page still while open, as Base UI's and Radix's menus do. PopoverPanel, which may stay open while you scroll, is tied to its button with CSS anchor positioning.
- **Avatar's extra border (S5).** Cause: the account chip draws a 1px ring and, outside it, a 2px cut painted in `--kol-surface-secondary`, which shows on any other ground. The cut becomes a real cut in the chevron's disc (a mask), and no ring is drawn on a plain picture.
- **Names (S6).** Nora in every example, initials and addresses too; 8 files under `apps/showcase/src` say Anna.
- **Badge colors (S7).** In dark, his picture measures 4.6 to 9.5 to 1, so a 4.5 line would pass with nothing changed: the fault is dark text on a loud fill. Badge's colors take the look Tag's have today, a tinted fill with text in the color, 5.2 to 1 or more in both themes. Draft, Published, Syncing, Photo in light and Error, Failed in dark are under 4.5 today and go with it.
- **Tag (S8 to S10).** A label: no on state, no hover. With an address, or an `onClick` that takes you somewhere, it underlines on hover as a link does. A filter that stays on is a Toggle.
  - `active` has call sites, so it is not cut blind: PageControls, MediaLibraryPages and `apps/tools` move to Toggle `xs` here; kol-mirror has five (RoutingMatrix, ChannelMaster) and gets a ticket. The prop keeps drawing for one release and warns in dev.
  - On Badge's page the examples read "Tags", "Removable" and "Counts". Tag's colors are Badge's Colors.
- **Button (S11 to S14).** The first preview is his picture 598: an outline Button and an outline icon button. Primary comes second, Size last but one. Destructive is a tinted red fill with red text. Rounded shows a text button beside the icon one. One example, "With a tick", brings back Download, Star, Copy and Close (files in `_local/retired/249`).
- **Alert (S15).** Every Alert example has its close.
- **Press (S16).** Cause: the grid holds ordinary Buttons, and every filled Button both moves 1px and goes a step darker. Where a Button moves, its fill stays as hovered. Where it does not move (icon groups, tabs, menu triggers, floats, and everyone with reduced motion), the darker fill is the only sign and stays. This replaces 2.30's line on pressing for Buttons.
- **View Code (S17).** His words: *"too high"* and *"higher gradient on the fade and higher opacity default"*. The label moves down, clear of the first lines; the code fades out fully before it; the label is at full ink.
- **Menu rows (S18), ruled 2026-12-17 ("sure").** Is it standard? It is macOS's way. shadcn's menus today put the check at the right end, and no row is indented. Ours do the same in Menu, ContextMenu and MenuBar; a row with both a check and a shortcut shows the check last.
- **ControlsCard in dark (S19), the menu edge ruled 2026-12-17 ("sure").** The card, its fields and an open menu measure 36, 33 and 40 of 255. Fields and the dropdown take the page's ground, 22, as his *"should be darker?"* says. The menu keeps its fill and takes shadcn's hairline edge, ink at 10 percent, in dark only. That edge is for every menu, because ContextMenu over a grey area has the same fault.
- **CodeBlock (S20).** It scrolls sideways with no scrollbar drawn, on the component, so every app gets it.
- **Left unchecked today:** CodeBlock's language picker, read as the code text after each of the ten. Slider was not: 2.62 changed no file in the package, so PlaybackBar and the hardware sliders have nothing to compare.
- **Decided by builders, for his walk:** Rich text's article scrolls inside a 480 box; Field's Form puts two fields to a row; Files' folders are one grey in every view; ControlsCard's preview is the darker surface; Input and Stepper carry only PasswordInput's and QuantityInput's basic example; under `comfortable`, Tag's small size is 12 too.
- **Acceptance:**
  - Every preview is 288, 384 or 480 at 1280 wide, and the same before, while and after anything in it opens; at 390 wide nothing in a preview is cut.
  - With a Menu, Dropdown, Combobox, ContextMenu or MenuBar open, a wheel turn moves the page 0; a PopoverPanel's gap to its button stays within 1px in every frame of a scroll. Both read on a recording, beside his two.
  - The chip shows one edge at most on page, card and menu grounds; 0 "Anna" in `apps/showcase/src`.
  - Every Badge and Tag is 4.5 to 1 or more in both themes, and Badge's colors draw no solid fill.
  - Tag's fill is the same at rest, hovered and pressed; no file here passes it `active`.
  - Button's first preview matches 598; destructive's text is 4.5 to 1 or more on its tint; every Alert example closes.
  - A pressed Button that moves has its hovered fill; one that does not move has the down fill.
  - View Code's label overlaps no readable line of code, and is full ink.
  - In a menu, icons and headings start at one x; the check is at the right end.
  - In dark, field and card differ by 10 of 255 or more, and an open menu has its edge.
  - CodeBlock's scrollbar is 0 high and it still scrolls; its ten languages show ten different codes.

### 2.64 — Charts, the rest of kol-dashboards (asked 2026-12-17: *"and dashboard charts?"*; corrected by the Fable review) — built 2026-12-17: Sparkline 288, World map 384, Journeys 480, Proportion 288; 12 charts on the page, light and dark, smallest text 12, 0 errors; metric's card is the same with ProportionBar; SegmentBar retired to `_local/retired/277-segment-bar/` and kept as a deprecated alias (the old showcase imports it); JourneyExplorer's columns go down to 176 so three fit in the preview
- `src/charts/` has 16 files: two are helpers (Legend, ChartWithLegend) and 14 are charts. The Chart page shows 8 of the 14; Histogram is one of them, in the first card.
- Of the six not shown, each is asked what it solves (2.28):
  - Sparkline, WorldMap and JourneyExplorer are drawn in metric, the record app or the website, and each becomes an example.
  - SegmentBar and ProportionBar do one job, a whole split into shares. ProportionBar is the fuller one (it names its shares to a screen reader) and becomes the example; metric's one SegmentBar call moves to it and SegmentBar retires.
  - Candlestick has no call site in any repo. It stays in the code with no example.
- The cards in `src/cards/` are not charts: they go to the second Blocks set, dashboards, PARKED until the first set is in use.
- **Acceptance:** the Chart page has an example for each of 12 charts (the 14 less Candlestick and SegmentBar), each at one of the three heights, light and dark, no text under 12, no console error; metric's card looks the same with ProportionBar.

### 2.65 — The seventh walk (2026-12-17, his pictures 610 to 623 in `_local/trash/_media/307-seventh-walk/`) — ✅ built 2026-12-17: View Code 16 under the label, line 3 at 0.34 ink; corners 0.8 curve; 54 menu buttons 0 fill change; open lists 14 and 17 from what is behind in dark; Dropdown text 1 off; Tooltip key shows; Schedule four views at 480. Notes and pictures in `_local/trash/_media/312-goal-run/265/`
His words: *"if you cant then make it back like it was because im not saying this for a fourth time."*
- **View Code, the fourth time (S17 again).** The label sits 8 too low (20 from its middle to the foot, shadcn's 28) and the third code line is cut off hard. The label is 24 high with 16 under it, as 611's row. The code fades as in 612: ink falls steadily from the first line to nothing above the label, with no hard edge. The closed code block grows from 112 to 128 so that three lines and the label fit. If it cannot be matched, it goes back to the version before 2.63 (label centred, `linear-gradient(black 50%, transparent)`).
- **The Corners example's icons (613, "wrong icon its not a corner").** It is on the Collapsible page, not Dropdown's check, which stays as built. The four `corner-*` icons have legs three times as long as their curve, so they read as a bracket. All four are redrawn as one clearly round quarter, as in `corner-independent`; the rail's corner fields and kol-fxr get it with the icons package.
- **A pressed menu button flashes (615, 616, 619, "all of them on menu page").** Cause: one rule from 2.63's follow-up (`kol-components-molecules.css`, the `:active` line under the menu buttons' fill) gives them the down fill, against 2.51. The line goes. Tabs keep their down step.
- **An open list has the colour of what is behind it (614, 617; 608 before them: "menu same color, should be darker?").** Cause: every menu is `--kol-menu-bg`, which is also a card's fill and the MenuBar's. A Dropdown's list takes its own field's fill, solid, so on a card it is darker, as its field is. MenuBar's menu goes one step above the bar. Dropdown's list text starts where its field's text starts (today it is 7 further in), and its radius is its field's.
- **Outdated floats (MenuFloat on the Menu page, MenuBar's "Capsule", 618).** Both examples leave their pages. MenuFloat stays in the code: AppFloatNav, RailTrigger and FloatActionMenu in kol-shell draw with it. `variant="capsule"` has no caller in any repo: it is deprecated and draws the bar.
- **Tooltip's Shortcut (620).** It shows two icon buttons and no key. The example opens with its tooltip showing.
- **Schedule (623).** Day, Week, Month and Timeline come back as four examples, each 480 and with one view, so no bar over it (`views={['day']}`). The switch is one example of its own, last. The now line does not run through an event's text.
- **Acceptance:**
  - View Code: 16 under the label; the third line's ink is under half the first's; no line is cut; beside 611 and 612 on one sheet.
  - The four corner icons at 16: the curve is at least half of each side.
  - A menu button's fill is the same at rest, held and open, on every example of Menu, MenuBar, MenuNavigation, Dropdown and ButtonSplit, light and dark.
  - An open list differs from the card or bar behind it by 8 of 255 or more in dark; in light, its shadow or line shows its edge.
  - Dropdown's list text starts within 1 of its field's text.
  - MenuFloat and Capsule are on no page; AppFloatNav still draws.
  - Tooltip's Shortcut shows its key without a hover.
  - Schedule has Day, Week, Month and Timeline at 480, nothing cut at the foot that cannot be scrolled to.

## W3 — The rest of the site, then the switch

### 3.1 — Docs, Theme, Type and the skill — ✅ built 2026-12-17; the skill's install line works once the repo is public
- Docs: Installation, Dark mode, Skills, Figma. Theme and Type are tabs of their own. Theme lists the colour names a consumer sets (about 20), one line each, and a "set your own" CSS block. Type lists the type roles and how to set the fonts.
- The KOL skill is written: what the parts are, how to install them, the tokens, kolbox. The Skills page says how to install it and gives a few example prompts.
- **Acceptance:** the four Docs pages, Theme and Type; the skill installs in a clean repo and a page built with it uses only exported parts.

### 3.2 — Blocks — ✅ built 2026-12-17
- Standard layouts only: a sidebar that collapses to icons, a sidebar with sections, a login, a settings window, a media grid. Each a live preview at desktop, tablet and phone, one sentence, its code, the install line.
- They show what KOL has (WindowSignIn and HubSettingsRail in kol-shell, the Rail family, the media parts), never a second version.
- **Acceptance:** five blocks, each rendering at the three sizes; 0 new components made for them.

### 3.3 — The switch — ✅ built 2026-12-17
- The public deploy moves to the new showcase. The layouts, tools and metric apps are not on it; they run locally.
- `pnpm dev` points at the new one.
- **Acceptance:** the public site serves the four sections and nothing else; the old showcase still runs with `pnpm showcase:all`.

## W4 — Kolbox is the default

### 4.1 — Swap the default in code — ✅ built 2026-12-17; the tickets go with the publish
- Until this phase the new showcase sets kolbox itself; the code default is not touched earlier.
- With no `data-theme-variant`, KOL draws kolbox; today's default becomes `classic`, kept in code, never built further.
- About 130 kolbox rules in kol-theme change sides, and `folio` keeps the values it inherits from today's default. `useStyle` and a saved "default" read as classic.
- A ticket to each consumer that sets no variant, before publish; /upig, minor bump.
- **Acceptance:** no attribute gives kolbox's computed tokens exactly; `classic` gives today's default exactly; `folio` is unchanged.

### 4.2 — The surface sets the text size, not the theme (T21, T35) — ✅ built 2026-12-17; the chess ticket goes with the publish
- Cause: `--kol-ui-text` is 11 in `kol-design-tokens.css` for every theme. That is a dense tool's size, and the showcase and chess are sites.
- Size becomes its own setting on the page root: `data-density="comfortable"` raises `--kol-ui-text` to 12. The line height is 16 already and stays.
- **With nothing set, KOL stays at 11 as today.** The showcase and chess set `comfortable`. The first draft had it the other way round (ruled 2026-12-17, after the review).
- The rule stands before the touch block, which has the same weight, so touch stays 16.
- **The token alone is not enough.** Tried live 2026-12-17 on all 63 pages: 57 have text under 12 today (mostly the props table), 18 still do with the token at 12, because their size is written as a number.
- Those take the 12 step under `comfortable` too: Quick Look's meta, the calendar ruler, Toast, Divider's words, MenuBar, PanelShell's body, the Rail header's meta, Breadcrumb in Files, the tree's counts, Slider's marks, Rich text's eyebrow and caption, and the 10s in Progress and Item.
- Small on purpose, and left: Kbd `sm`, Badge's small sizes, Avatar's initials. Schedule is parked with the design tools.
- Control heights are not part of this: a control with no size stays `xs`, and a site passes `md`, as the showcase does.
- One ticket, to kol-chess, with the publish; minor bump of kol-theme.
- **Acceptance:** with `comfortable`, no text under 12 on any showcase page but the three named and Schedule; with no attribute, every computed token is today's; on touch, `--kol-ui-text` is 16 either way; fxr's, Folio's and the tool apps' text measures the same before and after.

## W5 — Folio's demo on its own documents

### 5.1 — A made-up corpus for the Folio demo (lobby ticket `FolioDemoOwnCorpus`, from kol-website, taken into the plan 2026-12-17) — built 2026-12-17: one made-up person and studio, 103 documents, 29 pictures drawn by script; 0 files match the app's data here or anywhere outside `_local/`; 169 places open with 0 page errors once IconToggle and ViewToggle came back deprecated (published kol-styleguide still imports them); 12 docs pictures retaken; the old folder is in `_local/retired/275-folio-old-corpus/`. Clearing the repo's history stays his step before the repo goes public.
- Cause: `apps/folio/src/fixture/data/` (518 files) was carried over from a consumer app. Read 2026-12-17 by hash: 462 files under the fixture are identical to the app's, and none anywhere else in the repo outside `_local/`.
- **It comes before the repo is made public** (3.1's skill needs that), and retiring the folder is not enough for that: the old files stay in the repo's history. Clearing the history is his own step, and he decides it before he opens the repo.
- It touches no file 2.63 or 2.64 does, and the ticket says first in the queue, so it runs beside them.
- All of it is replaced by documents written for the demo, about 60, with one made-up person and studio throughout: resume, letters, portfolio, timeline, business texts.
- Every shelf, book rule, language pair, duplicate and file format the demo shows today keeps an example, so no screen loses one.
- `brand.js`, `client.js`, `overrides.json`, `duplicates.json` and `data/records/*.json` point at the same made-up names, and at pictures that are the demo's own.
- The old folder retires to `_local/retired/`. The old files are not described in changelogs or docs. Questions go to him directly.
- The ticket moves to `lobby/done/` with its receipt when this phase closes.
- **Acceptance:** 0 files under `apps/folio/src/fixture` byte-identical to a file in kol-website's `apps/record/data`; every place in the demo opens with 0 page errors; the docs' Folio pictures are retaken from it; the same check passes on the rest of the repo outside `_local/`; every Folio picture in `docs/` is looked at by eye, as a picture of a page cannot be matched by hash.

### 5.2 — The old Folio files out of the repo's history (asked 2026-12-17: *"its public, its been public, lets get those files out"*) — done 2026-12-17: he ran it and pushed; 487 of 523 old files are out of every commit; the other 36 are the brand book's copy in `.kol/llm-context/lobby-history/_assets/2026-12-09-folio-brand-book/`, public brand material
- Cause: on 2026-12-09 the Folio tickets (FolioResumeFeature, FolioBrandBookMode, FolioDashboardSlot) copied record's documents into `apps/folio/src/fixture/data/`, against the Folio plan's rule (plan-2026-11-05-folio 1.1), and the repo is public.
- The new fixture and the retaken docs pictures are copied to `_local/retired/415-drawings-and-fixtures/308-history-purge/` to put back after the rewrite.
- His steps, in order: commit the tree; `brew install git-filter-repo`; `git filter-repo --force --invert-paths --path apps/folio/src/fixture/ --path docs/documentation/09-apps/_assets/folio/ --path-glob 'docs/documentation/_assets/chassis/folio-*.png'`; copy the three folders back from 308; commit; add the remote again; force-push main and the tags; clone fresh on the iMac; ask GitHub Support to purge cached views.
- **Acceptance:** a fresh clone holds 0 files matching kol-website's `apps/record/data`, in any commit; the iMac's clone is the fresh one.

## W6 — The inbox (taken into the plan 2026-12-17, on his word)
A part made for one app still lands in the KOL, never in the app. Reviewed 2026-12-17: kol-fxr's tickets carry no "Done when", so their lines are written here. Built in this order: 6.7, 6.2, 6.5, 6.6, 6.1, 6.3, 6.4.

### 6.1 — kol-fxr's phone set — ✅ built 2026-12-17: `data-density="phone"` sizes match fxr with 0 `!important`; rail rests 163, 380, 792 with the stage 348×480 at all three; slider 1.0, 0.5, 0.11 of speed at 0, 40, 120 off the track; hold opens at 450; MobileScreen top 8. Left: the small window docking at the foot (WindowPane), and Kinetic's panels on DropdownStepper, which is fxr's
- Cause: KOL has no phone editing screen, so kol-fxr built one (`../kol-fxr/src/editor/phone/`). That running code is the reference, for look and behaviour.
- Three are changes to what KOL has. PhoneControlSizes is a third value of the density attribute, `phone`, beside `comfortable`. SliderTouchDrag goes into Slider, on touch only. MobileScreenSafeArea is one value in MobileScreen: `max(8px, env(safe-area-inset-top))` for the fixed 47.
- Four are new, in kol-shell: PhoneRail, PhoneTopBar, PhoneCatalog and PhoneHoldButton. The round 44 icon button is one control shared by the top bar and the rail's head. PhoneHoldButton also opens its list with the down arrow.
- They share one page, with the design tools (not listed until those are): one phone screen with all four. No new page in Core.
- Order: the density, the slider, the top bar, the rail, the catalog, the hold button.
- **Acceptance, at 390×844 beside fxr's own screen:**
  - Under `phone`, every control measures the ticket's table, with no `!important`.
  - The rail rests at 163, 45% and the top bar's foot; the stage's box is the same at all three.
  - The slider moves at full speed on the track, half at 40 off it and a tenth at 120; an up or down move scrolls the page.
  - A tap on the hold button runs the first action, a 450 ms hold opens the list, sliding off runs nothing.
  - MobileScreen's top padding is 8 with no inset.
  - One recording of the rail and a slider drag.

### 6.2 — kol-fxr's two cuts — done 2026-12-17: Load and Save 38.5 each in the row of 80, the words 28.6 and 28.3 whole; at 1024×768 with both rails open (canvas 435) stepper, Preview and dock cross 0 times, light and dark
- ModulePatchButtonsCut (Save is cut in the 6 HP Patch module) and TypeZoomStepperUnderDock (the dock covers Type's zoom stepper at 1024 wide).
- The module stays 6 HP wide, since 41 patches are laid out on it. The stepper rises above the dock by a container query on the canvas, and Preview at the left follows the same rule.
- **Acceptance:** Load and Save are whole inside the module's 80; at 1024×768 with both rails open, stepper, Preview and dock do not cross.

### 6.3 — Folio's Resume (FolioResumeApplications) — ✅ part 4 built 2026-12-17 (`/resume/applications` under Resume in the demo); part 3 ticketed to kol-branding as A4PagesCutsLines; parts 1 to 3 open there
- Only part 4 is this repo's to build now: one of Folio's own places can carry `children`, so a host page sits under it.
- Part 3 (A4Pages cuts lines) is in kol-styleguide, which lives in kol-branding. It goes there as a ticket with record's `Pages.jsx` as the reference. Parts 1 and 2 wait on kol-branding's `ResumeApplicationsAndPdf`, still in its inbox.
- The ticket stays open here until those are back.
- **Acceptance:** the demo opens a host page at `/resume/applications`, under Resume in the rail; the part 3 ticket is in kol-branding's inbox.

### 6.4 — DashboardWall — ✅ built 2026-12-17: no scroll at 2560 by 1440 and 1440 by 900, smallest text 19.3 on the big one, axe 0 and contrast 13.7 and 5.25 to 1 at the least in light and dark, nothing cut at 200 %, 36 of 36 keyboard checks, wall mode over 30 faked minutes holds the wake lock and shifts 10 times
- Folio's dashboard as one screen for a big monitor, design approved with pictures. Its parts are dashboards cards, so it is built in kol-dashboards.
- Last in this W: it is the largest. Reference: `lobby/_assets/DashboardWall.html`. The parts come from kol-dashboards; only what it lacks is new.
- **Acceptance:** the ticket's five "Done when" lines, light and dark.

### 6.5 — The browser frame on a phone (BrowserMenuOnPhone, from kol-website) — ✅ built 2026-12-17: 37 of 37 addresses open with their title in view at 390×844; 42 taps close the Rail at scroll 0; 22 of 22 boxes unchanged at 768 and 1280
- Cause: under 768 wide `CatalogPage`'s browser frame stacks the whole menu above the page, so a tap changes a page below the fold. On a phone the page comes first; the top bar keeps a button that opens the menu as a Rail, and a tap in it closes the Rail and shows the page at its top. The home screen keeps its menu in view. In `packages/shell/src/CatalogPage.jsx`.
- **Acceptance:** at 390×844 every Folio address opens with its own title in view; a tap in the menu shows the new page with no scroll and focus on the page; the Rail closes on Escape and a tap outside; at 768 and wider nothing changes.

### 6.6 — Number fields take a sum and a drag (RailFieldMathAndScrub, from kol-fxr) — done 2026-12-17: 200, 15, 40, 24; no sum keeps the value; 50px drag 50, Shift 500, held in min and max; Escape restores; `readSum`, no `eval`, `sum.check.mjs` passes
- Cause: `RailField` reads its text with `parseFloat`, so `100*2` arrives as 100, and its lead letter is a static label. It reads a sum (`+ - * /`, brackets, a leading minus, a unit ignored), and dragging the lead changes the number (1 a pixel, 10 with Shift, held in min and max, Escape undoes), with `onScrubStart` and `onScrubEnd` for one undo step.
- **Acceptance:** `100*2`, `10+5`, `80/2`, `(4+4)*3` commit 200, 15, 40, 24; text that is no sum returns the old value; a 50px drag moves 50, with Shift 500 inside the bounds; Escape restores the start value; the sum is read by a small parser, never `eval`.

### 6.7 — A press on empty canvas closes a popover (PopoverClosesOnEmptyCanvas, from kol-fxr) — done 2026-12-17: one press closes it, the layer still selected; a gradient handle drag and an eyedropper pick leave it open
- Cause: `PopoverLayer`'s `down` handler spends a press inside `[data-canvas]` that is not on a layer and returns before `onClose`. A popover closes on that press too, and the press is still spent, so the selection stays. The eyedropper and the gradient handles also press the canvas with the colour panel open: those do not close it.
- **Acceptance:** with the colour panel open over a canvas, one press on empty canvas closes it and the layer is still selected; a pick with the eyedropper and a drag of a gradient handle leave it open.

## PARKED
- Design tools (2.53), a plan of their own after the Figma plan: the nine groups from Alignment to Foundry, with their lines in 2.31 (compact parts), 2.32 (TypeTester, VariableLoader, VariablePlayer) and 2.37 (Bezier, FunctionPlot, Stroke, TransformationsPanel, ColorPicker, PaletteGenerator, GlyphMetrics). They come after Core is done and he has walked them.
- Alignment, when the design tools come back (talked 2026-12-17). His words: *"all of this is alignment. wouldnt you say?"*
  - The page is Figma's Position panel, not the grid beside a blue square: the six aligns as two ButtonGroups, X and Y as a FieldPair, rotation beside a flip and mirror group. Alt turns the aligns to align within each frame; outside auto layout, Left and Top dropdowns and the pin box show.
  - Layout sits beside it from the same parts: W and H as a FieldPair with the aspect lock, horizontal and vertical spacing as a second FieldPair, Clip content as a Checkbox.
  - TransformationsPanel joins the group: origin, scale, rotate and nudge steppers, flips, the six aligns. Its stroke rows (weight, alignment, caps, joins) go to Stroke.
  - The canvas readouts join too: the origin picker with X, Y, W and H, and the glyph's sidebearings and advance.
  - Every button group is one rounded box with square joins, cells wider than tall, filling its field column. Align icons are the solid ones, never outlines.
  - fxr's Tune panel (harmony, curves, corners, guides, grid) is not alignment; it is its own group, Construction, skipped for now.
  - Pictures: `_local/trash/_media/290-alignment-talk/`.
  - **Acceptance:** the Alignment page opens on the Position panel with no blue square; every group's width equals its field column; no outline align icon on the page; Alt swaps the aligns.
- Message, Message scroller and Group chat (2026-12-17). His words: answering these common parts *"makes everyting tighter, and brings together components"*, as our windows, walkthroughs and fxr's comments. Not in this plan.
- Design-tool blocks (editor, type lab) and dashboard blocks: a second and third Blocks set, after the first is in use.
