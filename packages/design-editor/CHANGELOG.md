# @kolkrabbi/design-editor

## 0.49.1 — 2026-11-27

- **Fix: `#/settings` under the narrow-window gate** (below 1024 wide, the gate in place of the kolbox Editor) no longer throws "useComposeState must be inside <ComposeStateProvider>". The shell's own Settings window opens only when no chrome answered, so it now always draws the hub's rows (`WindowSettings hubRows`); the editor's rows stay in the editor's own window.

## 0.49.0 — 2026-11-27

- Needs kol-component 0.381.0 (`pickImage` is imported from its index).
- **`@kolkrabbi/design-editor/kolbox-pages`**: `{ Home, Library }`, the kolbox Home and Library, moved in from kol-ds-ui's apps/editor (verbatim, only their imports changed) to `src/editor/kolbox/pages/` with `home/`, `library/` and `ui/HomeRail.jsx`. A host passes them as `pages={{ '/home': Home, '/library': Library }}`; they read the editor's own library store, its `mediaClient` and its `account`. Their classes are in `dist/kolbox.css`.
- **Fix: `#/settings` over the kolbox Editor** no longer throws "useComposeState must be inside <ComposeStateProvider>". The address now opens Settings the way ⌘, does, asking the screen first, so the Editor (and Labs and Morph) open their own Settings window inside their providers; closing it puts the screen's address back.

## 0.48.0 — 2026-11-27

- **`@kolkrabbi/design-editor/kolbox.css`**: the kolbox style's sheet, compiled at build into `dist/kolbox.css` (vite.kolbox.config.js), so a host outside this repo can load the kolbox screens' look. Load it beside `style.css` when mounting `<DesignEditor variant="kolbox" />`; fonts still come from the host's `/fonts/`. Needs kol-component 0.380.0, kol-shell 0.132.0, kol-theme 0.227.0, kol-dashboards 0.18.0.

- **BREAKING: float is out** (ARCHITECTURE §8, 2026-11-27, no aliases). `FloatDesignEditor`, `FloatLabsView` and the float chrome (`editor/float/`: FloatEditorShell, FloatCompose, FloatCommandSearch, FloatTextToolbar, useFloatMenus, Movable; `labs/FloatLabs`) are gone, with `pnpm check:float`. The shared param parts import from `editor/controls.jsx` (plain pass-throughs, was `float/controls.jsx`); the `'float'` branches in LayerInspector, AutoControls, LabsParams, EditorFooter, CanvasArea, ModalSettings, RailSettings and Timeline are removed.

## 0.46.0 — 2026-11-13

Needs kol-component ≥0.378.0, kol-shell ≥0.131.0 (plan-2026-11-12-one-header W8.1 · W10.1 · W11):

- **ModalSettings to his mock** — rows `LabeledControl variant="settings"` (10/12 label, 6 over the control; slider rows 44, the value pill 26 tall, run bright); the Source group's 12 rows fit 301; the footer on one centre line: Live preview + the small (bare) switch, Reset and Cancel on the grey tone, Apply inverted, all float sm 28; both header Dropdowns 140.
- **FloatLabs as windows** — the right side is three RailFloat windows (PropertyRail `windows`): the effect's parameters (title the effect, the preset its `kind`), Output, File (`EditorFooter part="output" | "file"`), each collapsing alone. No effect picked: "Labs" with its Parameters head, no empty block. `sheetLabels` returns `{ title, kind, pill }` — no middot.
- **Float sections** never pad or rule themselves (no `divided` in the float chrome): the gap spaces them.
- **Transport** — one play/pause button (play outline at rest, pause solid while playing), last, beside the timecode; FloatLabs' transport is `collapsibleH`. `Movable` keeps a dragged float from its right and bottom edges, so a growing float holds its right edge.

## 0.45.1 — 2026-11-12

- The float Output section's Export `ButtonSplit` takes the grey tone (the float well), so the main action and its ⌄ read as one button with the divider between.

## 0.45.0 — 2026-11-12

Needs kol-component ≥0.377.0, kol-shell ≥0.130.0, kol-theme ≥0.225.0 (plan-2026-11-12-one-header W6.1):

- **ModalSettings** renders base float parts only: every row a `LabeledControl variant="float"` (label above) around `Slider variant="float" readout="input"`, `Dropdown`/`Input`/`TabsRow` float or a bare float `ToggleSwitch` (beside its label); the header's Expand a float Button and its Style / Preset float Dropdowns; the footer's Live preview a `LabeledControl` + bare ToggleSwitch, Reset a float Button, Cancel + Apply a `ButtonGroup` of float Buttons. No bordered 28 boxes, no 6-round buttons.
- **RailSettings**' slider values are Slider's own float Input pill (the local number box is gone).
- The lib CSS also scans the workspace's kol-component source, so the DS's responsive utilities survive this sheet.

## 0.44.0 — 2026-11-12

Needs kol-component ≥0.376.0 and kol-shell ≥0.129.0 (plan-2026-11-12-one-header W2.1 · W4.1):

- **EditorFooter Output** — two buttons, not five: `ButtonSplit` "Export PNG" whose ⌄ lists Export PNG · Export loop (webm) · Record · Batch export (the same handlers and labels), and `Button` "Open output window" beside it. Float under the float chrome.
- Labs' nav and params Rails take `collapsibleV` · `collapsedV` · `defaultCollapsedV` · `onCollapseV`; RailSettings' panel button is `onCollapseH`.

## 0.43.0 — 2026-11-12

Family-prefix renames — needs kol-component ≥0.373.0 (`ModalDialog`, `RailFloat`):

- `GeneratorWindow` → **`ModalSettings`** (`editor/generate/ModalSettings.jsx`), on kol-component's `ModalDialog`.
- `GeneratorRail` → **`RailSettings`** (`editor/generate/RailSettings.jsx`); the `/generators` pack ships it as `RailSettings`, `GeneratorRail` kept as a deprecated key.
- `LayerEffectsWindow` → **`ModalLayerEffects`** (`editor/shell/`), `ColorModesWindow` → **`ModalColorModes`** (`editor/color/`).
- RailSettings and Labs draw on kol-component's `RailFloat` (was FloatModule).

## 0.42.0 — 2026-11-12

plan-2026-11-12-float-rails-figma W13.1 — needs kol-component ≥0.370.0, kol-theme ≥0.223.0:

- **GeneratorWindow** (the dialog form of Generate, Repeat and Type): every group is `LabeledControlSection
  variant="settings"` (the Preview too), every row a LabeledControl (the footer's Live preview: its words, then the switch);
  the footer's spacer span is gone.
- **GeneratorRail** (the Rail form, a 360 FloatModule): the footer's Live update is a float LabeledControl row like every
  other (it drew switch + words itself).
- **Timeline** — a lit layer label is fg-12 (was fg-16), LayerStack's selected row.

## 0.41.0 — 2026-11-12

plan-2026-11-12-float-rails-figma W7.1 and W10.1 — needs kol-component ≥0.367.0, kol-shell ≥0.125.0:
- Under the float chrome a params section (Parameters, Lines, Effect stack) is kol-component's float `LabeledControlSection`; same look.
- Every `LabeledControl inline` reads `horizontal`.
- The float Rails' fold chevron is 12 (kol-component's FloatModuleHeader).

## 0.40.0 — 2026-11-12

plan-2026-11-12-float-system W4.1 — needs kol-component ≥0.365.0, kol-shell ≥0.123.0:
- Float Labs: the nav Rail folds to its pill like the params Rail (both on `FloatModule`); the params Rail's body scrolls under its header.

## 0.39.0 — 2026-11-12

plan-2026-11-12-float-system W3:
- The float text toolbar's chevrons read `--kol-float-chev-sm` (12, were 16); the layer inspector's blend Dropdown drops its 10px caret override and takes the spec's.

## 0.38.0 — 2026-11-12

plan-2026-11-12-float-system W2 — needs kol-shell ≥0.121.0, kol-component ≥0.363.0:
- Float Labs' params Rail and the generator Rails are the wide module (`PropertyRail wide`, 352); the generator Rails were 384.
- Generator Rails: number boxes size in `ch` of their longest value (were 66, 64 and 48 px); the ramp's curve dropdown fills between its A and B boxes; the Lights rows are one grid under their head and fit the wide module with no clipped value.
- Under the float chrome: a two-option off / on choice (Invert, Background, Orbit, an Off / On segmented param) is a ToggleSwitch float — a pair of named states stays a choice; every row and section head is `LabeledControl variant="float"` on the spec's label column; a range row fills its cell. The app chromes (LabsView, EditorShell) are untouched.

## 0.37.0 — 2026-11-12

- Float Labs: the params Rail folds (`PropertyRail foldable`, kol-shell 0.120.0); on a phone the nav starts behind RailTrigger and the params start folded, spanning the screen under it, so nothing stacks on the collapsed nav. The Rail stays 352, the narrowest the labs controls fit. Peer `@kolkrabbi/kol-shell` >=0.120.0.

## 0.36.0 — 2026-11-12

- **The float transport uses the transport set:** stop draws `stop` (was `square`), back to start draws `skip-start` (was `skip-back`); the lit slot draws the `-solid` cut through AppFloatNav (kol-shell 0.119.0).
- `TransportBar`: the lit play or pause cell draws its `-solid` cut, the rest outline. Labs' Transport nav toggle names `play-solid` (its look unchanged).
- Peer `@kolkrabbi/kol-icons` >=0.69.0, `@kolkrabbi/kol-shell` >=0.119.0.
- Also carries the in-progress float panel work in the tree (`editor/float/Movable.jsx`, `controls.jsx` and the inspectors that use them).

## 0.35.0 — 2026-11-08

- **Every editor modal draws its panel through `ModalShell`** (`bordered`, plan-2026-11-08-modal-system 1.1): `NewFileDialog`, `RollScopesDialog`, the bake progress panel, `LayerEffectsWindow` and `ColorModesWindow` (the last two no longer borrow `kol-popover`). Content, copy and behaviour unchanged.

## 0.34.0 — 2026-11-08

- **Changed: `MediaPickerDialog` and `FilesDialog` draw their card on kol-component's `ModalShell`** (plan-2026-11-08-outstanding W2.2) — kol-theme 0.217.0 took the media picker's own panel paint away. Content unchanged. Peer `@kolkrabbi/kol-component` >=0.356.0.

## 0.33.0 — 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.32.0 — 2026-11-06

needs kol-shell ≥0.114.0:
- **Changed: `FloatLabsView` runs on kol-shell `FloatLayout`** (plan-2026-11-05-float-editor 3.2, his ruling: A and B *"neither is using float correctly"*) — the Labs catalog is the frame's nav Rail (expanded · collapsed with flyouts · hidden), the capsule (commands in its ▾), transport and actions in the bar, LabsParams in the inspector slot, the mode switch in the bottom Rail. The `variant` prop and the A · B switch are gone.
- **Changed: the float editor's save state** passes `status="Saved" statusIcon="check"` — the check is an Icon, not a "✓" character.

## 0.30.0 — 2026-11-05

plan-2026-11-05-float-editor W7.6 — needs kol-shell ≥0.112.0, kol-theme ≥0.213.0:
- **New: fxr's generator and repeat engines** — `src/generate/` copied verbatim from kol-fxr (two owners: fxr keeps its own, this copy never feeds back) with its checks (`node src/generate/<name>.check.mjs` — ascii · controls · field · letter · stipple, all pass), and fxr's editor side: `editor/generate/` generateCore · GenerateLayer · RepeatLayer · rings · useGenerateFont · useGenerateImage, the `generate` and `repeat` layer types (canvas, export as `<g>`, Expand — `flattenGenerate` · `flattenRepeat`), the inspector's Generate settings… / Expand.
- **Changed: every generator control is bound to the engine** (`windows.js` `bind`) — Generate's eight styles (Stipple / Mosaic's cell shape picks Mosaic), Field, Lights, Image, Second source, Ramp, Mask, Warp, Randomness, Frame; Repeat's radial · grid · mirror; Apply places a live layer, Expand bakes it. Disabled, no engine param: Line Screen's Angle and Flare, Repeat's Align to path.
- **New: the generator Rails** (`GeneratorRail.jsx`, his 32:16215) — Tools › Generate · Repeat · Paratype letter opens the tool's Rail (kol-shell PropertyRail, compact) in the right-hand column; its ↗ expands to the settings dialog, one state (`editor/generate/store.js`).

## 0.29.0 — 2026-11-05

plan-2026-11-05-float-editor W2b · W7 — needs kol-component ≥0.343.0, kol-shell ≥0.111.0:
- **New: Transform and Appearance cards** in the float chrome (his 19:10125 · 19:10192) — the inspector's own fields in his float look (`AxisField` under the float chrome: 32 high, radius 8, the float well); Appearance is the float blend select, the float Opacity slider, fill · stroke · none swatches (`PaintPopover bare`) and the stroke weight. They step out while the inspector is open.
- **Changed: the object inspector's tabs are Design · Motion · Effects** (his 19:10408). Design holds the layer's line, Transform, Appearance, Effects (Drop shadow · Layer blur), a Geometry pane for the rest of the classic Transform (align, origin, skew, flips, corners, the lock, resizing), the generator's Generate · Style (`ParametersPanel only`) and a pattern's surface; Motion is the generator's Animation. The open inspector leads the card stack (frame 04). Cards take `holds` · `yields` · `lead`; `check:float` 0 missing.
- **New: the phone's ⋮ and menu capsule** (frame 06) — File · Edit · View · More on kol-shell's `MenuBar variant="capsule"`, the app menu and Help in the ⋮.
- **New: the generator windows** — Tools › Generate…, Repeat…, Paratype letter… open `GeneratorWindow` (`editor/generate/`) on `Dialog variant="settings"`; the windows are data (`windows.js`, his window spec name for name). Wired controls move the live preview; the rest render disabled, their params fxr's (`fxrControls()`).

## 0.28.0 — 2026-11-05

plan-2026-11-05-float-editor W2 — needs kol-shell ≥0.110.0, kol-component ≥0.342.0, kol-dashboards ≥0.13.0 (a new peer):
- **New: `FloatDesignEditor`** (root and `core` entries) — the editor in the float chrome: `FloatEditorShell` (`editor/float/`) beside `EditorShell`, which is untouched. Same engine and state — compose, tools, the panels registry and its tabs, the workspace store — under his Section 5: kol-shell's `MenuBar` (rows from `useFloatMenus`, every MenuTop command as data), the document capsule and breadcrumb, the transport on the clock, undo · redo · Export · account, the ToolRail and its ⋮, the registry's tabs as float cards (Typography · Color/Swatches/Stroke · Layers/Assets/History/Navigator · Design/Parameters/Effects/Pattern · Output), the text options toolbar, the floating Timeline, the mode switch; a phone layout at < 768 (the menus fold into the capsule's ▾).
- **New: `pnpm check:float`** — MenuTop's rows, the editor keymap, the rail's tools / band / footer and the registry's tabs against the float chrome's data; 0 missing.
- `CanvasArea` draws the float selection (name above, size under) under the float chrome; `LayerInspector` leaves the text surface to the float Typography card; `TextSurface bare`; a press in a menu-engine panel keeps the selection. The classic chrome renders as before.
- Mirror note: `Editor.jsx`, `core.jsx`, `CanvasArea.jsx`, `LayerInspector.jsx`, `TextPanel.jsx` now differ from kol-fxr's.


## 0.27.1 — 2026-11-04

- **Fixed: the core → pack seam** — `pnpm check:core` is green again (10 reaches → 0; it was 2 before 0.25.0's refresh). The pure helpers the core uses moved to its side and the packs import them back, one copy each: `loops/lib/{util,themes,viewport,sandbox}.js` → `editor/lib/`, and the distress mode recipes (`modeOffset` · `MODE_OPTIONS`) out of `loops/distress/engine.js` into `editor/compose/distressModes.js`. `SPREAD` moved from `mobile/CategoryScreen` to `mobile/device.js` and `MODE_ICONS` from `labs/catalog` to `mode.js`. `library/shipped.js` and `color/PaletteBody.jsx` read the loop registry and kinetic presets through `pack()` instead of importing them (the generators pack now also carries `GROUPS` and `stepFromPreset`); a core with no generators pack ships only the editor's own files. No API or behaviour change.

- **New: `TimelineRail` + `timelineView`** on the root and `core` entries (float-views W3.1 — apps/float's visual editor, kol-float--style 9:8594). The Timeline's float sheet (toolbar · ruler · rows · playhead) with no engine under it: a layout hands it rows as data, every handler optional. `Timeline` now renders the editor's state through the same Rail — one drawing, not two; behaviour unchanged. A row's `layer.icon` overrides its type's glyph and a clip lane takes a `label` (unset, the loop's length as before). Mirror note: `editor/params/Timeline.jsx` and `core.jsx` now differ from kol-fxr's — carry them back before the next mirror refresh.

## 0.26.0 — 2026-11-04

- **The timeline on the float style** (float-everything W12.2; gap-map board W2.12, the exploration's `Floating timeline` 9:8597). `editor/params/Timeline.jsx`: a float sheet (`--kol-float-menu-r` 20, surface-secondary lifted by `--kol-shadow-float`, 12 in) holding the toolbar (24: the scene · its layer count · `+` a key at the head; the view · loop · fit · zoom 100 / 200 / 400 % · the dock's height), the ruler (15: `LAYERS` over the gutter, `00s …` over the lanes, scrub to seek), a `LayerTrack` per layer (25: a 268 label gutter — icon · name · eye · lock — and the lane: ◇ keys on a clip named `layer · param`, a clip the loop long, a waveform for a layer riding an audio source; a layer's further tracks under it, a morph's header folding them) and the playhead with its `ss:cc` marker. Inter and JetBrains Mono through the `kol-float-*` classes; colour on the fg / oq ladders and `--kol-float-well`; no hairline. `surface` prop as kol-shell's AppFloatNav: `solid` (default) · `glass-dark` · `glass-light` on kol-theme's `.kol-float-*`. The clock, the gestures (lane click adds, drag moves, alt-click deletes), the value graph, the key editor, the resize grab and Window › Timeline's pin are the dock's, carried whole; `TimelineDock` stays as the mounted name (a re-export). The dock it replaces is in `_tmp/2026-11-04-timeline-dock/`.
- **Fixed: `@kolkrabbi/kol-hardware` was missing from the peers** — 0.25.0's `params/transport.js` imports `@kolkrabbi/kol-hardware/signal` (fxr's TransportFromHardware), and neither the peers nor `apps/editor` listed the package, so the app could not resolve it. Peer `>=0.10.0 <1`; kol-theme peer `>=0.211.0 <1` (the float tokens and type classes).

## 0.25.0 — 2026-11-04

- **Mirror refreshed from kol-fxr** (float-everything W12.1; the user: *"grab the latest version from FXR"*). `src/` is fxr's `src/` as of 2026-11-04 — the mirrored folders (`brand components data editor filters kinetic loops packs settings`, `core.jsx`, `railExtras.js`) plus `phoneFloats.js` (LabsView imports it) and fxr's `index.lib.css` (the theme's `--kol-font-family-sans`, audit D5); only `index.jsx` stays the package's own. 236 files changed, 84 new; the package-only `ColorModal` · `PaletteModal` · `PalettePreview` · `LayersAssetsPanel` · `SelectionPalettePanel` · `ToolPalette` · `loops/field/raster.js` are superseded by fxr's (`ColorModesWindow`, `PaintPopover`, `PaletteBody` …) and kept in `_tmp/2026-11-04-design-editor-pre-refresh/`.
- `pnpm build` green. **`check:core` is red at 10 reaches** (it was red at 2 before): fxr's source crosses the core → pack seam in eight more places (`loops/lib/themes.js`, `loops/lib/viewport.js`, `loops/distress/engine.js`, `loops/lib/util.js`, `loops/lib/sandbox.js`, `editor/labs/useLabsLayer.js`, `kinetic/presets.js`, `loops/registry.js`). Not patched here — the mirror carries fxr's structure; the seam is a note to fxr.

## 0.24.0 — 2026-10-31

- Menus on kol-component 0.330's `MenuRow` indicators: the editor mode, aspect and view menus wear the dot, fx-in-chain, snap and kinetic tags the check, undo/redo show `Kbd` caps; `BindDot`'s source list is `MenuRow` rows with the dot (no typed ✓).
## Unreleased — 2026-10-23

- **No `kol-helper-*` on a sentence** (kol-ds-ui `validate:helper-text`, 2026-10-23 — the helper scale is single-line chrome, 01-foundations/03-typography.md:29). Empty states and notes that are sentences wear `kol-mono-*` at the same size; labels are untouched.

## 0.23.0 — 2026-10-08

- **Changed: the library door is the DS modal** (`MediaLibrary variant="modal"`, kol-component). The editor carried its own 301-line picker (`library/MediaPicker.jsx`, the labs LibraryPage model) because the DS modal listed one bucket; the DS modal switches buckets now, so the footer's From library, the layer inspector's and labs' source card open the one modal every consumer sees — retired to `_tmp/2026-10-07-design-editor-media-picker/`. Same pick contract (`onSelect(url, { contentType })`, the caller still `proxied()`s it). `accept` is what each door takes: image or video, vector only for an SVG source. New export on `library/mediaLibrary.js` internally: `getMediaClient()`. Peers: kol-component ≥0.241.0 · kol-theme ≥0.167.0 (the modal's bucket switch and phone cut).

## 0.22.0 — 2026-10-07

`library-reader-for-a-hub-home` (kol-fxr, filed 2026-10-07 on its move to `AppHub`).

- **New: `loadLibrary()`** on the root and `core` entries — the sanitised saved library, read fresh from storage with no provider, validators and migrations included (it is the function `GeneratorLibraryProvider` seeds from). For a Hub Home's SAVED set: `HubHome` evaluates `items: (view) => …` in its own render, and a provider above the shell goes stale beside the editor's own (`Editor.jsx` mounts one; `storage` fires cross-tab only). `apps/editor-hub` is on `AppHub` with it — Home, Settings and the S sheet are the Hub's, its hand-built pages retired.

## 0.21.0 — 2026-10-06

Found walking labs and the randomiser on a phone (2026-10-05).

- **Changed: under 768 a window gets the phone's frame, whatever the pointer.** Sheet or rail was the device's alone (`isMobileDevice()`), so a desktop window narrowed to a phone's width kept the desk frame — labs' two rails as 48px strips either side of the stage, the randomiser's 264px rail beside a 126px stage. `useNarrow()` (`editor/mobile/device.js`, `NARROW_BELOW = 768` — the width kol-shell's `AppShell` folds its own rail at) joins the device test in `LabsView` and `MobileView`. A touch device keeps the sheet at any width, as before; from 768 a mouse gets the rails, as before. Crossing the fold swaps the frame and keeps the layer.
His review of 2026-10-06 (*"what is the user doing in here, he has to start by opening the left modal"*), each decided on the recommendation for review:

- **New: labs opens on an entry card** (`labs/LabsCatalogCard.jsx`) — over the stage, at a desk and on a phone: the catalog's four sections (Effects · Generative · Vector · Composition; Modulation is not a door, its row only opens the params), a section's groups behind it, Back between. The same rows LabsNav publishes to the shell rail, read twice. Gone on a pick, back when the layer goes; `Catalog` in the phone sheet's header reopens it.
- **Changed: an effect asks for its media in a card** (`LabsSourceCard`) — From library · Upload · Camera · Back — where three full-height panes stood across the stage and broke at a half window. The randomiser's picker is the same column of doors.
- **Changed: no params rail on an empty stage at a desk**, and a pick opens it (it folds with the shell rail, which opens closed — first load was two 48px strips).
- **Changed: labs' sheet starts under 1024, not 768** (`LABS_BELOW`): both rails open together and left the stage 240px wide at 768. The randomiser keeps 768.
- **Changed: labs' S opens the editor's shortcuts sheet.** Only the compositor's canvas had ever dispatched it, so labs' S opened its own "Animate any value" card — retired to `_tmp/2026-10-06-labs-shortcuts-card/` (its expression quick-doc went with it). Each chrome now registers itself (`setMountedView`), so a host serving one chrome at `/` still gets that chrome's rows.
- **Changed: the stage's zoom chips are keys** — `+` / `−` step, `0` fits — listed in the sheet under Labs.
- **Changed: labs' sibling chips are the DS strip**, and the Library · Upload · Camera strip left the params (the File tab has every source action). The rail's label column is 112 (96 wrapped ORIGINAL COLOR).
- **Changed: the sheet's grabber drags** — up raises, down lowers, then collapses; a tap still cycles.
- **Fixed: `Colour` → `Color`**- **Changed: labs' rail enters a section** (`railSections="enter"` in `apps/labs` and `apps/editor-hub`); the pickers head the Generate tab only; on touch the ▶ is the footer strip's first cell, not a separate button.
- **Fixed: `Colour` → `Color`** in every schema label and section, the roll cell and the color panel's tab (the ruling; a `Colour` scope stood beside a `Color` one).
- **New: the phone sheet rests at two heights, both tools** (`SheetGrab` · `SHEET_H`, `components/PanelHeader.jsx`, decided on the recommendation for review): half the display, and tall (85%) on a grabber at the sheet's top — a tap cycles them; drag is not wired. Labs' Style tab was four screens of controls in a half sheet.
- **Changed: the randomiser's sheet is one height on every tab, and the stage refits above it.** It was as tall as its tab (332 · 140 · 188 · 236 at 390), so the strip jumped under the thumb and on Generate the sheet covered the bottom third of the stage. It is labs' sheet now; the controls scroll inside it.
- **Changed: under 1024 the editor shows a note in the compositor's place** (`Editor.jsx`, decided on the recommendation for review): its two 320px panels left an 80px stage at 768 and none at 480. The card names the width, offers Labs and the randomiser, and opens the shell anyway on request. The render gate's written allowance for the compositor at 390 is deleted.
- **Fixed: the randomiser's sheet is not behind the source picker.** Effects opens the picker over an empty media layer, and the sheet was already up under the picker's see-through scrim — the picker's Back sat on the sheet's `Add effect` / `Randomize` row. The sheet mounts when the media lands.
- **Fixed: labs' touch transport bar sits under the nav drawer.** It was at `--kol-z-modal`, above the shell's drawer and its scrim, so it stayed drawn across the bottom of an open drawer.
- **Fixed: a host's drawer trigger is light over the randomiser.** The randomiser's ground is black in either theme; in the light theme kol-shell's hamburger was dark ink on it (live fxr too). While the randomiser is mounted the trigger takes `--kol-color-absolute-white` — one rule in `index.lib.css`, keyed on the new `.kol-editor-randomiser` root class.

## 0.20.0 — 2026-10-05

Found rehearsing kol-fxr on today's packages (`apps/editor-hub`, 2026-10-03), and the frame work that followed (`apps/labs` · `apps/generator`, 2026-10-05).

- **⚠ Changed: labs and the generator share one frame** (2026-10-05, the user: "they opposite open, and they dont follow the same structure"). Labs hung its controls off a top bar and a right drawer; the generator rose from the bottom at every width. Now, per device, for both:
  - **On a phone, a sheet along the bottom.** Labs' params rail is the grid's second row — half the display at most, the stage refitting whole above it (the drawer left 126px of a 390 stage). Its top bar and the right drawer are gone; the title row collapses it and a pill bottom-left brings it back. The nav is still the shell's drawer.
  - **At a desk, a rail on the right.** The generator's panel is labs' rail — the same width, the same insets, its first bar on the same y, controls at `sm` — where it was the phone sheet stretched across the window (382px tab cells at 1600). The stage stands beside it.
  - Both wear the same two parts, `PanelHeader` and `PanelPills` (`editor/components/`), lifted out of the generator.
- **Changed: on touch, labs' footer is one row until a tab is opened.** Output's eight controls stood open and would have taken the whole sheet; a tap opens a tab and the same tap closes it.
- **Fixed: the generator's collapsed row fits a phone.** Three `lg` pills are 440px on a 390 screen and Download ran 38px off the edge (live fxr too). The row wraps upward; the pill keeps the bottom line.
- **Fixed: the transport's loop length is visible again.** Its glyph cells went back to squares on the ladder (the 2026-09-02 ruling); at a text cell's padding the two strips squeezed the number to no width — on a phone the bar read "Loop / s".
- Peers: kol-theme ≥0.158.0 — the labs sheet and the transport read the control ladder's tokens (`--kol-ctl-*`).
- **Fixed: labs' and the randomiser's segmented strips are the default look again.** The sync of 0.15.0 set every `SegmentedToggle` to `filled`; in the labs skin that dropped the group shell and the dividers, and the randomiser's roll-scope strip (stateless, so no cell is ever the filled one) drew as bare text. Fourteen strips in `labs/`, `mobile/` and the labs-skin branches of `AutoControls` and `LoopFields`. The editor's inspector keeps `filled`.
- **Fixed: labs' Loops row opens Loops.** Its first page is a nested group, which carries no pick of its own, so the rail row had nothing to run and pressing it did nothing — live fxr has the dead row today. It runs the group's first leaf, like every other row.
- **Fixed: Crop is inside the inspector.** A photo layer's transform cluster (rotate · flip · flip · crop) was 163px in a 140px track, so Crop sat half outside the rail. The four cells share the track.
- **Fixed: labs' touch drawer keeps the `md` rung.** kol-theme 0.158.0's touch rung lifted every control in it to 16 / 22 in a 36px box; values truncated in the 264px drawer and a row fell off the fold. The drawer pins 14 / 18 in 32 for the whole rung, not only its inputs.

## 0.19.0 — 2026-09-30

**Assets thumbnails on the DS parts** (the reuse pass — UI built fresh last night swapped for what the DS already ships).

- The Images grid is `AssetGrid` + media's own grid item `MediaTile` (a preview and a name) — the tile the media library's grid view draws. It was a button grid built here.

## 0.18.0 — 2026-09-30

**Bucket thumbnails, one look for a boolean** (the names audit built — plan-2026-09-29-phase-log-and-showcase-review, second goal).

- **Assets** (editor-chrome-review #12): an **Images** section under Logos — the first store the host's media client lists, its first twelve images; a click inserts a photo layer.
- **⚠ A plain boolean is a switch in every skin** — label left, `ToggleSwitch` right. It was a switch in the labs skin and an Off/On strip with the label above in the editor. The two-cell strip stays only where a parameter's `labels` names the two states (`['Clip', 'Visible']`).
- Picks up icons 0.30.0's redrawn glyphs and kol-component 0.230.0's popover fix.

## 0.17.0 — 2026-09-29

(0.16.1 was never published; its one line is folded in here.)

- **The host's configuration is exported** — `setMediaClient` · `setMediaProxyBase` ·
  `setSettingsStore`. They were `DesignEditor` props only, so a host mounting `LabsView` or
  `MobileView` directly browsed the Kolkrabbi CDN through a `/media/` proxy it never stood up, and a
  picked image rendered empty.
- **The randomiser is two tools.** It opens on Generate · Effects on every device (the chrome doors
  and the chooser heading stay touch-only). Effects picks the input media first, then opens the
  effect sheet on its own; the media is kept while effects are browsed.
- `currentView()` reads the last path segment, so a host that mounts the chromes under a base path
  keeps the labs / randomiser keymaps.
- The frame-name field is `md`, the menu bar's rung — at `sm` it stood 26 beside seven 32px menu triggers.

## 0.16.0 — 2026-09-27

**The inspector, as panes** (plan-2026-09-27-editor-inspector-rebuild — the user's second review,
Affinity as the guide).

- **Three named panes.** Transform (alignment · X/Y · W/H + lock · rotation + rotate/flip ·
  resizing — was Position + Layout with five sub-labels), Appearance, Typography; Canvas's Frame /
  Background and the type panes (Image · Path · Preset · Parameters · Group) are panes too. Full-width
  rules; no sub-labels — the glyphs and their tooltips name the fields.
- **No "TEXT" row.** The header that repeated the selected layer's type is gone; its ⋯ and delete
  moved onto the Inspector / Parameters / Effects row.
- **Typography:** type settings ride the pane header; size is ONE field with its preset chevron
  inside (`Input slotRight`); line height and letter spacing fill their cells; the text-box vertical
  row has text glyphs (kol-icons 0.29.0); inspector glyphs on the ladder's 16.
- **Transport back to fxr's shape:** play | pause and stop | rewind as two strips, the loop field
  filling between; the Transport / Output / File strip is the default segmented look, full width
  (the sync had set it `filled`, which read as bare tabs).
- **Every icon-only control has a tooltip** — the native-title gate's new T2 enforces it here;
  `data-kol-tip` (read by nothing) is gone.
- **Grounds on the opaque ladder** (review #11): `bg-fg-04/08` and `--kol-fg-04/08` grounds, borders
  and dividers are `oq`, step for step.
- **Thin vectors select.** Path and line layers carry an invisible 12-screen-px hit band.
- Peers: kol-component ≥0.227.0 · kol-icons ≥0.29.0 · kol-theme ≥0.154.0.

## 0.15.0 — 2026-09-27

**Back on the design system** (plan-2026-09-27-editor-ds-sync; the editor review's 13 findings).

- **Its copies are gone.** PathNodeOverlay · CropOverlay · XYPad · KeyframeEditor · CurveEditor ·
  InspectorRail · ToolPalette · LayerStack (+ AddLayerButton) · TimelineDock · Canvas · the tab row ·
  the inspector Section are kol-component's now; the editor keeps its store and wiring. The old
  files are in `_tmp/2026-09-27-editor-copies/`.
- **One icon system.** `EditorIcon` and its 59 SVGs are retired; everything is `kol-icons`, with the
  editor-only glyphs folded into v1. Buttons that asked the old loader for names it didn't have
  (`view-list`, `grid`, `arrow-left` …) render again.
- **Transport is the motion pack's.** The Transport tab, the touch ▶ sheet, the collapsed dock's ▶ and
  Space-to-play exist only with the motion pack; `/core` shows no time controls. `TransportBar` is
  rebuilt from KOL parts (rewind · play/pause · stop · loop length).
- **Inspector:** browser tooltips → KOL `Tooltip` (40); constrain proportions is a lock `Button`; the
  line-height / tracking glyphs come off the ladder; text alignment has text-align glyphs and no
  label; type settings moved to the font row; Fill and Stroke sections removed (the colour window
  edits paint); labels that named the obvious (Size, Dimensions, Position, Alignment, Rotation)
  dropped; every segmented toggle is `filled`.
- **Fixed:** the canvas Background now writes through the colour target, so the colour window shows
  the canvas colour (a red canvas read white); the settings drawer closes on its X (kol-icons).


## 0.14.0 — 2026-09-27

The editor split into a core and three layer packs (deconstruction roadmap, kol-ds-ui
`.kol/llm-context/plan-2026-09-27-deconstruction-roadmap.md`). **The root entry is unchanged** —
`import { DesignEditor } from '@kolkrabbi/design-editor'` is still the whole editor, same exports.

- **`@kolkrabbi/design-editor/core`** — the editor with no packs: canvas, document, the vector
  layer types (shape · path · bool · text · group · photo · pattern), the clock, bindings,
  export. About half the full editor's static weight (1.2 MB against 2.2 MB of JS).
- **`/generators` · `/effects` · `/motion`** — each registers one pack through the seam
  (`registerPack`, also exported from `/core`). Import the ones you want before rendering:
  generators = the loop catalog and the `loop`/`misc` layer types; effects = the filter chain
  and the Effects tab; motion = kinetic type and the timeline dock.
- **An absent pack degrades, it does not throw.** Its layer types are not offered, its menu and
  tab are hidden, and a document that already holds its layers renders and exports them as
  nothing.
- **Motion is authoring, not time.** The clock and the bindings stay in the core — every
  generator is a function of time — so `/motion` is kinetic type and the timeline, not playback.
- **`<DesignEditor mediaClient settingsStore>`** — browse a client in kol-media-client's shape
  instead of the Kolkrabbi CDN, and persist the editor's preferences to a host store
  (`{ load() → Promise, save(settings) }`, e.g. a database row keyed by tool). localStorage
  stays the instant boot cache.
- **Kinetic fonts contract, unchanged but now written down:** the host serves
  `/fonts/TG/TGRotVF.ttf`, `TGMalromurRomanVF.ttf`, `TGGullhamrarVF.ttf`.
- `pnpm check:core` walks the core's import graph and fails if it reaches a pack.

## 0.13.0 — 2026-09-04

`editor-chrome-review` findings 8 + 9.

- **The tool row is on the ladder.** It was 36px buttons with 22px glyphs, and
  22 is not a glyph size — it is the smallest PINNED SQUARE (22 · 26 · 32 · 40),
  used as one. The SOLO glyph ladder is 12 · 16 · 20 · 24. Now `md`: a 32px
  square with a 20px glyph read FROM the ladder rather than typed, so box and
  glyph cannot drift apart again. The old comment said the numbers were matched
  to a reference screenshot, which is how a toolbar ends up at a size that exists
  nowhere else in the estate. **A deliberate geometry change**, in the direction
  the user's *"seems a bit big"* points.
- **The frame name is an input at rest.** It rendered as a plain `<span>` and
  only became an `Input` on click, so there was no affordance until you had
  already guessed it was editable — his *"illegal input, not ds I dont think"*
  was the wrong diagnosis (it WAS the DS Input) and the right finding. One
  control now, with `onCommit` carrying the whole contract: commit on blur or
  Enter, restore on Escape, and the draft re-snaps to `value` afterwards so a
  rejected rename falls back to the last good name. Two pieces of state and the
  span/input dance are gone.

## 0.12.0 — 2026-09-04

- **Strokes moved to the opaque ladder** (`editor-chrome-review` finding 2, the
  user's own pass: *"oq-* NOT fg-*"*). 79 `border-fg-*` across 35 files became
  `border-oq-*`, step for step — an alpha border composites twice wherever two
  of them overlap, and the overlap reads heavier than the stroke it is made of.
  `oq` is the same ink at the same stop, flattened onto the surface instead of
  laid over it, so on a plain ground the sweep is invisible and at every panel
  seam it is correct. **Text is untouched** — the rule is about strokes, and ink
  does not overlap itself.
  This became ours when the editor moved into this repo; it was filed as
  "editor-side" when that meant another repo.
- **A stale comment corrected while in there.** `EditorFooter`'s `TOGGLE_FIX`
  claimed `border-fg-04` "never gets generated" because Tailwind does not scan
  node_modules, and named it in app source to force it out. That was never true:
  `.border-fg-*` and `.border-oq-*` are both STATIC rules in kol-theme, not
  Tailwind utilities, so nothing generates them and nothing can fail to. Only
  the arbitrary bracket value (`h-[26px]`) genuinely needs naming, and the
  comment now says so — the old one would have taught the next reader to name
  every ladder class they touched.

## 0.11.0 — 2026-09-04

- **Save As focuses the name field** (kol-fxr, measured on 0.10.0). It routed
  into the dialog and `modal.prompt` was gone — the important half — but focus
  landed on `.kol-overlay-sheet`: `FullscreenOverlay` moves focus on mount, and
  a child's `autoFocus` runs BEFORE the parent effect that robs it, so nothing
  in either file looked wrong. Fixed through the overlay's new `initialFocus`
  (kol-component 0.214.0) rather than a timing hack. The ref rides a wrapper
  around the field, so this file does not depend on whether `Input` forwards a
  ref.
- **Documented, not changed: a duplicate appears at the TOP of the list, not
  beside its original.** `applyDuplicate` inserts it directly after the item it
  copied, which is true of the store and — under the dialog's newest-first sort
  — not of the view. The sort stays: a fresh copy IS the newest thing and is
  selected on creation, so it is never lost, and reordering around a duplicate
  would move every other row to keep one promise about adjacency.

Requires `@kolkrabbi/kol-component` **>=0.214.0**.

## 0.10.0 — 2026-09-04

- **Save As opens the files dialog, not `modal.prompt`** — the half of the
  `FilesDialog` spec 0.9.0 left undone. A prompt asks for a name with no sight
  of the names already taken, which is how three files end up called `test`.
  The dialog grows a "Save current frame" row (`onSaveCurrent`), focused when
  opened that way, and both File surfaces route Save As to it. `buildSpec` is
  returned from `useComposeFile` so the dialog never has to know what a frame is
  made of.

## 0.9.0 — 2026-09-04

**`FilesDialog`** (kol-fxr, `FilesDialog`) — the editor could save, load,
import, export and delete as five unrelated surfaces, none of which was a files
dialog, and could not rename or duplicate at all. Asked for by the user
directly: *"a proper save load import export delete files dialog"*.

- **One list over all four library slots**, `kind` as a filter rather than four
  tabs — the ask was a files dialog, not a slot browser. Newest first.
- **MediaLibrary's twin, composed not built**: `FullscreenOverlay` ·
  `ContentFilters` (search, kind chips, view toggle, N-of-M) · `ContentRow` and
  `ContentCard` at `variant="default"` · `EmptyState`. Both views carry
  `media={false}` — a palette or a type spec has no thumbnail and never will, and
  the dashed MISSING plate is for an asset that FAILED.
- **The write verbs live here**, where MediaLibrary's do not: that organism is
  read-only because a remote bucket write needs credentials a browser-shipped
  package must not carry. This store is `localStorage`, owned by this package
  and already mutated by it on every save.
- **Rename is inline in the row**, not a `modal.prompt` — Enter commits, Esc
  cancels, blur commits. **Duplicate** copies the STORED item, so duplicating
  something you have not loaded copies what is saved rather than what is on
  screen, and the copy lands directly after its original. **Delete** goes
  through the existing `useModal` confirm.
- **`renameItem` / `duplicateItem` on `LibraryProvider`**, where they belong.
  Rename does not route through the slot validator — a rename must not be able to
  fail validation, and must not move `savedAt`. Both transforms are pure and
  exported (`applyRename` / `applyDuplicate`) so they are reachable by a check.
- **`onSaveSettings(name, spec)` — the export filename is no longer hardcoded.**
  Every export anyone ever made was `kol-design-editor.json`, so each one
  overwrote the last in their downloads folder and none said what it was. The
  name is sanitised for the filesystem; an existing caller passing nothing keeps
  the old filename. `spec` exports a STORED item rather than the live frame.
- **Opening a file adopts its identity** — without it the next plain Save wrote
  a second copy instead of overwriting what had just been opened.
- Wired to both File surfaces (topbar menu, rail footer tab) through a small
  external store in `railExtras`' idiom, so neither owns the dialog.

Requires `@kolkrabbi/kol-component` **>=0.212.0** (`ContentFilters
initialFilters`, `media={false}`).
