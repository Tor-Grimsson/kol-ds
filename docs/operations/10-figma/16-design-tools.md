---
title: Design tools list
type: reference
status: active
created: 2026-12-30
updated: 2026-12-31
description: Which undrawn parts get a master, and why
aliases:
  - no-drawing list
  - design tools in figma
covers:
  - the 166 parts that turn from no-drawing to a master in the library
  - the parts that stay without a drawing, with the reason of each
sources:
  - figma/sync-verdicts.json
  - .kol/llm-context/plan-2026-12-30-leftovers-charts-and-figma.md
tags:
  - domain/figma
  - domain/components
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[17-fxr-audit|fxr UI audit]]"
  - "[[15-sync-table|Sync table]]"
---

# Design tools list

Read 2026-12-30 over the 306 rows of `figma/sync-verdicts.json` that said `no-drawing`. 166 were to get a master and 140 to stay (corrected 2026-12-31, below). A row's verdict turns to `keep` on the day its master stands in the library, never before: until then it reads `no-drawing`, so the sync check stays true.

State 2026-12-30 23:20: 26 of the 166 are drawn. 140 are left: module bodies and the rack (72), one app's rail contents with PatchTable (39), editor windows, modals and popovers (29).

State 2026-12-31: the 140 were sorted by name, not by what they draw. Read from each part's code: 63 are existing parts with one app's content and 72 are the rack's modules, shown together on the showcase's Modular page. Those 135 stand under Undrawn. Five hold some drawing of their own (`WindowGenerator`, `WindowStroke`, `MotionWindow`, `KineticPanel`, and `LoaderGrowth`, the new name of `GrowthLineStage`). Ruled the same day from their pictures: none gets a part, a page or a master, and they stand under Undrawn too.

The rule is plan 5.1: a design tool is drawn. A part that draws nothing stays: contexts, providers, logic, motion only.

## Drawn

| Part | Why | Library page | Master |
|---|---|---|---|
| `A4Canvas` | Named in the plan | Layouts | `792:8298` |
| `A4Page` | Named in the plan | Layouts | `792:8262` |
| `ConstructionAnchor` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8359` |
| `ConstructionForm` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8327` |
| `ConstructionUnitBlock` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8393` |
| `CropOverlay` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8430` |
| `DocsSite` | Named in the plan | Layouts | `792:9779` |
| `FloatingGrip` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8466` |
| `GlyphArt` | A handle, guide or mark on a canvas: a design tool | Foundry | `792:8495` |
| `IconPlate` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8589` |
| `KeylineGuide` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8537` |
| `MobileBrowse` | Named in the plan | Phone | `789:3648` |
| `MobileFileList` | Named in the plan | Phone | `789:2828` |
| `MobileFiles` | Named in the plan | Phone | `789:3220` |
| `MobileHome` | Named in the plan | Phone | `789:3092` |
| `MobilePlaces` | Named in the plan | Phone | `789:3279` |
| `MobileStart` | Named in the plan | Phone | `789:4170` |
| `MobileTools` | Named in the plan | Phone | `789:3353` |
| `MobileWork` | Named in the plan | Phone | `789:3964` |
| `OverlayCropChip` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8617` |
| `OverlayKineticElement` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8650` |
| `OverlayLetterTool` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8698` |
| `OverlayLineSwell` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8728` |
| `OverlayShapeHandles` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8766` |
| `OverlaySoftforms` | A handle, guide or mark on a canvas: a design tool | Canvas | `792:8807` |
| `WheelTriangle` | A handle, guide or mark on a canvas: a design tool | Color | `792:8844` |

## Outputs

Read 2026-12-31 from the code of every part that is a box something else paints or renders into, and from kol-monitor, kol-fxr and kol-hq. His question: how many outputs can we need. By the code there are 8 kinds of box and 4 one-offs. Nothing is merged here: this table is what he rules on.

| Kind | Members, with the file | The group's part | What differs |
|---|---|---|---|
| 1. Preview square in a tool window | `PreviewPad` with `Aside` in `component/organisms/WindowGenerator.jsx`; `LoopPreview` in `MotionWindow.jsx`; the previews written inline in `WindowExport.jsx`, `WindowExportFrame.jsx` and `WindowColorModes.jsx`; a sixth in kol-fxr's `editor/shell/export/WindowClip.jsx` | `PreviewPad` with `Aside`, which is not exported | The same square, radius and ground five times. The export ones put a checker ground and "First frame" or "1 of N" round an image; the motion one puts a canvas in it |
| 2. Floating output | `OutputFrame` in `shell/OutputFrame.jsx` | `OutputFrame` | Alone: nothing else floats, resizes and goes to its source. kol-monitor's `pages/PatchPage.jsx` and kol-fxr's `editor/play/WindowPreview.jsx` are near it by hand |
| 3. A module's screen | ten canvases in nine files of `hardware/modules/`: `ModuleMonitor` (two bodies), `ModuleOutput`, `ModuleRecorder`, `ModuleConsole`, `ModuleSlitEcho`, `ModuleLife`, `ModuleRaster`, `ModuleOscilloscope`; and `ModuleBody`'s `screen` in `hardware/frames/ModuleBody.jsx` | not sure: `ModuleBody` is the only general one and has 0 users | The same canvas line with a hairline and radius 2, copied. `ModuleBody` puts the jacks at the sides and fixes the screen's size |
| 4. A tile you press | `MediaTile` in `component/molecules/MediaTile.jsx`; `ImageThumbs` in `WindowAssets.jsx`; `Tile` in `WindowNewSlide.jsx` | `MediaTile` | `ImageThumbs` already is `MediaTile`. The slide tile differs by a hairline and a gap |
| 5. A plain picture box | `ContentMedia` in `component/molecules/ContentMedia.jsx`; the covers written inline in `shell/HomeSections.jsx`, `FolderCard.jsx` and `ContentCard.jsx`; `MobileThumbnail`; `Image`; `Figure` | `ContentMedia` | The inline covers are 16:9 boxes it could draw, but for a centred icon and a radius of 8. `MobileThumbnail` has a fixed size and a kind badge; `Figure` adds a label and a caption |
| 6. A real page drawn full size, then shrunk | `NoteThumb` in `notes/NoteThumb.jsx`; `SheetPicture` in `folio/ResumeKit.jsx`; five more by hand in kol-fxr, kol-monitor and kol-hq | none: each has its content fixed inside | The same method (measure, then scale). `CanvasFrame` uses it too, fixed at 1080 wide |
| 7. Draws any file | `KindPreview` in `component/molecules/KindPreview.jsx`; `MediaViewer` inline; `ViewerWindowStage`; `AudioTile`; `PdfPage` | `KindPreview` | Layers of one thing, not copies |
| 8. The main stage | `CanvasEditor` with `CanvasFrame` in `component/organisms/Canvas.jsx` | itself | Alone: kol-fxr's real output |

One-offs, each alone: `LoaderGrowth` (an animation, not an output box), `SignalScope` (a chart of a signal), `TerminalWindow` (a running program), the frame in `WindowNavigator.jsx` (a map you drag).

Read and dropped, not such a box: `WindowOutput` (a menu of export choices), `KitPreview` (whole pages), `LinkPreview` (a hover card whose picture is already `ContentMedia`), `MarkdownPreview` (a text renderer), `PhoneScreen` and `MobileScreen` (page layouts).

The clearest repeat is kind 1: one preview column written by hand five times here and once in kol-fxr. Kind 3 is the next: one screen copied in nine module files. kol-monitor's small output pictures on its file cards are saved images, not live outputs.

## Windows

All 26 window and dialog parts of kol-component, read and photographed 2026-12-31 (plan-2026-12-31-one-window-one-output 3.1). Nothing is merged on this table: he sees the sheets first. The sheets are `_local/screenshots/1151` to `1156`.

| Kind | Parts | How many |
|---|---|---|
| The big window: a list, content, a right column | WindowFrame and the five on it, WindowNew, WindowLayerEffects | 8 |
| A small dialog with content | WindowSaveAs, WindowBatchExport, WindowVersions, StepPicker, FontWindow, ModalRollScopes, WindowBaking, ModalColorModes | 8 |
| A popover with content | WindowColor, WindowSwatches, WindowStroke, WindowAssets, WindowNavigator, WindowOutput, WindowHistory, WindowFile, WindowLineSwell | 9 |
| Its own thing | WindowNewSlide | 1 |

Two pairs do one job twice: WindowColorModes and ModalColorModes both make a palette; WindowExport and WindowExportFrame both export a shape.

| Part | What it is for | Stands on | Lines | What it draws itself | Verdict |
|---|---|---|---|---|---|
| WindowFrame | The empty window: title, list, content, output column, foot | ModalDialog | 156 | The three column layout and the output column | its own thing: it IS the window the others fill |
| WindowGenerator | Generate a pattern | WindowFrame | 282 | Own rows: ramp table, lights table, commit on blur field. No own layout | the window with content |
| MotionWindow | Generate a motion loop | WindowFrame | 104 | A switch from a param to a KOL control, and the loop drawing. No own layout | the window with content |
| WindowColorModes | Make a color palette | WindowFrame | 158 | Own color rows (field, role, lock, delete). No own layout | the window with content |
| WindowExport | Export from the editor | WindowFrame | 281 | Nothing in layout; it holds the export logic | the window with content |
| WindowExportFrame | Export one shape | WindowFrame | 68 | Nothing in layout; it holds the export logic | the window with content. Does the same job as WindowExport, which also has a mark mode with Ratio, Fit, Foreground, Surface and Transparent |
| WindowNew | Start a new file at a size | ModalDialog, settings variant | 113 | Own size tiles and tile grid. The list and right column come from the settings dialog | the window with content. The settings dialog is a second copy of the same list, content, column layout |
| WindowLayerEffects | Add effects to a layer | ModalDialog | 123 | Own two column layout (280, line, rest) and own list with checkbox, add, remove, reorder | the window with content, once the list can hold a checkbox and buttons per row |
| WindowSaveAs | Save a file as | ModalDialog | 84 | Own checkbox row with a hint under it | a small dialog with content |
| WindowBatchExport | Export many sizes at once | ModalDialog | 70 | Own checkbox row with a size at the end, in a grid | a small dialog with content |
| WindowVersions | Go back to an older version | ModalDialog | 37 | Own row: picture, name, age, Restore | a small dialog with content |
| StepPicker | Add a step to a morph | ModalDialog | 78 | Nothing: KOL search field and NavRow under headings; it holds the search and key logic | a small dialog with content |
| FontWindow | Set up the font you are drawing | ModalDialog, fixed height 656 | 59 | Nothing: KOL tabs, sections and rows; the host hands in most rows | a small dialog with content. Its four tabs could also be the big window's list |
| ModalRollScopes | Choose what Randomize all changes | ModalDialog | 36 | Own button row in place of the dialog footer | a small dialog with content |
| WindowBaking | Progress while a loop is made | ModalDialog | 13 | Own progress bar | a small dialog with content (only a bar, no close button) |
| ModalColorModes | Make a color palette, the small version | FullscreenOverlay and ModalShell | 18 | Own title bar with its own close button; the content is PaletteGenerator | a small dialog with content. Same job as WindowColorModes, drawn a second way |
| WindowNewSlide | Pick a template for a new slide | ModalShell, no header | 61 | Own tiles, own groups, own placing at the left edge at full height, own Escape and outside press | its own thing: a full height panel at the left edge. Its content (search, groups, two across tiles) is the same as WindowLineSwell |
| WindowColor | Pick a color | PopoverPanel, window variant | 114 | Own opacity field and slider rows; the color controls are KOL parts | a popover with content |
| WindowSwatches | Pick a saved color | PopoverPanel, window variant | 85 | Own strip of recent colors; the grid is KOL's | a popover with content |
| WindowStroke | Set the line | PopoverPanel, window variant | 45 | Small line pictures in the Style tabs, else nothing | a popover with content |
| WindowAssets | Place a logo or an image | PopoverPanel, window variant | 77 | Own section heading; tiles and rows are KOL's | a popover with content |
| WindowNavigator | Zoom and move around the canvas | PopoverPanel, window variant | 56 | Own preview: the canvas picture with a rectangle to drag | a popover with content |
| WindowOutput | Quick export | PopoverPanel, window variant | 56 | Nothing | a popover with content |
| WindowHistory | Step back and forward | PopoverPanel, window variant | 29 | Nothing: NavRow in a list | a popover with content |
| WindowFile | Save or load settings, or a photo, and pick audio | PopoverPanel, window variant | 103 | Nothing but stacked buttons; two contents by layer type | a popover with content |
| WindowLineSwell | Pick a line pattern | PopoverPanel, docked on a button | 41 | Nothing: KOL search, divider and tiles | a popover with content |

## Undrawn

| Part | Why |
|---|---|
| `A4Pages` | A whole screen of one app, made of parts that have masters |
| `Actions` | A part of the terminal app, not a design tool |
| `AnimatedTitle` | Motion or layout only: it draws nothing of its own |
| `AppHub` | The old name of AppClassic, which has a master |
| `AppItemMenuProvider` | A context, a provider or logic: it draws nothing |
| `AppLanding` | A whole screen of one app, made of parts that have masters |
| `AppShell` | The old name of AppClassic, which has a master |
| `AppStudio` | The old name of AppClassic, which has a master |
| `Art` | A part of the terminal app, not a design tool |
| `AsciiCursor` | Motion or layout only: it draws nothing of its own |
| `AssetGrid` | Motion or layout only: it draws nothing of its own |
| `BackgroundVideo` | Motion or layout only: it draws nothing of its own |
| `BadKey` | A context, a provider or logic: it draws nothing |
| `Banner` | A part of the terminal app, not a design tool |
| `Behaviours` | The dashboards Card with four fixed tabs |
| `Box` | A part of the terminal app, not a design tool |
| `BrowserTopBar` | A whole screen of one app, made of parts that have masters |
| `CanvasZoomContext` | A context, a provider or logic: it draws nothing |
| `CatalogFile` | A whole screen of one app, made of parts that have masters |
| `CatalogFrame` | A whole screen of one app, made of parts that have masters |
| `CatalogHome` | The old name of ChassisHome |
| `CatalogLibrary` | A whole screen of one app, made of parts that have masters |
| `CatalogPage` | A whole screen of one app, made of parts that have masters |
| `CatalogSearch` | A whole screen of one app, made of parts that have masters |
| `CategoryPage` | A whole screen of one app, made of parts that have masters |
| `CategoryScreen` | A whole screen of one app, made of parts that have masters |
| `ChassisHome` | A whole screen of one app, made of parts that have masters |
| `CollectionTable` | The old name of CmsCollection |
| `ConstructionScale` | A context, a provider or logic: it draws nothing |
| `ContentCollection` | Layout and motion around other parts |
| `CursorOverlay` | Motion or layout only: it draws nothing of its own |
| `CursorProvider` | A context, a provider or logic: it draws nothing |
| `CursorTrail` | Motion or layout only: it draws nothing of its own |
| `DashboardGrid` | Motion or layout only: it draws nothing of its own |
| `DashboardWall` | A whole screen of one app, made of parts that have masters |
| `DatabaseCanvas` | A whole screen of one app, made of parts that have masters |
| `DatabaseEditor` | A whole screen of one app, made of parts that have masters |
| `DatabaseGrid` | A whole screen of one app, made of parts that have masters |
| `DatabaseHelp` | A whole screen of one app, made of parts that have masters |
| `DatabasePeek` | A whole screen of one app, made of parts that have masters |
| `DatabaseSchema` | A whole screen of one app, made of parts that have masters |
| `DatabaseScreen` | A whole screen of one app, made of parts that have masters |
| `DatabaseSearch` | A whole screen of one app, made of parts that have masters |
| `DatabaseTabs` | A whole screen of one app, made of parts that have masters |
| `DatabaseWindow` | A whole screen of one app, made of parts that have masters |
| `DeckScreenChrome` | A whole screen of one app, made of parts that have masters |
| `DemoBar` | A whole screen of one app, made of parts that have masters |
| `DetailsOverlay` | Motion or layout only: it draws nothing of its own |
| `DocPage` | A whole screen of one app, made of parts that have masters |
| `DocsArticle` | A whole screen of one app, made of parts that have masters |
| `DocsPlaces` | A whole screen of one app, made of parts that have masters |
| `DocsSearch` | CommandOverlay is the drawing; this hands it a docs site's pages |
| `DocumentationReader` | A whole screen of one app, made of parts that have masters |
| `EditorRightRail` | Existing parts with one app's content: it draws nothing of its own |
| `EditorShell` | The old name of ChassisEditor |
| `EffectBody` | Existing parts with one app's content: it draws nothing of its own |
| `EffectChips` | Existing parts with one app's content: it draws nothing of its own |
| `EffectScreen` | A whole screen of one app, made of parts that have masters |
| `EffectSourceCard` | Existing parts with one app's content: it draws nothing of its own |
| `EndPointSelect` | Existing parts with one app's content: it draws nothing of its own |
| `EntryScreen` | A whole screen of one app, made of parts that have masters |
| `EnvelopeGenerator` | The rack's modules: shown on the Modular page, not drawn one by one |
| `EnvelopeModeToggle` | The rack's modules: shown on the Modular page, not drawn one by one |
| `Facts` | A part of the terminal app, not a design tool |
| `FileTable` | The old name of FilesList |
| `FilledTriggers` | Draws nothing: a context that fills the menu buttons under it |
| `FlipCard` | Motion or layout only: it draws nothing of its own |
| `FloatingEdges` | Draws nothing: the hit bands a floating frame resizes from |
| `Folio` | A whole screen of one app, made of parts that have masters |
| `FontBar` | Existing parts with one app's content: it draws nothing of its own |
| `FontWindow` | Existing parts with one app's content: it draws nothing of its own |
| `GridCard` | Motion or layout only: it draws nothing of its own |
| `Growth` | A context, a provider or logic: it draws nothing |
| `GrowthLineStage` | The old name of LoaderGrowth |
| `HeadingLink` | Motion or layout only: it draws nothing of its own |
| `HomePhone` | A whole screen of one app, made of parts that have masters |
| `HubDev` | A whole screen of one app, made of parts that have masters |
| `HubSettings` | A whole screen of one app, made of parts that have masters |
| `InTooltip` | A context, a provider or logic: it draws nothing |
| `KeyBar` | A part of the terminal app, not a design tool |
| `KindPreview` | A switch that shows another part |
| `KineticPanel` | Existing parts with one app's content: it draws nothing of its own |
| `LineSwellSettings` | Existing parts with one app's content: it draws nothing of its own |
| `LoaderGrowth` | The app loader's effect: a canvas that kol-growth paints, nothing to draw |
| `MarkdownPage` | A whole screen of one app, made of parts that have masters |
| `MastheadContext` | A context, a provider or logic: it draws nothing |
| `MediaInspector` | Existing parts with one app's content: it draws nothing of its own |
| `MediaLibraryProvider` | A context, a provider or logic: it draws nothing |
| `MediaPicker` | Existing parts with one app's content: it draws nothing of its own |
| `Meter` | A part of the terminal app, not a design tool |
| `MobileNavBar` | A whole screen of one app, made of parts that have masters |
| `MobileScreen` | A whole screen of one app, made of parts that have masters |
| `MobileSettingsRow` | A whole screen of one app, made of parts that have masters |
| `ModalColorModes` | Existing parts with one app's content: it draws nothing of its own |
| `ModalProvider` | A context, a provider or logic: it draws nothing |
| `ModalRollScopes` | Existing parts with one app's content: it draws nothing of its own |
| `Modulatable` | A context, a provider or logic: it draws nothing |
| `ModuleAttenuator` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleBody` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleClock` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleClockDivider` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleColorizer` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleComparator` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleConsole` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleConstant` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleControls` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleDelay` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleDither` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleEnvelope` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleExpression` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleFilter` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleFrame` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleGenHifi` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleGenLofi` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleJacks` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleJoystick` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleKaleidoscope` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleLayout` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleLFO` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleLife` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleLogic` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleMagneto` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleMaths` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleMixer` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleModulatorGen` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleMonitor` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleMult` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleNoise` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleOscilloscope` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleOutput` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModulePatch` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModulePen` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModulePerf` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModulePower` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleQuadVCA` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleQuantizer` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleRadialGen` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleRaster` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleRecorder` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleReverb` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleRGBOscillator` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleRingMod` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleRow` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleRuttEtra` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleS2V` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleSampleHold` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleSequencer` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleSlitEcho` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleSMX3` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleSVG` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleSwitch` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleTransform` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleUnit` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleV2S` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleVCA` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleWaveform` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleWaveshaper` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleWindow` | The rack's modules: shown on the Modular page, not drawn one by one |
| `ModuleWireframe` | The rack's modules: shown on the Modular page, not drawn one by one |
| `MotionWindow` | WindowFrame filled for the motion loop: existing parts, and a canvas the app paints |
| `NavHiddenContext` | A context, a provider or logic: it draws nothing |
| `Notes` | A whole screen of one app, made of parts that have masters |
| `OverlayGlassPanel` | Motion or layout only: it draws nothing of its own |
| `PageBleed` | A whole screen of one app, made of parts that have masters |
| `PageDocked` | A whole screen of one app, made of parts that have masters |
| `PageSection` | Motion or layout only: it draws nothing of its own |
| `ParamSheet` | The rack's modules: shown on the Modular page, not drawn one by one |
| `PatchTable` | Existing parts with one app's content: it draws nothing of its own |
| `PhoneDeskOnly` | A whole screen of one app, made of parts that have masters |
| `PhoneLayout` | A whole screen of one app, made of parts that have masters |
| `PhonePage` | A whole screen of one app, made of parts that have masters |
| `PhoneRailPage` | A whole screen of one app, made of parts that have masters |
| `PhoneScreen` | A whole screen of one app, made of parts that have masters |
| `PhoneSection` | Motion or layout only: it draws nothing of its own |
| `PhoneStack` | Motion or layout only: it draws nothing of its own |
| `PhoneStrip` | Motion or layout only: it draws nothing of its own |
| `PhoneWindow` | A whole screen of one app, made of parts that have masters |
| `PhoneWindowRail` | A whole screen of one app, made of parts that have masters |
| `PopoverEffect` | Existing parts with one app's content: it draws nothing of its own |
| `PopoverStyles` | Existing parts with one app's content: it draws nothing of its own |
| `PopoverTypeSettings` | Existing parts with one app's content: it draws nothing of its own |
| `PresentChrome` | A whole screen of one app, made of parts that have masters |
| `PresentFrame` | A whole screen of one app, made of parts that have masters |
| `RackCase` | The rack's modules: shown on the Modular page, not drawn one by one |
| `RackRow` | The rack's modules: shown on the Modular page, not drawn one by one |
| `RackSlot` | The rack's modules: shown on the Modular page, not drawn one by one |
| `RackSlotArrows` | The rack's modules: shown on the Modular page, not drawn one by one |
| `RailCameraPoses` | Existing parts with one app's content: it draws nothing of its own |
| `RailDim` | Existing parts with one app's content: it draws nothing of its own |
| `RailEffectRow` | Existing parts with one app's content: it draws nothing of its own |
| `RailFile` | Existing parts with one app's content: it draws nothing of its own |
| `RailFileDetails` | Existing parts with one app's content: it draws nothing of its own |
| `RailFileImages` | Existing parts with one app's content: it draws nothing of its own |
| `RailFileInfo` | Existing parts with one app's content: it draws nothing of its own |
| `RailFind` | Existing parts with one app's content: it draws nothing of its own |
| `RailFoot` | Existing parts with one app's content: it draws nothing of its own |
| `RailForms` | Existing parts with one app's content: it draws nothing of its own |
| `RailHeaderActions` | Existing parts with one app's content: it draws nothing of its own |
| `RailHeadSplit` | Existing parts with one app's content: it draws nothing of its own |
| `RailModules` | Existing parts with one app's content: it draws nothing of its own |
| `RailModulesCase` | Existing parts with one app's content: it draws nothing of its own |
| `RailModulesParked` | Existing parts with one app's content: it draws nothing of its own |
| `RailPaintField` | Existing parts with one app's content: it draws nothing of its own |
| `RailPill` | Existing parts with one app's content: it draws nothing of its own |
| `RailPillRight` | Existing parts with one app's content: it draws nothing of its own |
| `RailRack` | Existing parts with one app's content: it draws nothing of its own |
| `RailRackPresets` | Existing parts with one app's content: it draws nothing of its own |
| `RailRackView` | Existing parts with one app's content: it draws nothing of its own |
| `RailRandomiser` | Existing parts with one app's content: it draws nothing of its own |
| `RailRecipe` | Existing parts with one app's content: it draws nothing of its own |
| `RailSlotProvider` | A context, a provider or logic: it draws nothing |
| `RailStrokeLine` | Existing parts with one app's content: it draws nothing of its own |
| `RailTop` | Existing parts with one app's content: it draws nothing of its own |
| `RailTweaks` | Existing parts with one app's content: it draws nothing of its own |
| `ReaderPage` | A whole screen of one app, made of parts that have masters |
| `Refused` | an error class of kol-database-cli: nothing to draw |
| `RightRail` | Existing parts with one app's content: it draws nothing of its own |
| `RightRailTop` | Existing parts with one app's content: it draws nothing of its own |
| `RouteLoader` | A context, a provider or logic: it draws nothing |
| `ScreenActivity` | A whole screen of one app, made of parts that have masters |
| `ScreenFile` | A whole screen of one app, made of parts that have masters |
| `ScreenMirror` | A whole screen of one app, made of parts that have masters |
| `ScreenSearch` | A whole screen of one app, made of parts that have masters |
| `Scrubber` | The rack's modules: shown on the Modular page, not drawn one by one |
| `SearchPage` | A whole screen of one app, made of parts that have masters |
| `SettingsAccount` | A whole screen of one app, made of parts that have masters |
| `SettingsScaffold` | A whole screen of one app, made of parts that have masters |
| `SettingsToggleContext` | A context, a provider or logic: it draws nothing |
| `shell/ShellTocCollapsedContext` | A context, a provider or logic: it draws nothing |
| `shell/ShellTocContext` | A context, a provider or logic: it draws nothing |
| `ShellContentWidthContext` | A context, a provider or logic: it draws nothing |
| `ShellFullHeightContext` | A context, a provider or logic: it draws nothing |
| `ShellNavCollapsedContext` | A context, a provider or logic: it draws nothing |
| `ShellRailModeContext` | A context, a provider or logic: it draws nothing |
| `ShellSearchScopeContext` | A context, a provider or logic: it draws nothing |
| `ShellTocCollapsedContext` | A context, a provider or logic: it draws nothing |
| `ShellTocContext` | A context, a provider or logic: it draws nothing |
| `SignalReference` | The rack's modules: shown on the Modular page, not drawn one by one |
| `SignalScope` | The rack's modules: shown on the Modular page, not drawn one by one |
| `SignInPage` | A whole screen of one app, made of parts that have masters |
| `Slot` | A context, a provider or logic: it draws nothing |
| `SortableGrid` | Motion or layout only: it draws nothing of its own |
| `SourceScreen` | A whole screen of one app, made of parts that have masters |
| `Spark` | A part of the terminal app, not a design tool |
| `StackCards` | Existing parts with one app's content: it draws nothing of its own |
| `StepPicker` | Existing parts with one app's content: it draws nothing of its own |
| `StudioCreate` | A whole screen of one app, made of parts that have masters |
| `StudioCreateAction` | A whole screen of one app, made of parts that have masters |
| `StudioDetail` | A whole screen of one app, made of parts that have masters |
| `Tabs` | A part of the terminal app, not a design tool |
| `TagGraph` | Motion or layout only: it draws nothing of its own |
| `TagModeContext` | A context, a provider or logic: it draws nothing |
| `TagModeOverlay` | Motion or layout only: it draws nothing of its own |
| `TagModeProvider` | A context, a provider or logic: it draws nothing |
| `TagPath` | Motion or layout only: it draws nothing of its own |
| `TemplateWindow` | Existing parts with one app's content: it draws nothing of its own |
| `TerminalEditor` | A part of the terminal app, not a design tool |
| `TerminalHome` | A part of the terminal app, not a design tool |
| `TiltCard` | Motion or layout only: it draws nothing of its own |
| `ToastHost` | A context, a provider or logic: it draws nothing |
| `TuiTable` | A part of the terminal app, not a design tool |
| `WindowAssets` | Existing parts with one app's content: it draws nothing of its own |
| `WindowBaking` | Existing parts with one app's content: it draws nothing of its own |
| `WindowBatchExport` | Existing parts with one app's content: it draws nothing of its own |
| `WindowColor` | Existing parts with one app's content: it draws nothing of its own |
| `WindowColorModes` | Existing parts with one app's content: it draws nothing of its own |
| `WindowExportFrame` | Existing parts with one app's content: it draws nothing of its own |
| `WindowFile` | Existing parts with one app's content: it draws nothing of its own |
| `WindowGenerator` | WindowFrame filled for the generator: existing parts, and a preview the app paints |
| `WindowHistory` | Existing parts with one app's content: it draws nothing of its own |
| `WindowLayerEffects` | Existing parts with one app's content: it draws nothing of its own |
| `WindowLineSwell` | Existing parts with one app's content: it draws nothing of its own |
| `WindowNavigator` | Existing parts with one app's content: it draws nothing of its own |
| `WindowNewSlide` | Existing parts with one app's content: it draws nothing of its own |
| `WindowOutput` | Existing parts with one app's content: it draws nothing of its own |
| `WindowSaveAs` | Existing parts with one app's content: it draws nothing of its own |
| `WindowSignIn` | A whole screen of one app, made of parts that have masters |
| `WindowStroke` | Existing parts with three line samples: not a part of its own |
| `WindowSwatches` | Existing parts with one app's content: it draws nothing of its own |
| `WindowVersions` | Existing parts with one app's content: it draws nothing of its own |
| `WorkViewProvider` | A context, a provider or logic: it draws nothing |
