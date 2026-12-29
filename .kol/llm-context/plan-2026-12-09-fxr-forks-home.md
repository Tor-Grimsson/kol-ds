# Plan — fxr's leftover forks come home, and the sweep for the misses

**Raised:** 2026-12-09, him: "fxr has its own write screen? why? whats the benefit?" … "how many times have you heard this DS OWNS UI FXR OWNS ENGINE?" … "plan it and scout for other classic YOU fuckups" … "how is folio not the same as fxr writer? why do you treat folio like its not part of this repo?" … "before we start, review and scrutinse plan".
**Status:** DRAFT, reviewed 2026-12-09 (the review's corrections are at the foot). Nothing built. No TALK phase: he ruled all three 2026-12-09.
**Ruled 2026-12-09:** "latest version is fxr which it took when it disconnected from ds, its been back and forth a couple of times. so I dont care you figure it out. just dont ask me half way through". Where copies differ, kol-fxr's is the truth; every other call in this plan is the agent's, made by this law and written down, never asked.
**Shape:** W › phase › list.
**Build order:** W1 (the count, read-only) → W2 → W3 → W4 → W5. W1 runs first because the first scout's counter was wrong on at least one file.
**Laws carried:** the DS owns every part an app draws, an app keeps its engines, stores and data (plan-2026-12-08-ds-owns-the-ui W1); a fork is found by what a file draws, never by its name; a KOL part that exists is mounted, never copied; nothing deleted, out goes to `_local/retired/` in the repo it leaves; this session edits kol-fxr directly (ruled 2026-12-09: "just pretend you manage both"), reading kol-fxr's `.kol/llm-context/ARCHITECTURE.md` and `AGENT-CONTEXT.md` before its first edit there; kol-monitor and kol-mirror get tickets; kol-website is not touched from this session; publish per package touched.
**Logs:** a session log in each repo touched when a W closes, and at least once a working day while the plan runs (his word: "so there is evidence of use").
**How a phase closes:** measurable acceptance line first, gates green, then Playwright on each app touched, 0 page errors, against the captured pair in `_local/retired/412-figma-work/199-img-pages/`; a picture before and after in `_local/screenshots/`.

## W1 — The count, done right — ✅ 2026-12-09

### 1.1 — Every kol-fxr file that draws, against KOL by content
- Cause of the miss: the 2026-12-09 count matched 552 KOL export names, so `Writer` against `FolioWrite` passed. The first scout of this plan then counted tags with a line regex, which reads a multi-line import as no import (it called `PopoverPaint` "drawn from scratch"; it imports 15 KOL parts).
- A script parses every `.jsx` under kol-fxr `src/` (a real parser, not a regex): own-drawn host nodes, KOL parts mounted, and the closest KOL file by shared text, not by name. Same run over `kol-monitor/src` and `kol-mirror/src`, read-only.
- Each file gets one verdict: engine, wrapper over a KOL part, composition of KOL parts, own drawing, copy of a KOL file, copy of another repo's file.
- Acceptance: `_local/tmp/<NNN>-fork-count/count.json` lists every file with its numbers and verdict, 0 files without a verdict; every "copy" and "own drawing" row is a phase in W2 to W4 or is named here as the app's own with the reason.
- **Counted 2026-12-09:** `_local/retired/411-fxr-forks-staged/200-fork-count/count.mjs` (babel parser), `count.json`. kol-fxr 307 files: 127 compositions of KOL parts, 61 wrappers, 8 engine, 80 copies of kol-monitor files, 7 copies of KOL files, 24 own drawing. kol-monitor 115 files (4 copies of KOL files, 15 own drawing); kol-mirror 79 (1 copy, 30 own drawing).
- Copies of KOL files, each a phase: `writer/Writer.jsx` 81% of FolioWrite, `writer/Fence.jsx` 95% of folio's Fence, `writer/CodeEditor.jsx` 94% of folio's, `writer/parts.jsx` (W2); `monitor/modules/utility/ModuleFrame.jsx` 100% of kol-hardware's, `Case.jsx` 96% of its Rack, `parametric/ModuleHeader.jsx` 92% (4.3).
- Own drawing, ruled one by one: to KOL (a phase each) `landing/Landing.jsx` (3.5), `editor/ui/RightRail.jsx` (3.4), `WindowMediaPicker.jsx` (3.1), `PopoverPaint.jsx` (3.2), `params/Timeline.jsx` (3.3), `editor/library/LibraryFile.jsx` (3.6), `windows/WindowAssets.jsx` (3.7), `generate/GeneratorWindow.jsx` with `generate/ModalSettings.jsx` (3.8), `docs/Blocks.jsx` with `docs/DocsPage.jsx` (3.9), `typelab/canvas/Cards.jsx`, `typelab/views/InfoBoxes.jsx`, `typelab/views/CodeEditor.jsx` (3.10).
- Own drawing that stays fxr's: `editor/compose/CanvasArea.jsx` and `LayerRenderer.jsx` draw the artwork (less what 3.14 and 3.15 take out), `labs/Params.jsx` binds KOL rows to the engine's parameters.
- **Fable's check, 2026-12-09:** the count's verdicts missed 23 things, now phases. Ruled wrong: `labs/Kinetic.jsx`, `properties/Styles.jsx`, `properties/Typography.jsx`, `pages/Library.jsx`, `Properties.jsx`'s `EffectRow`, the canvas marks, `construction/`. Missed because "composition" only meant 10 own nodes or fewer: whole windows, pages and panels drawn from KOL atoms. Missed because only `.jsx` was parsed: `kol-editor.css`, `kolbox.css`, `writer.css`. Missed because "copy of another repo" ran before "own drawing": Monitor's rack files. The counter also skipped nodes inside `<svg>`.
- Outside fxr, ticketed with W4: kol-monitor's 15 and kol-mirror's 30 own-drawing files.

## W2 — One writer, kol-folio's — ✅ 2026-12-09

Folio's writer (`packages/folio/src/FolioWrite.jsx`, 1066 lines) is KOL's writer. `kol-fxr/src/writer/Writer.jsx` (1028 lines) is a copy of it, taken 2026-11-28 ("COPIED FROM kol-ds-ui apps/folio") before kol-folio existed, and laid out again in fxr since (plan 65). It stayed because kol-folio exports `Folio`, `Rich`, the tool row and the palette, and the writer only as folio's own route (`WriterRoute`): another app cannot mount it.

### 2.1 — What the copy has that folio's writer lacks
- Both files read side by side, with `Fence.jsx`, `CodeEditor.jsx` and `parts.jsx` (copies of folio's own); every difference listed: fxr's addresses (`route.jsx`), its library (`fxrClient.js`), its settings, the view and scroll kept per tab, the right rail top, the media picker, the hidden ruler, and every difference in look since the copy was laid out again.
- Each line marked data or engine (stays in fxr, passed in) or UI (moves into kol-folio). A difference in look takes fxr's (ruled 2026-12-09).
- Acceptance: the list is in this plan, every line marked.

### 2.2 — kol-folio exports the writer
- The writer screen is exported apart from folio's routes; the host passes its client, library, addresses and frame slots, as `Folio` takes `client` and `library`.
- The UI lines from 2.1 move in, in fxr's look. Folio's own app mounts the same export, so folio's writer changes to fxr's layout.
- Acceptance: kol-folio's barrel exports the writer; folio's writer at 1440 and 390 opens with 0 page errors and draws the same layout as fxr's Write (`x10-write`) on folio's own library.

### 2.2b — The rest of the writer's folder
- fxr's `writer/EditorChrome.jsx` (47% of folio's, `LibraryTree` and `mainMenus`), `writer/Media.jsx` (its own `ImagePicker` on ModalShell where folio's is KOL's MediaPicker), `writer/Rich.jsx`, `settings.js`, `client.js`, `toMd.js`, `Fence.jsx`, `CodeEditor.jsx`, `parts.jsx` and `writer.css` (22 `.write-type` rules) are copies of kol-folio's.
- `mainMenus` (menus as the main menu takes them) moves to kol-folio beside `menuItems`; every other file is retired, the type lab, tuner and deck reading `ago` and `mainMenus` from kol-folio.
- Acceptance: kol-fxr `src/writer/` holds only `fxrClient.js` and `route.jsx` (the host's data and router); 0 `.write-type` rules in fxr.

### 2.3 — fxr mounts it
- In kol-fxr: `#/write` mounts kol-folio's writer with fxr's client; `Writer.jsx` and what only it used go to fxr's `_local/retired/`.
- Acceptance: kol-fxr `src/writer/` holds no file over 150 lines; fxr's Write at 1440 and 390 opens with 0 page errors and is pixel-equal to `x10-write`.

- **Built 2026-12-09:** kol-folio 0.4.2. `Writer.jsx` is the one writer; `host.js` (`setWriterHost`) carries what differs by app (router, library, shelf or folder row, frame, menus, S key, versions, the rail top's lead, a new page's settings, the rich page's kept view). `FolioWrite.jsx` is folio's host (the old page in `_local/retired/193-folio-write-before-host/`); `@kolkrabbi/kol-folio/writer` is its own entry, so CodeMirror loads when it opens. fxr's `src/editor/pages/Write.jsx` is fxr's host; `src/writer/` holds only `fxrClient.js` and `route.jsx`, the rest in fxr `_local/retired/103-writer-copy/`. fxr's vite config no longer pre-bundles kol-folio (the two entries carried two host stores).
- Looks taken from fxr: the account chip in the rail top, Help's band keys without M. Kept from folio, newer than fxr's copy: the preview on KOL's `MarkdownBody` (his 7.3), KOL's `ColorPickerPopover`, KOL's MediaPicker, the KOL shortcuts sheet (both copies drew the same `CommandOverlay`). Found and fixed: kol-folio 0.3's `size="sm"` put the zoom and Heading fields on KOL's fused Dropdown, which showed an empty zoom and "Heading 1".
- Seen: folio `/new` and a stored document; fxr `#/write` new, typed, autosaved to `#/write/<id>`, reloaded with its text; Code; 390. Pictures `_local/trash/_media/screenshots/001-before-888/108-fxr-write-on-kol-folio.png`, `109-folio-write-on-host.png`. 0 page errors on fxr `#/type`, `#/tune`, `#/deck`, `#/home`.

## W3 — The other forks in fxr's editor

Each confirmed by reading the file, not by the counter. W1 may add rows.

### 3.1 — The media picker window — ✅ 2026-12-09 (fxr's window is KOL's `MediaPicker`, the one media and monitor ship, newer than fxr's by his 12-06 and 12-07 rulings; kol-component 0.430.0 added `note` for fxr's sample line and the whole picture's key; `pickMedia` stays fxr's engine; opened at 1440 and 390, 0 errors; fxr's drawing in fxr `_local/retired/106-media-picker-window/`)
- KOL's `MediaPicker` says it was lifted from fxr's `editor/shell/windows/WindowMediaPicker.jsx` (plan-2026-12-06-media-kolbox 3.1); fxr still draws that file (243 lines), read by 5 files. The KOL part exists and is not mounted.
- Acceptance: 0 imports of `WindowMediaPicker` in kol-fxr; the file in fxr's `_local/retired/`; the picker opens from the editor with 0 page errors.

### 3.2 — The paint popover — ✅ 2026-12-09 (kol-component 0.431.0 `PopoverPaint` and `PopoverSolid`, ColorPickerPopover's panel draws PopoverSolid; fxr's file 15 lines, its wiring `ui/paintHost.jsx`; solid, gradient and pattern 0 pixels differ at 1440; fxr's drawing in fxr `_local/retired/107-popover-paint/`)
- `editor/ui/PopoverPaint.jsx` (396 lines, `PopoverPaint` and `PopoverSolid`) is a composition of 15 KOL parts wired to fxr's layer state. Its siblings `PopoverStroke` and `PopoverEffect` went to KOL in the 48 and fxr's files are 17 and 8 line wrappers; this one was left.
- The composition moves to kol-component beside its siblings; fxr's file becomes the wrapper that hands in its layer state.
- Acceptance: `PopoverPaint` and `PopoverSolid` exported from kol-component; fxr's file under 40 lines; the fill popover pixel-equal at 1440 on a solid, a gradient and a pattern.

### 3.3 — The dead timeline — ✅ 2026-12-09 (fxr `params/tracks.js` keeps `sampleTrack`, `useTimelineUp`; the rest in fxr `_local/retired/104-dead-timeline/`; 12 screens open, 0 errors)
- `editor/params/Timeline.jsx` (669 lines) exports the components `Timeline` and `TimelineRail`; no file in kol-fxr mounts either (Editor and Morph mount KOL's `TimelineDock`). Three files read only its helpers (`useTimelineUp`, `sampleTrack`, `timelineView`).
- In kol-fxr: the two components go to `_local/retired/`; the helpers stay as the engine file they are.
- Acceptance: 0 own-drawn nodes left in `editor/params/Timeline.jsx`; Editor and Morph open with 0 page errors.

### 3.4 — The right rail — ✅ 2026-12-09 (kol-shell 0.151.0 `EditorRightRail`, `RightRailTop`, `RailPillRight`, `RailTop`; named `EditorRightRail` beside workshop's own `RightRail`; fxr's file 37 lines; Editor, Labs and Write rails 0 pixels differ at 1440 against fxr's own; fxr's drawing in fxr `_local/retired/108-right-rail/`)
- `editor/ui/RightRail.jsx` (138 lines: the rail in its editor and labs variants, with the account, play and export top) sits on every fxr screen and in the writer. It is a composition of KOL parts that KOL has no part for.
- It becomes a kol-shell part; fxr hands in its account, play rows and zoom.
- Acceptance: the part exported from kol-shell; fxr's file under 40 lines; Editor, Labs and Write pixel-equal at 1440 against `x03`, `x06`, `x10`.

### 3.5 — The desktop landing — ✅ 2026-12-09 (kol-shell 0.153.0 `AppLanding` and `DemoBar`; fxr's file 39 lines, its words `landing/words.js`; 390 0 pixels differ, 1440 15 of 1,296,000; fxr's own in fxr `_local/retired/109-landing/`)
- `landing/Landing.jsx` (115 lines) is fxr's signed-out page: what fxr is, its stills, Sign in, Try the demo. KOL has the phone's `ScreenLanding` only.
- The page becomes a kol-shell screen that takes its words, stills and the two actions from the host; fxr hands in its own.
- Acceptance: the screen exported from kol-shell; fxr's file under 40 lines; the landing pixel-equal at 1440 and 390 before and after.

### 3.6 — The library file page — ✅ 2026-12-09 (kol-shell 0.154.0 `CatalogFile`; fxr's file 28 lines; Labs, Morph, Editor and missing-file pages 0 pixels differ at 1440, applied; fxr's own in fxr `_local/retired/111-library-file/`; kol-shell's `StudioDetail` does the same job in another look, folding the two is open)
- `editor/library/LibraryFile.jsx` draws a file's own page (Back, name, Description, Specifications, Steps, Tags, Open and Duplicate, the preview) with 20 own nodes.
- It becomes a kol-shell page beside `CatalogPage`; fxr hands in the file.
- Acceptance: the page exported from kol-shell; fxr's file under 40 lines; the page pixel-equal at 1440.

### 3.7 — The assets window — ✅ 2026-12-09 (kol-component 0.432.0 `WindowAssets`; fxr's file 26 lines; list and grid 7 pixels differ, inside one thumbnail picture, the chrome equal; fxr's own in fxr `_local/retired/112-assets-window/`)
- `editor/shell/windows/WindowAssets.jsx` is its own window (Logos, Images) on 13 own nodes.
- It becomes a kol-component window beside its siblings (`WindowExport`, `WindowFile`); fxr hands in the logos and the media client.
- Acceptance: exported from kol-component; fxr's file under 40 lines; the window pixel-equal at 1440.

### 3.8 — The generator window, twice — ✅ 2026-12-09 (kol-component 0.432.0 `WindowGenerator`; 12 of 14 pictures 0 pixels differ, light Repeat's two 37 pixels, the preview's own noise between untouched runs; ModalSettings and the pack key that imported it retired; fxr's own in fxr `_local/retired/110-generator-window/`; real paths `editor/shell/generate/` and `editor/generate/`)
- `generate/GeneratorWindow.jsx` (490 lines, 45 own nodes) is the old float `ModalSettings` "flipped to kolbox's kit"; `generate/ModalSettings.jsx` (187 lines) is still beside it.
- One kol-component window takes the engine's tool, state and previews from fxr; the unread copy is retired.
- Acceptance: one window exported from kol-component; 0 own nodes in either fxr file; the generator window pixel-equal at 1440.

### 3.9 — The docs page's blocks — ✅ 2026-12-09 (kol-framework 0.83.0 MarkdownBody draws the ```feature line and keeps in-app links in place; kol-shell 0.154.0 `DocsTopRail`, `DocsSearchField`, `DocsHome`, `DocsCopyPage`; fxr turns its wikilinks into routes (`sourceOf`) and its headings into the contents (`headsOf`); 0 own nodes in `src/docs/`; the difference is KOL's docs set (its breadcrumb, card type); 18 feature lines, links and every contents anchor checked; Blocks, Rails, docs.css and the parser in fxr `_local/retired/114-docs-blocks/`)
- `docs/Blocks.jsx` draws a doc's markdown as its own elements, "taken from kol-atlas's docs reader"; `docs/DocsPage.jsx` adds 22 own nodes around `ReaderPage`. KOL's markdown parts draw the docs set.
- fxr's docs read through KOL's markdown and `ReaderPage` alone; `docs.css` retires with them.
- Acceptance: 0 own nodes in kol-fxr `src/docs/`; the docs home and one doc pixel-equal at 1440 and 390 against `x14-docs`, or the difference is KOL's docs set.

### 3.10 — The type lab's last parts — ✅ 2026-12-09 (kol-component 0.433.0 `TypeInfoLetter`, `TypeInfoSelection`, `RailRecipe`; in kol-component beside `TypeScreenChrome`, not kol-shell; fxr's InfoBoxes 5 lines and CodeEditor 4, 0 own nodes; `Cards.jsx` retired, drawn on no live screen; Type 0 pixels differ, applied; fxr `_local/retired/115-type-lab-parts/`)
- `typelab/canvas/Cards.jsx` (the cards under a letter), `typelab/views/InfoBoxes.jsx` (Glyphs' info boxes, a named departure in the Figma law) and `typelab/views/CodeEditor.jsx` (the Code rail) are drawn in fxr; the rest of the type lab's chrome is KOL's `TypeScreenChrome`.
- The three go to kol-shell with it; fxr hands in the letter, the selection and the recipe.
- Acceptance: 0 own nodes in the three fxr files; Type pixel-equal at 1440 against `x11-type`.

### 3.11 — The kinetic panel, drawn twice — ✅ 2026-12-09 (kol-component 0.433.0 `KineticPanel` in Labs' look, its props changed, no other caller; fxr's `labs/Kinetic.jsx` 11 lines, the engine side in `labs/kineticHost.js`; the 7 Labs scenes 0 pixels differ against a rerun, applied; the old panel in kol-ds-ui `_local/retired/195-kinetic-panel/`, fxr's in `_local/retired/117-kinetic-panel/`)
- `labs/Kinetic.jsx` (454 lines) redraws KOL's `KineticPanel` (ElementList, KineticKnob, OpenTypeMenu, KineticPicker), which fxr's inspector already mounts.
- Labs mounts `KineticPanel` with its engine's elements and knobs; what Labs needs and the panel lacks is added to the panel.
- Acceptance: 0 own nodes in `labs/Kinetic.jsx`; Labs' kinetic rail pixel-equal at 1440.

### 3.12 — The style and type popovers — ✅ 2026-12-09 (kol-component 0.432.0 `PopoverStyles` and `PopoverTypeSettings`; all 8 pictures 0 pixels differ, applied; fxr's own in fxr `_local/retired/113-style-type-popovers/`)
- `properties/Styles.jsx` is a whole popover (`StylesPopover`, StyleRow, StyleEdit); `properties/Typography.jsx` holds the Type settings popover with its own row kit.
- Both go to kol-component beside the paint popover (3.2); fxr hands in its styles and the text layer.
- Acceptance: 0 own nodes in both files' popovers; each popover pixel-equal at 1440.

### 3.13 — The library and home pages — ✅ 2026-12-09 (kol-shell 0.155.0 `CatalogLibrary` and `CatalogHome`; fxr's Library 225 lines and Home 650, 0 own nodes; 16 states 0 pixels differ but Home's grid, 31 scattered pixels in generated thumbnails; `#/media` now KOL's `MediaLibrary variant="browse"`, as ruled; fxr `_local/retired/116-library-home-pages/`)
- `pages/Library.jsx`: `MediaView` is a media browser KOL has (`MediaLibraryPages`, `MediaLibraryExplorer`), `Screen` the library page. `pages/Home.jsx` (728 lines) is the whole file browser page.
- `MediaView` gives way to KOL's; the library page and Home become kol-shell pages beside the file page (3.6); fxr hands in files and verbs.
- Acceptance: 0 own nodes in both files; Home and Library pixel-equal at 1440 and 390.

### 3.14 — The canvas marks — ✅ 2026-12-09 (kol-component 0.433.0, seven `Overlay*` parts in `utilities/`; 0 own nodes in the five overlays and letterTool's marks; CanvasArea's crop chip is `OverlayCropChip`; 10 pictures equal within the screen's own noise (star 10, Line Swell 4), applied; nothing retired, the files stay as the engines)
- KOL owns the selection, crop and path overlays; fxr draws the rest itself: `compose/KineticElementOverlay.jsx`, `SoftformsHandleOverlay.jsx`, `ShapeHandles.jsx`, `GradientHandles.jsx`, `labs/LineSwellHandles.jsx`, `typelab/letterTool.jsx`'s marks, CanvasArea's crop readout chip.
- Each goes to kol-component's overlays; the engine hands in the geometry.
- Acceptance: 0 own nodes in the five overlay files and letterTool's marks; each overlay pixel-equal on its screen.

### 3.15 — The construction marks — ✅ 2026-12-09 (kol-component 0.433.0 `ConstructionForm` and its kit, kol-theme 0.273.0 `kol-construction.css` with `--kol-construction-*`; fxr's `src/construction/` and its kolbox.css block in fxr `_local/retired/119-construction-marks/`; 0 construction colours in kolbox.css; Type and Tune dark and light equal but 3 pixels on two rail icons in Type light)
- `construction/index.jsx` is a mark kit (Form, FrameLine, Guide, Anchor, Dimension, UnitBlock) read by Type, docs, tune and DevPage, with its colours in `kolbox.css`.
- It goes to kol-component with its colour roles in kol-theme.
- Acceptance: kol-fxr `src/construction/` retired; 0 construction colours in `kolbox.css`.

### 3.16 — Windows left behind — ✅ 2026-12-09 (kol-component 0.433.0 `WindowColor`, `WindowSwatches`, `WindowVersions`; kol-shell 0.155.0 `WindowSignIn`, `SettingsAccount` (Profile and the phone's rows as one); 18 of 18 pictures 0 pixels differ, applied; `ShortcutsList` was imported by nothing and retired, `AccountForm` not mounted: it draws its own title and button; fxr `_local/retired/118-windows-left/`)
- `windows/WindowColor.jsx`, `WindowSwatches.jsx`, `files/Autosave.jsx`'s `WindowVersions`, `app/WindowSignIn.jsx` (KOL's `AccountForm` exists, unused), `windows/Profile.jsx` with the phone's `AccountRows` (the same rows twice, raw inputs on the phone), `WindowShortcuts.jsx`'s `ShortcutsList` (KOL's `SettingsShortcuts` exists, unused).
- Each goes to kol-component or kol-shell beside its siblings, or fxr mounts the KOL part that exists.
- Acceptance: 0 own nodes in the six files; each window pixel-equal at 1440.

### 3.17 — Panels and rows — ✅ 2026-12-09 (second half: kol-component 0.434.0 `RailForms`, `RailCameraPoses`, `RailEffectRow`, StepList `variant="labs"`, RailHint `variant="kolbox"`; `CanvasMenuItems` gone, the canvas's right click opens LayerMenu's one list; fxr `_local/retired/121-panels-rows-2/`) First half: Find, the file rail, Present, Morph's steps and Sections done (kol-component 0.433.0 `RailFind`, `RailFile`, `PresentFrame`, the `RailSections` parts, StepList `variant="kolbox"`; 19 pictures equal within noise, applied; fxr `_local/retired/120-panels-rows/`; Sections keeps PaintSlotRow's anchor, Morph two help lines and the stage box)
- `ui/Find.jsx` (the rail's find and replace), `home/RailFile.jsx` (the file rail, a redrawn `AppItemMenuProvider` drawer), `play/Present.jsx` (KOL's `PresentChrome` exists), `pages/Morph.jsx`'s timeline, transport and step rows, `properties/Sections.jsx`'s 12 rail sections, `labs/Parts.jsx`, `Properties.jsx`'s `EffectRow`, `properties/Effects.jsx` and `labs/Generate.jsx`'s preset, seed and randomise rows, `CanvasArea.jsx`'s `CanvasMenuItems` and its second copy `layers/LayerMenu.jsx`.
- Each goes to KOL or mounts the KOL part that exists; the layer menu's rows are one list.
- Acceptance: 0 own nodes in each file named; one layer menu list.

### 3.18 — Dead UI — ✅ 2026-12-09 (fxr `_local/retired/105-dead-ui/`, 0 importers by import statement; 12 screens open, 0 errors)
- Mounted nowhere: `compose/inspectors/SoftformsLayers.jsx`, `ParatypeTools.jsx`, `RulesEditor.jsx`, `ProfileEditor.jsx`, `CameraPoseSlots.jsx`, `PenroseLayers.jsx`, `AboutLine.jsx`, `components/Hint.jsx`, `Pane.jsx`, `typelab/views/GlyphWorld.jsx`.
- Retired.
- Acceptance: each in `_local/retired/`, 0 imports left, fxr's routes open with 0 page errors.

### 3.19 — The stylesheets — ✅ 2026-12-09 (kol-theme 0.274.0 holds fxr's rules on KOL classes; rules nothing emits dropped, `kol-labs.css` retired whole; 0 `.kol-` selectors left in fxr's CSS but two comments; Monitor's palette and accent not moved, the fence is out per 4.2; `kol-color-handback.css` hands the variant's accent back from kol-framework's brand colours; every fxr screen opens with 0 page errors; fxr `_local/retired/122-stylesheets/`)
- `styles/kol-editor.css` (544 lines) lays out the classes KOL's `EditorShell` emits; `editor/kolbox.css` (527 lines) restyles KOL parts from outside (rail rows, tree toggles, type screen inputs, the kolbox accents, palette, families, type and shadow steps), "local stand-ins until KOL ships them".
- Every rule on a KOL class moves to kol-theme; what stays is fxr's own (its canvas, its engine's surfaces).
- Acceptance: 0 selectors on a `.kol-` class in fxr's CSS; 0 KOL token values set in fxr's CSS.

## W4 — Monitor exists three times

Found by the review: kol-fxr `src/monitor/modules/` holds 61 module files; 60 carry the same file names as `kol-monitor/src/modules/`, and they have drifted (`MagnetoModule.jsx` 1022 lines against 1029). kol-mirror holds 11 more. The control kit is already KOL's: fxr's `parametric/Knob.jsx`, `Fader.jsx`, `Toggle.jsx` and the rest are seams of 3 to 20 lines over kol-component and kol-hardware. What is copied is the module faces and the rack around them. kol-fxr's copy is the truth (ruled 2026-12-09); a module only kol-monitor or kol-mirror holds comes as it is there.

### 4.1 — The three sets compared — ✅ 2026-12-09
- Read-only, part of W1's run: per module, which repos hold it and how far each copy has drifted from the others (changed lines).
- The rack parts beside them the same way: fxr's `utility/ModuleFrame.jsx`, `Case.jsx`, `ModuleLayout.jsx`, `PatchCableOverlay.jsx`, `PatchModule.jsx` against kol-hardware's `ModuleFrame`, `RackCase`, `RackRow`, `RackSlot` and kol-monitor's own.
- Acceptance: a table in this plan: module, repos holding it, lines differing per pair; 0 modules unlisted.

**Result, 2026-12-09.** Changed lines per pair, from `difflib` over each file. fxr and kol-monitor hold the same 81 files and 78 are identical: the drift is `MagnetoModule.jsx` (7 lines), `Case.jsx` (2) and `eurorack.js` (2). kol-mirror's 15 module files sit in `src/components/hall-of-mirrors/`; the 4 that share a name with fxr's (`ExpressionModule`, `MonitorModule`, `ModuleFrame`, `PatchModule`) are different builds, 229 to 252 lines apart, and its other 11 are mirror's own. Rack parts against kol-hardware: fxr `ModuleFrame.jsx` against `frames/ModuleFrame.jsx` 3 lines, `Case.jsx` against `frames/Rack.jsx` (RackCase, RackRow, RackSlot) 5, `eurorack.js` against `frames/eurorack.js` 16; `PatchCableOverlay.jsx` (170 lines) and `PatchModule.jsx` (132) have no kol-hardware part. So 4.4 moves faces that are already one copy in two repos, and 4.3 settles a handful of lines.

| Module | Held by | fxr vs monitor | fxr vs mirror | monitor vs mirror |
|---|---|---|---|---|
| `control/ClockDividerModule.jsx` | fxr, monitor | 0 | - | - |
| `control/ClockModule.jsx` | fxr, monitor | 0 | - | - |
| `control/ComparatorModule.jsx` | fxr, monitor | 0 | - | - |
| `control/ConstantModule.jsx` | fxr, monitor | 0 | - | - |
| `control/EnvelopeModule.jsx` | fxr, monitor | 0 | - | - |
| `control/ExpressionModule.jsx` | fxr, monitor, mirror | 0 | 230 | 230 |
| `control/JoystickModule.jsx` | fxr, monitor | 0 | - | - |
| `control/LFOModule.jsx` | fxr, monitor | 0 | - | - |
| `control/LogicModule.jsx` | fxr, monitor | 0 | - | - |
| `control/PenModule.jsx` | fxr, monitor | 0 | - | - |
| `control/SampleHoldModule.jsx` | fxr, monitor | 0 | - | - |
| `control/SequencerModule.jsx` | fxr, monitor | 0 | - | - |
| `display/ConsoleModule.jsx` | fxr, monitor | 0 | - | - |
| `display/MonitorModule.jsx` | fxr, monitor, mirror | 0 | 229 | 229 |
| `display/OscilloscopeModule.jsx` | fxr, monitor | 0 | - | - |
| `display/OutputModule.jsx` | fxr, monitor | 0 | - | - |
| `display/RasterModule.jsx` | fxr, monitor | 0 | - | - |
| `display/RecorderModule.jsx` | fxr, monitor | 0 | - | - |
| `display/ScopeModule.jsx` | fxr, monitor | 0 | - | - |
| `display/SlitEchoModule.jsx` | fxr, monitor | 0 | - | - |
| `display/drawSignal.js` | fxr, monitor | 0 | - | - |
| `display/recordLive.js` | fxr, monitor | 0 | - | - |
| `display/recordOffline.js` | fxr, monitor | 0 | - | - |
| `generators/DitherModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/GenHifiModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/GenLofiModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/LifeModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/LineGenModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/ModulatorGenModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/NoiseModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/RGBOscillatorModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/RadialGenModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/RampModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/SMX3Module.jsx` | fxr, monitor | 0 | - | - |
| `generators/SVGModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/WaveformModule.jsx` | fxr, monitor | 0 | - | - |
| `generators/WireframeModule.jsx` | fxr, monitor | 0 | - | - |
| `math/AttenuatorModule.jsx` | fxr, monitor | 0 | - | - |
| `math/ColorizerModule.jsx` | fxr, monitor | 0 | - | - |
| `math/DelayModule.jsx` | fxr, monitor | 0 | - | - |
| `math/FilterModule.jsx` | fxr, monitor | 0 | - | - |
| `math/KaleidoscopeModule.jsx` | fxr, monitor | 0 | - | - |
| `math/MagnetoModule.jsx` | fxr, monitor | 7 | - | - |
| `math/MathsModule.jsx` | fxr, monitor | 0 | - | - |
| `math/MixerModule.jsx` | fxr, monitor | 0 | - | - |
| `math/MultModule.jsx` | fxr, monitor | 0 | - | - |
| `math/QuadVCAModule.jsx` | fxr, monitor | 0 | - | - |
| `math/QuantizerModule.jsx` | fxr, monitor | 0 | - | - |
| `math/ReverbModule.jsx` | fxr, monitor | 0 | - | - |
| `math/RingModModule.jsx` | fxr, monitor | 0 | - | - |
| `math/RuttEtraModule.jsx` | fxr, monitor | 0 | - | - |
| `math/S2VModule.jsx` | fxr, monitor | 0 | - | - |
| `math/ScaleOffsetModule.jsx` | fxr, monitor | 0 | - | - |
| `math/SwitchModule.jsx` | fxr, monitor | 0 | - | - |
| `math/TransformModule.jsx` | fxr, monitor | 0 | - | - |
| `math/V2SModule.jsx` | fxr, monitor | 0 | - | - |
| `math/VCAModule.jsx` | fxr, monitor | 0 | - | - |
| `math/WaveshaperModule.jsx` | fxr, monitor | 0 | - | - |
| `math/WindowModule.jsx` | fxr, monitor | 0 | - | - |
| `parametric/CvKnob.jsx` | fxr, monitor | 0 | - | - |
| `parametric/CvSlider.jsx` | fxr, monitor | 0 | - | - |
| `parametric/Fader.jsx` | fxr, monitor | 0 | - | - |
| `parametric/FlipToggle.jsx` | fxr, monitor | 0 | - | - |
| `parametric/IconButton.jsx` | fxr, monitor | 0 | - | - |
| `parametric/IconSelect.jsx` | fxr, monitor | 0 | - | - |
| `parametric/Knob.jsx` | fxr, monitor | 0 | - | - |
| `parametric/LED.jsx` | fxr, monitor | 0 | - | - |
| `parametric/LabeledJack.jsx` | fxr, monitor | 0 | - | - |
| `parametric/ModuleHeader.jsx` | fxr, monitor | 0 | - | - |
| `parametric/Toggle.jsx` | fxr, monitor | 0 | - | - |
| `registry.js` | fxr, monitor | 0 | - | - |
| `utility/Case.jsx` | fxr, monitor | 2 | - | - |
| `utility/JackSocket.jsx` | fxr, monitor | 0 | - | - |
| `utility/Module.jsx` | fxr, monitor | 0 | - | - |
| `utility/ModuleFrame.jsx` | fxr, monitor, mirror | 0 | 237 | 237 |
| `utility/ModuleLayout.jsx` | fxr, monitor | 0 | - | - |
| `utility/PatchCableOverlay.jsx` | fxr, monitor | 0 | - | - |
| `utility/PatchModule.jsx` | fxr, monitor, mirror | 0 | 252 | 252 |
| `utility/PerfModule.jsx` | fxr, monitor | 0 | - | - |
| `utility/PowerModule.jsx` | fxr, monitor | 0 | - | - |
| `utility/eurorack.js` | fxr, monitor | 2 | - | - |
| `hall-of-mirrors/ChannelModules.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/FeedbackModule.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/FxRackModule.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/FxUnit.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/GeneratorModule.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/InputModule.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/MasterModule.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/MemoryModule.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/ModuleFront.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/PlaybackModule.jsx` (mirror only) | mirror | - | - | - |
| `hall-of-mirrors/TapeModule.jsx` (mirror only) | mirror | - | - | - |

92 files; fxr 81, monitor 81, mirror 15; fxr and monitor identical: 78

### 4.2 — kol-hardware wears the skin — ✅ 2026-12-09 (fence out of fxr's monitor.css with 4.3; kit: (kol-hardware 0.12.0, kol-theme 0.273.0: `.kol-hw-label`, `-tip`, `-head`, `-read`; 0 `kol-helper-*`, `kol-mono-*` and px in `packages/hardware/src`; each skin reads its own font on the 20 hardware previews; Default pixel-equal but the two animated previews, within their own noise). Left: fxr's fence (`monitor.css` lines 14 to 27 and the forced dark), taken out with 4.3
- Cause (his bet, 2026-12-09: "what about css the hardware rests upon? Im willing to bet its not kolbox compliant"): kol-hardware's 21 files name no skin and read 0 of the role tokens both skins set (`--kol-ui-*`, `--kol-size-*`); their text is set by hand in Default's classes (`kol-helper-8`, `-10`, `-12`, `kol-mono-10`), 75 inline style props, 7 px literals. Its rules in `kol-components-controls.css` have 0 skin rules. So fxr fences Monitor off: `[data-monitor]` forces `data-theme="dark"` and puts KOL's default palette back (`src/monitor/monitor.css`), and Kolbox never reaches it.
- Labels, values and control sizes read the skin's roles. The panel's own colours (caps, wells, rails, LEDs: `--kol-ctl-hw-*`, `--kol-ctl-led-*`) stay hardware's in both skins, set once in kol-theme. Runs before the faces move, so they land on a skinned kit.
- Then fxr's fence comes out: no forced theme, no palette put back.
- Acceptance: 0 `kol-helper-*` and `kol-mono-*` classes and 0 px literals in `packages/hardware/src`; `measure-skins.mjs --type` reads each skin's own font on every hardware preview; 0 palette values in kol-fxr's `monitor.css`.

### 4.2b — Monitor's rack screens — ✅ 2026-12-09
- `monitor/rack/RackView.jsx`, `RackViewport.jsx`, `ModalSearchModules.jsx`, `VideoModulo.jsx` and `components/FpsChip.jsx` were counted as copies of kol-monitor and never ruled.
- Each is ruled with the rack parts: to kol-hardware or kol-shell, or named as engine.
- Acceptance: each file in a phase or named here as the engine's, with the reason.

**Ruled 2026-12-09** (read: imports and own nodes per file).
- `rack/ModalSearchModules.jsx` (84 lines, 0 own nodes): mounts KOL's `CommandOverlay` with the registry's modules. Engine's wiring; stays.
- `rack/VideoModulo.jsx` (162 lines, 2 own nodes): the screen host on KOL's `EditorShell`. Its 2 nodes are the dark fence (`data-theme="dark"`, `data-monitor`), which comes out at the end of 4.2; then it is a host with 0 own nodes.
- `rack/RackViewport.jsx` (305 lines, 2 own nodes): pan, zoom, routing and the render loop, the 2 nodes its transform surface. Engine's, as the editor's canvas is.
- `rack/RackView.jsx` (239 lines, 8 own nodes): the slots modules sit in and the 4 add buttons on the rack's edges. The slots and buttons go to kol-hardware with the rack parts in 4.3 (`RackSlot` and an edge add button); placement (`findFreeOffset`, the menu) stays fxr's.
- `components/FpsChip.jsx` (13 lines): a chip over kol-component's own `useFps`. Goes to kol-component beside `useFps` in 4.3.

### 4.3 — The rack parts — ✅ 2026-12-09 (kol-hardware 0.13.0: `RackSlotArrows`, `ModuleLayout`, `PatchCableOverlay`, `ModulePatch`, `ModulePerf`, `ModulePower`, `KnobCv`, `SliderCv`, `IconButtonSelect`; kol-component `FpsChip`; fxr `Case.jsx`, `utility/ModuleFrame.jsx`, `parametric/ModuleHeader.jsx` retired to fxr `_local/retired/123-rack-and-faces/`. Open for his ruling: Patch's "14 cables" line clipped 3.5px in Kolbox; FpsChip on `kol-mono-12`)
- fxr's frame, case, layout and cable overlay become kol-hardware's; where kol-hardware already has the part and fxr's differs, fxr's look wins.
- Acceptance: 0 own-drawn nodes in kol-fxr `src/monitor/modules/utility/`; Monitor at 1440 matches `x09-monitor`.

### 4.4 — The module faces, group by group — ✅ 2026-12-09 (kol-hardware 0.13.1: 56 faces `ModuleClock` to `ModuleWindow`, previews exempt for now; every fxr module panel mounts its KOL face around the engine; all 59 registered modules open in Monitor with 0 page errors)
- One group per publish, in the order control, display, utility, generators, math: fxr's faces move to kol-hardware with the signal engine passed in; kol-fxr swaps in the same step; kol-monitor and kol-mirror get their tickets and swap in their own sessions.
- Acceptance per group: 0 files of that group drawing in kol-fxr; every module of the group opens in fxr's Monitor with 0 page errors; the rack matches `x09-monitor`.

### 4.5 — Record's own folio, in kol-website
- Not Monitor, the same kind of thing: kol-website's record app runs its own copy of folio (14 of kol-theme's `kol-reader-*` classes are read only by it). Its ticket `FolioFromPackage` is open there.
- His word 2026-12-09: he opens kol-website once this plan is set; its own session takes the ticket.
- Acceptance: nothing built from this repo.

## W5 — My misses

### 5.1 — Nothing publishes unopened — ✅ 2026-12-09 (`scripts/validate-open.mjs`, run on its own, not on every publish (his word 2026-12-09: "just at the end"; it runs once when this plan closes): serves the showcase, folio, media and layouts with Vite, opens every route in Default and Kolbox, 292 page views in about 7 minutes; `OPEN_PROBE=1` takes `Button` out of EditorChrome's import in memory and the gate fails on `/new` in both skins; its first run found the showcase's dev-only /demo/icon-treatment reading a file that had left the repo, retired to `_local/retired/197-icon-treatment-page/`; 0 page errors on the release of kol-theme 0.273.0, kol-component 0.433.0, kol-shell 0.155.0, kol-hardware 0.12.0)
- Cause: kol-folio 0.3.2 reached npm with a writer that threw on open ("Button is not defined"); no gate opens a screen.
- A gate opens every route of this repo's apps (folio, media, the showcase, layouts) in a headless browser, in Default and Kolbox, and fails on any page error; the publish gate runs it.
- Acceptance: the gate is in the gates list and fails when `Button`'s import is taken out of `EditorChrome.jsx` again; 0 page errors today on kol-theme 0.272.1, kol-component 0.429.0, kol-shell 0.150.0, kol-framework 0.82.0, kol-folio 0.3.3.

### 5.2 — "Built, not seen in a browser" — ✅ 2026-12-09 (30 opened and pictured in `_local/trash/_media/217-unseen-phases/`: 27 pass, 3 reopened in folio-review-2: 10.5 the Most recent list cuts its options, 12.3 the writer's bucket link in accent, 12.5 the reader's On this page does not follow the scroll; 0 notes left)
- Phases closed with that note: 20 in plan-2026-12-09-folio-review-2, 7 in plan-2026-12-08-ds-owns-the-ui, 3 in plan-2026-12-09-ds-owns-the-ui-leftovers.
- Each opened and pictured against its own acceptance line; a phase that fails is reopened in its plan, not patched here.
- Acceptance: 0 "not seen in a browser" left in those three plans; each replaced by a picture path or by "reopened".

## The review — 2026-12-09

What the scrutiny changed in the first draft:
- **Wrong:** "PopoverPaint draws from scratch, only IconLoader from KOL". It mounts 15 KOL parts; the counter missed a multi-line import. Still left behind by the 48, now stated as what it is (3.2).
- **Wrong:** the timeline as a second copy to rule on. Its two components are mounted nowhere; it is dead UI over three live helpers (3.3, no ruling needed).
- **Wrong:** "76 module faces drawn in fxr". 61 module files, and the controls under them are already KOL's seams. The real finding is larger: fxr's Monitor is a drifted copy of kol-monitor's (W4).
- **Missing:** which look the one writer wears. fxr's copy was laid out again after it was taken, so the two differ; ruled the same day: fxr's.
- **Missing:** the count had to run before the fixes, with a counter that parses (W1 first).
- **Unmeasurable acceptance lines** rewritten: "or he rules" (ruled, or decided by his law), "0 lines of writer screen" (now a line count per file), "matches or the difference is named" (now against the ruled changes).
- **Out of reach:** fxr's routes were in this repo's publish gate; the gate covers this repo's apps only (5.1).
