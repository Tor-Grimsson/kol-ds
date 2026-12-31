# @kolkrabbi/kol-component

## 0.493.0: 2026-12-31

- `MediaLibrary`, `MediaFeature`: a right click on a tile in Grid selects it alone; a double click on a file in Columns opens the quick look.
- `FilesList`: `hold` (`{ over, under }`) keeps the place of rows not drawn; a row whose file, `columns` and verbs are unchanged is not drawn again.
- New: `OverlayRegions`, areas on a canvas that answer a press: `regions [{ d }]`, `over`, `picked`, `onPress`, `onEnter`, `onLeave`.
- New: `OverlayCaret`, a text caret on a canvas: `x`, `y`, `height`. `variant="type"` is a type editor's caret, the guide line with a triangle at each end.
- `SelectionOverlay`: `diagonal` (`down` or `up`) on the corner build, a dashed accent line across the box for a shape kept square while it is drawn.
- `OverlayMark`: `labelSide="left"` puts the `label` on the handle's left.
- `FieldPair`: `align="start"` stands the cells at the row's top and centres `trailing` on a field of the row's `size`, as Figma's auto layout row.
- `pickImage({ file: true })` returns the picked file itself, so a GIF stays a GIF and an SVG an SVG.
- Needs kol-theme 0.324.0 for the type caret's mark colour; without it the mark is the success colour.
- `ToggleGroup` takes `columns` and `groups` `[{ title, options }]`: tiles in rows under titles, with arrow keys across and down.
- New: `useLoadMore`, calls `onMore` once when a list's end is within `near` (200) px of the view.
- BREAKING, change of look: `TransformationsPanel` draws its rows with the rail's own fields, as Position and Layout do: no steppers, the icon inside the field, the buttons joined to their field. Props and callbacks are unchanged.
- BREAKING, change of look: `TypeInfoSelection` is 60 high, as `TypeInfoLetter`. A host that places the boxes by a fixed number moves them.
- `TypeInfoLetter`: `pair`, `kern`, `onKern(n)`, a kern row under the width, shown while `kern` is not null.
- `ButtonGroup columns`: an `iconOnly` button fills its column.
- `SpecList` items take `onPress`; the whole row is pressed.
- `LeftRail file` takes `RailHeader`'s `file` object; a string or a node is the title as before.
- `Badge` takes `iconOnly`, an icon alone in a square, and `dot`, a dot 8 across in its color.
- `AccountMenu` takes `phone`, the picture alone, 40 across, and `groups`, the rows as HomeRail's `accountMenu`.
- `MobileFileRow variant="card"` takes `media`, a node in place of the cover.
- New export: `FieldError`, the line under a field that failed.

## 0.492.0: 2026-12-31

- `ConstructionFrameLine anchor="start"`: its `label` starts 8 past the line's end, level with it, as for a line over one letter. Unset, the words end 12 before the line's end and over it, as before.

## 0.491.0: 2026-12-31

- BREAKING, change of look: `LeftRail`'s Layers rows run the rail's whole width with 8 inside, as its `list` already did. Pages rows stay 8 in from each edge. An app's own rules on `[data-rail-section="Pages"]` and `[data-rail-section="Layers"]` come out.
- BREAKING, change of look: `CanvasFrame`'s fill ends one screen pixel inside the frame, so it never shows as a line past a picture that ends a part of a pixel short. A host that scales the frame sets `--kol-canvas-zoom` to its zoom. An app's own `clip-path` on `[data-canvas-frame]` comes out.
- New: `PointReadout`, the values over a finger or a pointer: `at { x, y }`, `rows [[name, value]]`, `gap`, `edge`. It stays whole inside the screen.
- New export: `OverlayTag`, the accent chip beside a point on a canvas: `x`, `y`, `gap`.
- `OverlayMark`: `label`, a name beside the SVG shape, 12 right and 10 over its centre, 11 high at any zoom, in the text colour of its place.
- `ConstructionFrameLine`: `label`, words at the line's end in the line's colour; `at` places them for a line given as `d`.
- `RailTweaks`: `line={false}` leaves out the line over each section.
- `MediaFeature`, `MediaLibrary`: `insertLabel` (`Insert`) and `insertIcon` (`plus`) name the menu's Insert row.
- Fix: the Insert row called the browser's `window.close`. It closes the menu alone.
- Fix: a right click on a file in Media highlights that file, in the columns, the list and the grid.
- `HomeRail`: a row's `count` is hidden while its `action` button shows.

## 0.490.0: 2026-12-31

- BREAKING, change of look: `RailPaintField` draws the hex row. A paint that is not a colour (a picture, a gradient, a pattern, a shader) is `ColorInputRow variant="joined"` with `paint`: the same field, height, line and opacity cell as a hex. It takes `opacity`, `onOpacity`, `selected`, `onSelect` and `grip`; with no opacity there is no cell and no line. Its other props are as before.
- `ColorInputRow variant="joined"`: `paint={{ name, swatch, kind?, row? }}`. The name stands where the hex does and is pressed (`onSwatch`); `lit` rings the field.

## 0.489.0: 2026-12-31

- New: `OverlayName`, the name over a box on a canvas: `name`, `picked`, `placeholder`, `onRename(text)`, `x`, `y`, `scale`. In the accent while picked; a double click renames it; one size on the screen at any zoom.
- Change of look: the rail head's place chip has no fill at rest. Needs kol-theme 0.322.0.

## 0.488.0: 2026-12-31

- `LeftRail`: `onPlace`. With it, `place` is a small chip that is pressed: 16 high, 4 at each side, 4 px corners, the rail's small text, its words under the title's. `RailHeader file` takes the same as `file.onPlace`. Needs kol-theme 0.321.0.

## 0.487.0: 2026-12-31

- BREAKING, change of look: `FilesList`'s row star is `Toggle variant="boxed"`. Starred is solid yellow in its box; not starred shows nothing at rest and the outline star on hover or focus.
- Change of look: `AboutButton` opens its card under the button, at its right edge, on the floating surface. `about.still` adds the word "still".
- `LeftRail`: the head button says "Undock". `RailPill`'s button says "Dock".
- New: `Rating`, five stars, `value` 0 to 5; `RatingFlag`, `'pick'`, `'reject'` or none; `ColorLabel`, red, yellow, green, blue, purple or none. Each takes `onChange`, `quiet`, `readOnly` and `disabled`. `useRatingKeys({ onRating, onFlag, onLabel, enabled })` gives the keys: 0 to 5, P, U, X, 6 to 9.
- New: `LightPad`, a light to drag round a corner: `angle`, `strength`, `onChange({ angle, strength })`. Without `strength` it sets an angle only.
- New: `RowPickGroup`, one pick and one grip over the rows inside it: `selected`, `onSelect`, `grip`.
- `ControlGroup`: `variant="joined"` draws the slider and its number as one field; `suffix`.
- `LabeledControl`: `readout`, a value that is read, in three columns (name, value, `hint`); `sentence`, a sentence with its `description` on the same line and the control at the end.
- `FileRow`: `flush`, no wash, the picture on the section's edge.
- `Toggle`: `variant="boxed"`.
- `ContentCard` with `file`: `foot`, `coverRatio`, `inset`.
- Needs kol-icons 0.91.0.

## 0.486.0: 2026-12-31

- New: `MediaFeature`, media as a place inside another app. The explorer in the host's frame, with no title of its own. It keeps the picked bucket and each bucket's settings in localStorage under `storageKey`. Props: `client`, `storageKey`, `defaults`, `prefix`, `onPrefix`, `onOpenSettings`, `settingsKey`, `title`; the rest goes to `MediaLibrary`.
- New: `mediaPage({ client, ...props })`, `MediaFeature` as a host's page: `{ id, icon, label, path, element }`.
- New: `useMediaFeatureSettings(storageKey, { defaults })` gives `{ bucket, setBucket, settings, setSettings, reset }`, for a host that shows the rows in its own Settings with `mediaSettingsSections`.
- `MediaLibrary`: `framed` draws no title at any width; `searchKey` (`'mod+k'`), null leaves Command K to the host.
- Fix: the explorer's view keys no longer call an old `onViewChange`.
- `mediaSettingsSections`: the View row (Off, Grid, List) is gone. Nothing read it.

## 0.485.0: 2026-12-31

- BREAKING, change of look: a docked `Rail` draws its foot: a 1 px line, 12 over and under, 16 left, 8 right. A foot wrapper of your own now shows two lines: take it out. `RailRecipe` gains the line over its status bar.
- Fix: a submenu row in `MenuList` and `MenuItem` stays open on a mouse click after hover. A tap still opens and closes it.
- `ControlSlider`: `track` paints the track, a colour or a gradient.
- `SelectionOverlay` and `PathNodeOverlay`: `dashed`. The area box is dashed; with `drawing`, the line out to the cursor is dashed and the placed segments stay solid.
- New: `DropZone`, a frame and a label over its children while files are held over it. Other drags show nothing.
- `CanvasFrame`: `guides={false}`; on `CanvasEditor` it is `frameGuides={false}`.
- `FieldPair`: `columns="own"`, passed through `ColorInputRow` `joined` and `RailPaintField`.
- `TabsRow` `fill`: a tab never shrinks under its word, and its least side space is 2.
- `LabeledControlSection`: `line={false}`. `PopoverEffect`: `footBleed`.
- `LeftRail`: `footer`, a section's `defaultOpen`, and a host's `list` takes the full width.
- New: `TypeInfoNib` (`width`, `height`, `angle`, `numbers`, `children`).
- `ModalDialog`: `line`; `place` applies when the window opens later; the head drags by finger.
- On mobile: `WindowFrame` and `WindowLayerEffects` are one column, and a `PopoverPanel` with `anchor` or `variant="window"` stands at the foot.
- `TimelineDock`: `layers` takes `transport={false}`.
- `StepList`: its rows stand 8 in inside a phone body.
- `MobileFileRow` takes its type from the phone tokens.

## 0.484.0: 2026-12-31

- Fix: `ColorInputRow` `joined` shows all six characters of the hex in a field 128 wide or more, as beside an eye, a minus and a diamond in a 240 rail. Where room is short the percent gives way, from 56 to 50. This replaces 0.483.0's `narrow`, which is gone.
- Fix: `RailTweaks`: a `color` with `opacity`, or a `gradient`, with a keyframe diamond has its label over it where the row is too narrow for both, as in a 240 rail.
- `RailPosition`: `flippable={false}` leaves out the flips, and with `rotatable={false}` the whole row. `children` stand under the fields.

## 0.483.0: 2026-12-31

- Fix: `RailTweaks` shows all six characters of a colour's hex beside its percent in a 240 rail. The percent is 48 wide, as in `PickerFill`'s list of stops; it was 56.
- Fix: `RailTweaks` keeps the handles of a `gradient` inside the row. The bar starts and ends 12 in.
- `ColorInputRow` `joined`: `narrow`, those widths for a row beside a label.

## 0.482.0: 2026-12-31

- `RailPosition`, `RailSizeRow`, `RailLayout`: a value of `null` (`x`, `y`, `rotation`, `w`, `h`) reads Mixed, and a new value can be typed over it. It read 0.
- `RailAppearance`: with `radius` or one of `radii` `null`, the single corner fields read Mixed too. They read 0.

## 0.481.0: 2026-12-31

- `PickerFill`: with one entry in the gradient's `kinds` there is no type menu.
- `RailTweaks`: three or four options whose names do not fit side by side are a select, so no name is cut.
- `RailPosition`, `RailLayout`, `RailSizeRow`, `RailAppearance`: `ends`, a node at a field's end by the field's name, such as a keyframe diamond. `{ x, y, rotation }`, `{ w, h }` and `{ opacity, radius, radii }`, `radii` a list of four.
- `PopoverEffect`: `onName`, a press on the name calls it and no menu opens.
- `PickerFill`: Shader's icon is `paint-shader`. It needs the kol-icons released with it.

## 0.480.0: 2026-12-31

- `Output` (new): a box with a picture in it. An image, a canvas, a drawn canvas or any node; `aspect`, `ground`, a head, a caption, pressed and picked, `floating`, `points`, `pageWidth`.
- `WindowFrame`: `output` draws the right column from data, with `Output`. `steps` takes icons and groups, and `search` and `onSearch` put a field over them. With no `output` and no `aside` there is no column, and with no `footer` no foot. `aside` still works.
- `LabeledControlSection`: `variant="window"`, a section of a window's content.
- `WindowGenerator`, `MotionWindow`, `WindowColorModes`, `WindowExport`, `WindowExportFrame`: the preview column is `WindowFrame`'s. Same props. The preview's `data-*` hooks are gone but `data-export-size` and `data-render-line`.
- `TabsRow` `choice` has no padding or gap. `DeckSections` drops its own copy of that look.
- `Menu`: `tickVariant` (`end`, `start`, `checkbox`), `foot`, and `mark` on a row. `MenuSelect`: `chevron`, `showTicked`. `MenuDropdown`: `mark` on an option, and headings in a free list.
- `Bezier`: `controls={false}` leaves the box alone. `KineticPanel` draws its path pad with it. Change of look: the pad's points and line are Bezier's. Double click adds a point; Alt and click removes one.
- `ColorInputRow`, `FieldPair`: `selected`, `onSelect`, `grip`.
- `CanvasFrame`: the layer scales in the same paint as its frame.
- `RailTweaks`: editors `shape`, `picture` and `point`; `dots`, `locks` with `onLock`, `resets`, `onUpload`, `onLibrary`. `enum` options may be `{ value, label }`.
- `RailHeader`: `file` draws an open file's name with its menu, and when it was saved. `TypeScreenChrome` uses it.
- `Tree`: `groups` and `dragType` draw a list of things to press or drag.
- `AssetGrid`: `tiles`, `value`, `onPick`, `aspect` and `nameWrap` draw tiles to pick. `LineSwellSettings`, `WindowLineSwell` and `WindowAssets` use it.
- `SelectionOverlay`: `variant` `area`, `distance` (with `to`) and `snap`. `PathNodeOverlay`: `layers`, `pointMark`, `handleMark`, `drawing`.
- Exported: `OffOn`, `AboutButton`, `RollScopes`, `FieldRange`, `useMarquee`.
- `Output` takes `canvasAttrs`, attributes for your canvas itself; `aspect="auto"`, the picture's own shape; and `ground="field"`.
- `ContentMedia`, `MediaTile`, `FolderCard`, `ContentCard` and `WindowNewSlide` draw their pictures with `Output`. Same props. A `media` node taller than a record card's cover is clipped.
- `OverlayMark` (new): one drawing for every canvas handle, round, square or diamond. `PathNodeOverlay`, `OverlayShapeHandles`, `SelectionOverlay`, `ObjectControlGradient`, `Bezier` and the mesh and freeform points draw it. Change of look: a gradient's dots are 10 px with an accent edge and keep their size under zoom; Bezier's smooth points are round, corners square, handle ends diamond.
- `ObjectControlGradient`: `kind="ring"` (`ring`, `onRing`: a centre, a radius and an angle) and `kind="point"` (`point`, `onPoint`), a tag with name and value on a held or hovered handle, `scale`.
- `PathNodeOverlay`: a box dragged from an empty place picks points, a frame stands round the picked, many points across `layers`, and `onPicked` hands out `{ points, x, y, mode, onX, onY, onMode }`. Without `engine` a point's `mode` is followed, and keys ignore typing in a field.
- `RailTweaks`: `tabs` over its sections, a keyframe diamond at a row's end (`keyframes`, `onKeyframe`), a `transform` editor, `bare`. Change of look: three or four options are a choice, more are a filled select, never an outlined dropdown. A bound row keeps its control. A range that crosses 0 fills from 0.
- `PickerFill`: the kind Shader (`shader`), its rows drawn from a settings list.
- `AssetGrid`: `search`, a `group` on a tile for headings, and `before` with `after` for a split tile. `RailTweaks`' shape picker uses it.
- `ControlSlider`: `fillFrom`.
- `Bezier`: `variant="spring"` draws a spring from one bounce value. `springAt` is exported.
- `RailTweaks`: a `gradient` editor for a list of stops, and a `color` with `opacity: true` holds `{ color, opacity }`.

## 0.479.0: 2026-12-31

- `GrowthLineStage` is `LoaderGrowth`: the app loader's growing line, the same props. The old name resolves for one release.
- `KineticPanel`: each row of the Elements list is a `FileRow`. Same callbacks. With one element the delete button is not drawn.

## 0.478.0: 2026-12-31

- `SelectionOverlay` `variant="corners"`: with no rotation the line and the four squares land on whole device pixels at any zoom and pan.
- `SelectionOverlay` `variant="corners"`: `radius` draws four round corner radius handles (`data-handle="RAD-NW"`, `RAD-NE`, `RAD-SE`, `RAD-SW`); `radiusActive` draws the `Radius 10` chip and the rounded outline. The drag is the host's.

## 0.477.0: 2026-12-30

- `Schedule` takes `onEvent`: `(event) => void`. Set, every event in all four views is a button, and so are its rows under the week. A press hands back the event as you gave it and does not call `onSelect`.
- `Schedule`'s events may carry an `id`; it is handed back untouched. `href` on an event is not read.
- `WindowNew`: `name`, `onName`, `nameLabel` and `nameError` draw a name field over the size fields; Create is off while the name is empty or in error, and `onCreate` gets `name`.
- `WindowNew`: `multiple`, `picked` and `onPicked` let a press on a tile add it or take it away; Width, Height and swap are not drawn, a double press does not create, Create is off with no tile picked, and `onCreate` gets `sizes: [{ id, name, w, h }]` in place of `w` and `h`.
- `ChassisEditor`: `resizable` now works with `docked`. The frame wraps `left` in `RailResize token="kol-kolbox-rail-left"` and `right` in `RailResize token="kol-kolbox-rail-right"`. The default stays `false`, a rail handed over already in a `RailResize` is not wrapped again, and a phone has no edge.
- `ChassisEditor`: the docked canvas sets `--kol-canvas-dock`, the height the `toolbar` covers at its foot (60: the bar's 48 and the 12 under it), and `0px` with no `toolbar` and on a phone. Fit a picture with `pb-(--kol-canvas-dock)`. The `canvasFooter` is not in the token.
- `SettingsSections` inside a docked `Rail` warns in dev.
- `LeftRail`: a `layers` row also takes `visible`, `onToggleVisible`, `locked`, `onToggleLock`, `onRename` and `onToggle`. With any of them the row is a `LayerRow`; with none it is drawn as before.
- `LeftRail`: `layers` or `list` given beside `sections` draws the Layers section after them. With `sections` alone nothing changes.
- `FilesList` draws its rows with `FileRow`, the row `Files` draws. `FileRow`: `lead`, drawn `columns` with `phone` and `className`, `tracks`, `actions`, `onOpen`, `tree`; `TreeRow`: size `xl`, 48 high. A row's text no longer selects.
- `TabsRow`: a chip tab with an `href` is a link (`linkComponent` for a router's Link), so a command-click or a middle click opens it in a new tab.
- CHANGE OF LOOK: `CodeCell` is on `CodeBlock`'s surface: its ground, its 1px line, its corner, its padding and its number column. New prop `size` (`sm` or `md`).
- `Rail`: a `resizable` rail no longer clips its grip.
- `FilesList` (new name of `FileTable`): the same part, the same props. `FileTable` and Table's `variant="files"` resolve for one release.
- `ChassisEditor` (new name of `EditorShell`) and `CmsCollection` (new name of `CollectionTable`): the same parts, the same props. The old names resolve for one release.
- BREAKING: `ProsePreview` and `SectionCardItem` are gone. Nothing imported them.
- `FileRow`: the folder the picked file is in takes the row fill.

## 0.476.0: 2026-12-29

- `Table` to the references (shadcn's Table and Data Table in `ref-des-tols`, frames `25:58178` and `25:73563`).
- A column takes `align: 'right'`: its head and its cells end on the same edge.
- `selected` lights the rows you name as picked and sets `aria-selected`.
- `captionSide="bottom"` shows the caption under the table.
- `toolbar` and `foot` put a row over the table and a row under it. `selection` and `onSelection` add a checkbox column, `hidden` leaves columns out, and a column of `type: 'actions'` draws a menu at the end of each row.
- CHANGE OF LOOK: see kol-theme 0.316.0. Needs it.

## 0.475.1: 2026-12-29

- A second press on the button that opened a menu closes it, also when the menu stands at the pointer.
- `MenuTrigger` with a chevron, and the Zoom dropdown, have no open state. Only the chevron turns.
- Needs kol-theme 0.315.1.

## 0.475.0: 2026-12-29

- `PhoneRail`, `PhoneWindowRail`, `PhoneWindow` and `PhoneTitleBar` moved here from kol-shell, which still exports them. `PhoneRail` takes `modal`.
- BREAKING: `Rail`'s form with a grabber is gone, `WindowFrame` uses `PhoneRail` on mobile. A rail from the foot slides up when it opens and down when it closes.
- CHANGE OF LOOK: on mobile `ButtonGroup`, `ToggleGroup` and the split button follow the mobile sizes. A wide `ToggleGroup` has the same space round every word, and stacked buttons stand 12 apart.
- One menu is open at a time: opening another closes the first. `stayOpen` is left out of it.
- `MediaLibrary` takes `mobilePage`: on mobile it hands its buckets, search, list row and content to the app's page.
- Needs kol-theme 0.315.0 and kol-icons 0.88.0.

## 0.474.0: 2026-12-29

- BREAKING: `useGrabEdge` is gone, with `GRAB_COLUMN`, `ResizableHandle`'s `grab`, and `GRAB`'s `near`, `sleep`, `stick`, `range` and `travel`. The grip needs no script.
- BREAKING: `Schedule`'s `nowLabel` is gone, the line carries the time. With `onSelect` a day's head is the button in the week, not its whole column. A calendar with one view draws today without `today` set.
- CHANGE OF LOOK: `Schedule` is one rounded card with its bar in it. Week and Day are an hour grid with an all-day row over it, a line at the time now, and overlapping events side by side. Month has a line between days and weeks.
- `Schedule` takes `page`: the page's ground and margins come with it. It draws the line at the real time when `now` is unset and today is the real day.
- `A4Page` (new): one sheet of A4 paper, 794 by 1123, with its shadow.
- `A4Canvas` (new): the ground the pages lie on, with drag, scroll and zoom. `a4Fit` and `A4` (new) are its fit and the sheet's measures.
- `A4Pages` draws its sheets with `A4Page`, and breaks at the same lines at any zoom.
- CHANGE OF LOOK: `LayerRow`: the picked row is on the selected fill, and it and the rows under it are one block, round at all four corners.
- `LayerStack`: a group and the Group button draw `square-dashed`. Every row under a picked one is tinted, at any depth, and rows stand 8 apart (4 before).
- `NavRow` and `NavGroup`: the chevron of a row with rows under it is `--kol-oq-64`.
- A window's rail on an upright tablet comes from the foot, the screen's width.
- Needs kol-icons 0.87.0 and kol-theme 0.314.0.

## 0.473.0: 2026-12-29

- BREAKING: `MobileAnnouncementCard`, `markdownToHtml` and `inlineToHtml` are gone. Draw markdown with kol-framework's `MarkdownBody`.
- `useMobile` and `MOBILE_QUERY` (new): a window under 768, or a tablet held upright. The parts that changed at 768 follow it.
- `registerMarkdownPreview` and `markdownPreview` (new): `KindPreview` draws markdown with `MarkdownBody`, handed over when kol-framework loads.
- `FilledTriggers` (new): a provider that gives the menu buttons inside it a fill. `MenuFilter`, `MenuMore` and `DatePicker` take `filled`.
- `Card` takes `mediaLeft`, the picture at the left.
- `WindowExport` on mobile opens in the rail, with the extension inside the name field.
- `ButtonSplit` and the type screen's chrome take `onRename`: a press on the name edits it.
- `LeftRail`'s Minimize UI is called Dock / undock.
- `EXT_KINDS` (new): the file extensions and their kinds.
- Needs kol-theme 0.313.0.

## 0.472.0: 2026-12-29

- `CommandOverlay` under 768 is a full page: a close button beside the field, rows 44 high, All results and Expand all as buttons at the foot, no key legend.
- A rail `LabeledControlSection` under 768 keeps the 16 margin on both sides; its rows and end buttons ran to 382 of 390.
- `HomeRail` under 768 keeps the same margin.
- `ControlSlider` in a phone screen drags slower off the track by mouse and pen as well as by finger; it took a finger on a touch screen only. The desk is unchanged.
- `StepList variant="rail"` in a section starts on the 16 margin under 768, with the section's fix above.
- Needs kol-theme 0.312.0.

## 0.471.0: 2026-12-29

- `MediaLibrary` on a phone: the title has a row of its own, the breadcrumb line is gone, and its menus and settings are the phone's. Its choice of every bucket is written with a comma.
- `MediaLibrary` takes `titled`; `false` leaves the title to the page around it, on a phone.
- `Schedule` on a phone: Today and the views have a row of their own and stay inside the page.
- `ControlGroup`: the `xs` number box shows `100%` whole. It is 68 wide on a phone.
- `Figure`: a picture has no border. `ModalHeader`: the avatar is 24, was 20.
- Needs kol-theme 0.311.0.

## 0.470.0: 2026-12-28

- `HomeRail`: an `account` with no `accountMenu` draws its picture and name alone. It was a button with a chevron that opened an empty menu.
- `FileTable` takes `columns` (`{ accessor, header, width, phone, sortable, render }`): it draws exactly those, in that order. `name`, `modified`, `created`, `active` and `size` bring their own header and drawing, so `{ accessor: 'created' }` is enough.
- `FileTable` takes `onSort(accessor)`: a sortable head is a button. The five known columns are sortable, your own with `sortable`.
- `FileTable`: Active in file draws `file.active`, a time. An empty value draws a dash, where it was blank.
- `useFloating` takes `resize`: `'grip'` (as before, the default), `'edges'`, `'both'` or `false`. It returns `edges` beside `grip`; each is null where it does not resize. With the edges, `box` has `width` and `height` from the first resize, and both are remembered.
- `useFloating` takes `handles`, `hit`, `aspect`, `aspectKey`, `minWidth`, `minHeight`, `maxWidth`, `maxHeight`, `onResize(box)` and `onResizeEnd(box)`.
- `FloatingEdges` (new): the edges and corners you drag to resize, nothing drawn, `<FloatingEdges {...edges} />`.
- `FloatingGrip` takes `variant`: `boxed` (as before), `bare` or `corner`.

## 0.469.0: 2026-12-28

- `NavRail preset="app"`: its row is `NavRow size="md"`, 32 high with a 16 icon, the word in sentence case and the whole row lit. The mark and the icons stand on the folded rail's centre line; open, the name and every word start at one x.
- `NavRail preset="app"` has a button at its head that opens and folds it, beside the drag strip and the `\` key, and comes back as it was left (`kol-rail-open` in local storage). `defaultOpen` sets the first visit.
- `NavRail preset="app"` takes `groups` (`[{ label, items, content }]`), a quiet label over its rows or over any node, and `account` (`{ name, detail, src, initial, items }`), the account and its menu at the foot.
- `NavRail preset="app"`: a row with `sub` is a `NavGroup`, its pages 28 high under a thin line.
- `AccountMenu` takes `detail`, a second line under the name.
- `NavGroup` takes `selected`.
- `NavRail preset="app"`: a row takes `count` and `trailing`, at its right end. A row with `sub` takes `count` only.
- `Tree` takes `guides`, a thin line down each open folder's step. In a group of the `app` rail it has no padding of its own.
- `MediaLibrary`: the preview has the favourite star at the end of the name's row and a Tags row under the facts, for a file and a folder. Tags are added in Get Info and the context menu, as before.
- `ColumnBrowser` takes `renderAction(file)`, a node at the end of the preview's name row, and `moreFacts(file)`, `[label, value]` rows after its facts.
- `Progress`: the caption is 10 on a phone too, where it drew at 14.
- Needs the kol-theme release after 0.309.0.
- BREAKING: `tone="grey"` and `tone="faint"` are gone from every control. Write `tone="primary"`, which both drew; on a Button, `variant="primary"`.
- BREAKING: `IconFrame` has no `variant="grey"`. Write `variant="primary"`.

## 0.468.0: 2026-12-27

- `CodeBlock`: folded code fades out toward its foot, with Show more over the fade, and a press slides it open.
- `CodeBlock` takes a number in `fold`, the lines it folds at, and `foldLabel`, the button's name; with `foldLabel` the code opens once and stays open. A number folds beside `maxHeight` too, which is then the height it opens to.
- `SearchPopover`'s filter rows take `onPick`: a press runs it and the field keeps the focus, in place of opening a menu.
- `useSearch` takes `live`, for results that stand under the field: they follow the typing, a filter picked in the panel works at once, and the address is written when the typing rests.
- `ToggleGroup` takes `variant="segmented"`: one lined well, the one that is on a raised chip, every option an equal share of the width. Needs the kol-theme release after 0.308.0.
- No em dash in any text it draws: a colon, a comma or two sentences stand in its place. An empty cell in `Table` and `CollectionTable`, a read-only `FieldRow` with no value and `Kanban`'s default `empty` read None. In the file views a missing date reads No date, a missing type Unknown, and a folder's size is blank.

## 0.467.0: 2026-12-27

- `RailSwitcher`: a row's focus ring is drawn round its tile, all four sides, where it was cut at the switcher's edges.
- `RailRack` takes its sections as children: `RailRackView` and `RailRackPresets` (new), `PatchTable`, or your own, in your order. With none it draws the same three as before.
- `PatchTable` takes `onAdding`, and then draws its whole section, the title and the plus. Without it, the rows alone as before.
- `RailModules` takes the Edit view's sections as children: `RailModulesCase` and `RailModulesParked` (new), or your own.
- `RailFile` takes its sections as children: `RailFileInfo`, `RailFileImages` and `RailFileDetails` (new), or your own. Name, Tags and Note take edits only with their handler.
- A cable row in `PatchTable` and a module row in `RailModules` draw no hover: only the button at the right is pressed. The Remove cable tooltip opens above.
- `useFloating` (from kol-hardware, which still exports it) moves a part by a drag and resizes it. It takes `corner`, `width`, `inside` and `storageKey`, and also returns `grip` and `dragged()`.
- `FloatingGrip` (new): the corner you drag to resize, `<FloatingGrip {...grip} />`.
- `FpsChip` moves by a drag and takes `corner` and `storageKey`. It stands in the nearest positioned parent, no longer in the window, so a right Rail is not covered: give its canvas a position if it has none.
- `LabeledControl variant="panel"` sets its word `--kol-hw-word-gap-box` (4) from the control when `gap` is unset, where it touched. Needs kol-theme 0.308.0.

## 0.466.0: 2026-12-26

- `NavGroup` (new): a Rail's row with rows under it, the arrow at its right end. `RailSchema` draws its tables with it.
- `TreeRow` in a Rail's section keeps its arrow 8 before the icon; it no longer hangs in the gutter.
- `EditorShell` binds `[` and `]` to its left and right rail and remembers the two states (`railKeys`, `leftHidden`, `onLeftHidden`, `rightHidden`, `onRightHidden`). A caller with its own copy of the keys keeps working: the frame yields to it.
- `useRailKeys` takes `left` and `right` keys with `onLeft` and `onRight`; `EDITOR_RAIL_KEYS` is exported.
- `Tooltip` takes `anchor`, a function giving the box it stands at when the trigger's own is not it.
- `SpecList`'s type moved into the theme. Needs kol-theme 0.307.0.
- `TabsRow` takes `variant="cell"`: filled cells sharing the width, each an icon over its word, the lit one on the ground behind the row, with no underline. Arrow keys move between them.
- `Avatar` takes `square`: a square with the field's corners, for beside a box of its height (a clock).
- `TabsRow variant="cell"` draws its icon at 24.
- `TabsDocument` takes `size="32"`, as tall as a medium control.
- `TabsRow variant="cell"`: the unlit cells are on `--kol-surface-primary`, darker than the ground behind the row; the lit cell stays on that ground.
- `Text` (new): a line of words in one of KOL's text styles, `variant` (title, body, label, row, help, value, meta, mono) and `ink` (emphasis, scream, strong, body, meta, quiet), with `as` for the element.
- `CardSection` (new): one section of a home page in a box, `title`, `action` and what it holds.
- `RailFile` takes a file's pictures: `images`, `cover` and `back` on the file, with `onImages(next)`, `onCover(src)` and `onBack(src)`. The Cover row is drawn only with `onCover`.
- `RailModules` takes `tabs`, the views to show, and `draggable`: a Library row drags onto your canvas, its type under the exported `MODULE_DRAG`.
- `PatchTable` is exported: a rack's cables as rows, with `adding` the fields for a new one. `RailRack` draws the same part.
- `EditorShell docked` takes `canvasBg`, a ground of your own in place of `--kol-ui-canvas`.

## 0.465.0: 2026-12-25

- BREAKING: 27 parts are gone, unused or already drawn by another part: `Chip`, `CompareGrid`, `CurveOverlay`, `Dropdown` (with the `./molecules/Dropdown` path), `ErrorBoundary`, `ExitPreview`, `FileQuickLook`, `GalleryCarousel`, `Graphic`, `IconToggle`, `Label`, `LiveDot`, `MediaTileGallery`, `PopoverStroke`, `ResizeHandle`, `SectionCards`, `SectionCta`, `SectionFaq`, `SectionHeader`, `SectionNewsletter`, `Slider`, `SpectrumControls`, `SpectrumGrid`, `StrokePanel`, `ToolRailSlot`, `TunerScreenChrome` and `ViewToggle`. What to write instead of each is in `docs/operations/01-release/04-retirements.md`.
- BREAKING: 26 parts are a prop of another part now: the four `Calendar*` views, `ColorPickerPopover`, `PopoverPaint`, `PopoverSolid`, `ConstructionGuide`, `EmblaNav`, `Header`, `ImageBlock`, `VideoBlock`, `MenuDivider`, `MobileEmptyState`, `MobileFileCard`, `OverlayGradientHandles`, `PanelShell`, `RailActions`, `RailHeadAct`, `RailTabs`, `SettingsChipRow`, `SettingsDisclosure`, `SwatchControls`, `TooltipMobile`, `VideoTile` and `WindowPane`. The same page has the prop for each.
- BREAKING: `FieldRow`, `MediaLibraryExplorer`, `MenuHead`, `MenuLabel`, `MenuScroll` and `SearchPopover` are no longer exported; the part that draws each one is.
- PickerFill takes `variant="hex"`, the colour in and out as one string, `variant="swatches"`, a grid of your own colours, and `kinds="all"`.
- Figure takes `media`, a video in its frame. AudioTile takes `media="video"`.
- ModalHeader takes `variant="settings"` and PopoverPanel `variant="window"`.
- EmptyState takes `size="phone"` and `"phone-sm"`, MobileFileRow `variant="card"`, Collapsible `size="sm"` and SettingsMulti `variant="chips"`.
- Carousel takes `nav`, your own arrows. SwatchStack takes children beside its chips. ConstructionFrameLine takes `guide` and OverlayShapeHandles `lines`.
- Needs kol-framework 0.92.0, kol-shell 0.181.0, kol-dashboards 0.28.0, kol-content 0.21.0 and kol-folio 0.19.0 beside it, where you use them: the ones before import a name that left.

## 0.464.0: 2026-12-25

- `ZoomBar` (new): the canvas zoom, a step down, a field to type a percent and a step up, with `actions` at the far end. `value` 1 is 100%.
- BREAKING: TabsRow's `stacked` variant is gone, with `placement`, `shape`, `collapsed`, `onExpand`, `trailing` and the phone pill's props, and the `TABBAR_*`, `tabbarPillWidth` and `tabbarPillSlot` exports. A phone's places are kol-shell's `PhoneNav`.
- MediaLibrary's phone tabs look the same and are its own.

## 0.463.0: 2026-12-25

- BREAKING: `VariantsControl` is gone. A demo page draws its variants as ToggleGroup rows at the top of the page.
- BREAKING: `MenuFloat` and `MenuFloatRows` are gone; use `MenuList`, in a `MenuPanel` or a `Menu`. `actions` and `items` are `items`, `onPress` is `onClick`, `sub` is `items`, and `title` is a first row `{ heading }`.
- MenuList and Menu take `beside`: `true` (the default) opens a row's next level beside it, `false` opens it in place of the rows, under a row that goes back. ArrowLeft goes back too.
- A MenuList row takes `avatar`: a picture's address, initials or a node, in place of its icon.
- A MenuList row's named icon takes its size from the theme's `--kol-menu-glyph`, 16 when it is not set.
- Menu takes `motion`, the list's enter and leave. A Menu opened from inside `data-density="phone"` takes the phone's sizes. Rows 44 high need kol-theme 0.305.0.

## 0.462.1: 2026-12-21

- WindowNew: a kind with `transparent: false` hides Transparent background, and its `onCreate` gets `transparent: false` (ticket WindowNewPerKind).

## 0.462.0: 2026-12-21

- WindowNew (new, from kol-fxr): the New file window, sizes in groups with a search, the user's own presets, width and height, and a transparent toggle.
- Rail: `backdrop="dim"` darkens the page instead of blurring it.
- Resizable (new): `ResizableGroup`, `ResizablePanel` and `ResizableHandle`, panels in percent with a line between them to drag or key (arrows, Shift, Home, End), a grip with `withHandle`, groups nest. Outside a group `ResizableHandle` is the edge line that reports pixels; `ResizeHandle` is its old name, which draws the same and warns once.
- ColumnBrowser drags with ResizableHandle.
- Rail: the `resizable` grip is ResizableHandle, focusable with the arrows (16 px, Shift 64) and Enter to close; `snapClose` closes it when let go that far under `minSize`; `storageKey` keeps the width in the browser.

## 0.461.0: 2026-12-21

- EffectSourceCard takes `onApp(layerId, row)`: a first row, From the app, for the host's own pictures (kol-fxr plan 115).
- ColorInputRow opens its picker at its field, not at the Rail's edge.
- Popover: a window beside its field moves up to fit whole, and an `over` popover may touch the screen's left edge.
- PopoverEffect no longer caps its height.

## 0.460.0: 2026-12-21

- BREAKING: five second names leave the exports; the parts stay. `BezierPathEditor` is `Bezier`, `ColorPicker` is `PickerFill` (`PopoverPaint` keeps its own default of every fill beside your button), `ControlGradient` is `ObjectControlGradient`, `Combobox` is `InputSuggest` and `MultiSelect` is `MenuSelect` with a radio group per setting.
- `MenuSelect` (new, moved in from the demo page): a button that opens a menu of actions and of settings that tick or pick; the button keeps its own name. Rows are Menu's. `variant` is Button's looks, `icon` and `iconOnly`, `avatar` in place of the button, `size`, `align` and `minWidth`. Its file is `molecules/MenuSelect.jsx`.
- Dropdown is MenuDropdown, beside Menu, MenuPanel and MenuSelect; its file is `molecules/MenuDropdown.jsx`. `Dropdown` still draws the same and warns once. Classes (`kol-dd-*`) and props are unchanged.
- MenuPanel, Menu, Dropdown and InputSuggest take `ground`: `tertiary` (the default), `sunken`, `primary` or `secondary`, the menu's ground.
- InputSuggest takes `lg`, and its list's rows follow its size, as Dropdown's do (they were fixed at xs, in mono).
- ControlSlider's `variant` is `simple` (the default), `fader`, `scrub` or `panel`, and `knobs={2}` gives two handles; `single` and `range` still work and warn once. The part between two handles drags both, and two handles can stand with `direction="vertical"`. `size` is `sm`, a 12 handle, or `lg`, a 16, each with a ring of the ground around it.
- `ControlSliderGroup` (new): a ControlSlider with marks beside its track: `scale` `lines` (with `numbers`) or `stops` (`type` dots or led, `side` one, both or in the track, `snap`). `variant` is `fader`, a wide cap, or `simple`; `valueOnCap` puts the value on the cap to type in. `<ControlSlider variant="fader">` is it with no marks.
- ControlGroup puts a label and fields on any control: `label`, `direction` (`row` or `stacked`), `input` (`filled`, `ghost`, `cap` or `none`) and `labelSide`. Its field is 43, 47, 54 or 62 wide by `size` and centred, unless you set `chars`; two values give a field at each end; a ControlSlider in it takes the slider size that goes with the field. A ControlKnobGroup with a `scale` puts the fields on its marks.
- `utilities/Lights` (new, not in the index): the row or ring of lights ControlSliderGroup and kol-hardware's ControlKnob draw, and the press and key helpers they drag with.
- Dropdown `variant="text"` (new): the word and its chevron, 8 apart, with no box, padding or hover; the chevron is faint until the list opens. `secondary` and `accent` are Button's own. Only outline, ghost and text have a hover.
- Dropdown `multiple` and `label` are deprecated: several picks are a MenuSelect with checkbox rows. They warn once and still work.
- A Dropdown option takes `disabled`: the row shows and cannot be picked.
- Menu rows can tick or pick: `type: 'checkbox'` with `checked` (true, false or 'mixed', drawn as a dash) and radio groups `{ group, value, onChange, rows }`. They carry `menuitemcheckbox` and `menuitemradio`, stay open on a press and on Space, and Enter picks and closes the whole menu. A row's `closeOnSelect` overrides. Plain `checked` rows behave as before.
- Menu: Home and End go to the first and last row; type-ahead matches a few letters typed within half a second; `size="sm"` gives 28 px rows; rows passed in `groups` keep their `onClick`, `tone`, `indicator`, `href` and `tooltip`.
- MultiSelect's deprecation now points at MenuSelect with a radio group per setting.
- BREAKING: Dropdown's `iconOnly` is gone; it warns and draws the word. An icon that opens a list is a Button with a Menu.
- A Dropdown's list opens above its trigger when there is no room below (Menu flips a fused list too). Its rows have 8 at the sides at every size.
- `InputSuggest` is Combobox's new name, a field with a list under it that filters as you type. `Combobox` still works until it drops. Its list opens upwards too.
- MultiSelect is deprecated: several one-pick settings in one button are a Menu with a `{ heading }` row over each setting and the pick `checked`. Until it drops, MultiSelect draws that Menu, not columns.
- Input and Textarea `variant="primary"` is the old `filled`, which warns. Input `ghost` is its own look, no fill and no line until you type; it was an outline.
- SegmentedField `valid`: the code in green. `groups` are joined by InputGroup's bridge, as many as you like, in place of a dash.
- `ControlSlider` (new): the slider, only its track. `variant` is `single` (the default), `range` with two handles and `value={[low, high]}`, `scrub` or `panel`. Both handles of a range have their own name for a screen reader.
- `ControlGroup` (new): a control with its value beside it, a field to type in or text; a range reads `25 to 75`. It takes a ControlSlider, a ControlKnob, or any part with `value` and `onChange`.
- `Slider` still works for a release and warns: it is a ControlSlider in a ControlGroup, with its label from a LabeledControl. Every slider in KOL is moved over, so the labels in TypeTester, VariableLoader and VariablePlayer are LabeledControl's own.
- SliderStops `resizable`: drag the bar's lower edge down for a bigger view, double press it to put it back. PickerFill's ramp has it.
- PickerFill's icons are one set in one frame, in full color, and every button on the right sits in one column, 8 from the window's edge.
- Input's `unit` is part of the text when there is an `onCommit`: a press selects the number and the unit. `onCommit` still gets the value without it.
- `PickerColor` (new): picks one color. `format` is `hex`, `rgb`, `css`, `hsl`, `hsb` or `grs`, changed in the Dropdown beside the value; the value and the opacity are one InputGroup.
- `PickerFill` (new): the window that picks a color, a gradient, a pattern, an image or a video, with PickerColor inside. `ColorPicker` draws it for now.
- PickerFill's gradient is a ramp and a list of its stops, with no color square: each stop has its position, color and opacity, and a press on the color opens a PickerColor. Buttons flip and rotate it (`onRotate`). `onAdd` also gets the color and opacity at that spot, and `onColor` the number of the stop.
- PickerFill's gradient can be a `mesh`: nine points over a square. Drag one to bend the colors, press it to change its color. `drawMesh` draws the mesh on a canvas; `meshFromStops`, `meshMove`, `meshFlip` and `meshRotate` make and change its points.
- PickerFill `onBlend`: a drop at the end of the icons opens the blend modes. `inline="panel"` puts it in the page in its own window. With `library`, lines part the tabs, the icons and the fill.
- PickerFill's pattern is a tiled image with `tile` (`grid` or `hexagonal`), `direction`, `scale`, `spacing` and `align`. `sources` and `params` still draw your own list.
- `ControlGradient` (new): a gradient's handles over the object it fills, for `linear`, `radial`, `angular` and `diamond`: the start, the end, the width, and a flag for each stop. `drawGradient` draws the gradient on a canvas from the same points; `gradientPoints`, `gradientMove` and `gradientTurn` make and change them.
- `gradientCss`, `gradientRamp` and `gradientAt` (new): a gradient as CSS (`linear`, `radial`, `angular` or `diamond`), its ramp, and its color at one spot.
- SliderStops is 32 high with a flag over each stop, and draws the ramp itself when `background` is unset.
- OriginPicker `wide`: the box fills its cell, two fields tall.
- The ring of a `halo` Swatch is a solid grey, so nothing shows through where two overlap. SwatchStack's swap arrow has one color in all three variants, and stands 2 px further out in `compact` and `square`.
- BREAKING: no colour looks the same everywhere, white with a red line up to the right. `transparentTone` is gone from Swatch and ColorInputRow. SwatchStack draws its chips and its small marker with `Swatch` in all three variants.
- BREAKING: Swatch has no line unless you ask for it with `frame`, and the line is faint and see-through. SwatchGrid and SwatchTile ask for it.
- SwatchGrid draws its colors with `Swatch`. New `size`, 16 unset: the swatches keep it, and as many as fit go on a row. It was always 8 across, stretched to the width.
- ColorInputRow's joined row draws its color with `Swatch`: 16 at `xs`, `sm` and `md`, 20 at `lg`.
- The first press anywhere in an Input selects all of its text, also on the padding, the prefix or the suffix; the next press puts the cursor there.
- ButtonSplit's `onRename` works on `inverse`, `accent` and `danger` too. While you type, the field covers the chevron and looks the same in every variant: the surface colour, with one blue line around it, and the chevron is back after. At rest the field has Button's space at the sides and the same hover as the other half.
- ButtonSplit's `icon` is now `iconLeft`, as on Button. `icon` works for one release and warns.
- `ButtonExpand` (new): a button that opens sideways to show what is in it, such as an Input, a Slider or Buttons.
- ToggleGroup `variant="joined"`: the look of `multiple`, with one on. `variant="icons"`: the same, and only the icon of the one that is on lights up.
- BREAKING: Toggle's `tone` is `color`, with the same values: `default`, `accent`, `danger`, `starred`. `tone` is gone.
- BREAKING: the old names are gone: every old component name. Among them CopyButton, CloseButton, ActionButton, RowMenuButton, SearchInput, PasswordInput, PageHeader, Field, SettingsRow, SettingsSwitch, SettingsChoice, ToggleSwitch, ToggleCheckbox, ProgressBar, Pill, Dialog and Knob. Each one's replacement is in `docs/operations/01-release/04-retirements.md` under Dropped 2026-12-20.
- The icon buttons on cards and rows use Button's own looks: `primary` at `md` over a photo, `ghost` in a row. They no longer carry `kol-media-control` or `kol-inline-control`.
- A Menu or Dropdown with `stayOpen` lets the page scroll while it is open.
- `Knob` is in kol-hardware. The copy here warns and goes with the other old names.
- NavRow takes `children`: rows under it, opened and folded by a press, with `open`, `defaultOpen`, `onOpenChange` and `fold`. `heading` draws it as a quiet label over a part of the rail.
- LabeledControl takes over from `Field`, `SettingsRow` and their parts, which are deprecated. New `error`, under the control, and `align`: `end` puts the control at the right end of a settings row, `fill` lets it fill the row. At `md`, or with a `description` or an `error`, it ties the label, the help and the error to the control by itself.
- `SettingsSwitch` is `<Switch size="sm">` and `SettingsChoice` is `<Dropdown className="w-full">`; both are deprecated. Dropdown's `options` may be words or numbers.
- Input takes over from `SearchInput` and `PasswordInput`, which are deprecated: `type="search"` brings the search icon, `type="password"` the eye. New `shortcut`, a key at the end while the field is empty, and `expanding`, an icon that opens into the field.
- `InputMode` and `DropdownStepper` are deprecated: each is an InputGroup. A Dropdown and a Menu's Button now join an InputGroup with its line and corners.
- `RailField` and `RailFieldMode` are deprecated: an Input, or an InputGroup with a Menu. New `onSum(fn)` reads what was typed as a sum and hands over the number.
- FieldPair's `fields` is deprecated: two fields are `<InputGroup variant="linked" link={false}>`.
- Button's tick, every chevron that turns and the search that opens use kol-theme's three named motions.
- `CopyButton`, `CloseButton`, `ActionButton`, `RowMenuButton` and `MobileActionsPill` are deprecated: each is a Button, a Toggle or a ButtonGroup, which it draws. New `copyText(text)` puts text on the clipboard.
- Button's `confirmIcon` waits for the press: the tick shows when `onClick` has finished, and not when it failed. A link with `confirmIcon` shows it too.
- Toggle's `onChange` gives the event after the value.
- ToolSplit's `icon` takes an IconLoader of your own as well as a name.
- New `InputGroup`: Inputs and Buttons side by side as one field, or two fields with a bridge between them (plan-2026-12-19-button-seven-looks W8).
- BREAKING: a field's error words have no icon and are 12 px, 14 at `lg`; `FieldDescription` and LabeledControl's `description` at `md` are 12 too.
- Input's x is 16 and lights up on hover. Pressing beside the text of a field with a `slotLeft` button puts the cursor in the field and no longer presses the button.
- BREAKING: Stepper has one look, a button on each side of the field, with `icons`, `labels`, `corner` and `disabled`. The small up and down arrows inside a field are `<Input stepper>`; a Stepper in a narrow place moves to it. `layout` goes: `inline` and `stacked` warn.
- Input's `stepper` keeps to `min` and `max`, goes `step` at a time, and takes `options`, a list in place of numbers.
- `QuantityInput` is deprecated: `<Stepper icons={['minus', 'plus']}>`, which it draws. BREAKING: its two pills, `controls="chevron"` and `controls="split"`, are gone and draw the Stepper, and a typed number is no longer rounded to `step`.
- Stepper's last press goes to `min` or `max` when a whole `step` would pass it. Its minus and plus are 12 px icons at every size, as its chevrons.
- ColorInputRow's `joined` is an InputGroup with `size`; its swatch is 16 with the same room on three sides.
- FieldPair and RailSizeRow take `link`, the bridge between width and height; RailLayout draws it while the proportions are kept, with the `aspect-ratio` icon in blue.
- TransformationsPanel and PaletteGenerator use Input's `stepper`.
- BREAKING: Button's looks have new meanings, and ButtonSplit's with them. `primary` is the grey fill (it was `secondary`), `inverse` is the text color as the fill (it was `primary`), and `secondary` is a new, stronger grey. Rename in the same change as the update: every `primary` to `inverse` first, then every `secondary` to `primary`. Nothing warns, since both words still exist. Badge, Tag, IconFrame and Dropdown keep their own names.
- ToggleGroup has one `variant`: `primary` (the default, a bar with the one that is on lighter inside it), `outline` (darker with a line) and `multiple` (several on, as joined buttons). It has no hover. `track`, `icons` and `multiple` as settings draw for one release and warn. A group with none of them was joined buttons and is the bar now.
- ToggleGroup's icons take Button's sizes: 16, 16, 20 and 24 alone, 16, 16, 16 and 18 beside words.
- ButtonSplit takes `menuIcon`, the icon of its menu half, `chevron-down` when unset. Only the chevron turns over while the menu is open.
- ButtonGroup's `icons` takes `disabled`, for the group and for each option.
- The old `tone` names give the same looks as before: the greys `primary`, `inverted` `inverse`. Old `tone="inverse"` is still the grey.
- Toggle has one `variant`: `ghost` (the default), `primary` (was `filled`) and `plain`, which takes words too. `filled` and `plain` draw for one release and warn.
- ButtonGroup: `variant` is the look, `buttons` (default) or `icons`, and `direction` the way it runs, `row` (default) or `stack` (plan-2026-12-19-button-seven-looks 5.2). `wrap` breaks a row onto the next line, `columns` sets equal columns. `layout` still works for one release and warns once in dev; a `layout="joined"` with a `value` is ToggleGroup, and so is `tone="sunken"`.
- ButtonGroup's row has 8 between its buttons, as the stack, wrap and columns; it was 16 from `sm` up.
- New `ToolSplit`, an icon with a narrow chevron: the tool bar's tools and the play button. It was ButtonSplit's `iconOnly`, which still draws it and warns. `icon` and `label` replace `iconOnly` and `aria-label`, and the tooltip is the label unless `tooltip` says otherwise.
- A ToolSplit with no menu has no chevron (5.4). `lit` is a switch that is on, in grey; `join` sets two together; other props go on the icon's button.
- `ToolRailSlot` is the old name of that ToolSplit: it still draws for one release and warns. `active` is `pressed`, `kbd` is `shortcut`. A disabled one that is on fades now, and in Classic its focus ring is ButtonBase's.
- ToolSplit's open chevron is grey in every look; `accent` turns it blue (5.5).
- ToolSplit's tool chevron has a fill on hover. Disabled, both halves are faded and neither can be pressed.
- ButtonSplit is words and a chevron. `disabled` covers both halves; the chevron stayed live before. An outline split's two halves share one line. `joined` goes: `onMenu` alone says the menu is yours.
- ButtonSplit takes `accent`, as ToolSplit: the open chevron is blue on primary, secondary, outline and ghost.
- CollectionTable's Preview has the `preview-solid` icon.
- TransformationsPanel's origin and lock buttons are Toggles; they still passed Button's old `pressed`.
- ButtonSplit's `onRename`: the words half is one Input all the time, where a second field was swapped in on a click (plan-2026-12-19-button-seven-looks 7.4). The field and the menu are never both open. It works on primary, secondary, outline and ghost; on the others it warns and the words stay a button. `renameLabel` names it, and a `renameValue` without `onRename` can only be read.
- Dropdown's `variant` works with `fused={false}` too: `primary` is the grey fill and `outline` the line, as with nothing set. `tone="primary"` there draws as before for one release and warns. The fill's text starts at 8, where an Input's does; it was 12.
- Needs the kol-theme and kol-icons released with it.
- `ObjectControlGradient` is ControlGradient's new name, an organism now. It also takes `kind="mesh"` and `kind="freeform"` with `mesh`, `onMesh`, `freeform` and `onFreeform`: their points on the object, as the picker shows them, over the gradient they draw. `ControlGradient` still works and warns once until it drops.
- PickerFill: a press on a mesh adds a row and a column through that spot, with the colors already there; Delete on an inner point takes them away, never below 3 by 3. New `meshAdd` and `meshRemove`.
- PickerFill `gradient.kind="freeform"` (new): loose color points, each with a spread ring, and lines through them that carry the color, one side of a line sharp if you like. Press to add a point, drag to move it, press it to change its color, Delete to remove it. New `drawFreeform`, `freeformFromStops`, `freeformMove`, `freeformSet`, `freeformRemove`, `freeformFlip` and `freeformRotate`.
- PickerColor: the opacity field is 45 wide and grows only for 100, and the CSS text is centered.
- Swatch: unset, the corners follow the size, 2 under 16, 4 up to 24 and 6 above. With `showTransparent` the red line is 2 px from 24 up. SwatchGrid's swatches follow the same corners in place of 2.

## 0.459.0: 2026-12-19

- LeftRail: the Pages head shows search, then the plus, with one page too (PagesSearchAndFindBar, kol-fxr).
- RailFind: a line under the bar, before anything is typed too; 12 above and below the field, the close 16 from the rail's edge, the options icon `settings-sliders-vertical`. The Replace rows are as they were.
- Button: the red look is `variant="danger"` again; `destructive` still draws it and warns once in dev. AlertDialog asks for `danger`.
- Button has seven looks, all through `variant`: primary, accent, secondary, outline, ghost, danger and text (plan-2026-12-19-button-seven-looks). `text` is words alone: it took over `link` and `disclosure`, underlines on hover only with an `href`, and its chevron turns with `aria-expanded`.
- New `RailFieldButton`, the right rail's row for a fill or an effect; it was Button's `field`.
- Old names still draw for one release and warn once in dev: `kind`, `tone`, `selected` (`pressed`), `quiet` (ghost), `narrow` (the size's space), and the looks `nav` (ghost), `link`, `destructive`, `tab`, `tab-filled`, `field`, `bare` and `plain` (ButtonBase). `tone="sunken"` and the page-colored `tone="secondary"` now draw the grey fill.
- BREAKING: Button no longer takes `iconLeftHover`, `iconRightHover`, `iconOnlyHover`, `animateIcon`, `iconGap`, `glyph`, `kbd` or `keepFocus`; nothing in the apps passed them.
- ButtonSplit takes `variant` for its look and `joined` for the pair; `tone` and `variant="joined"` still work and warn.
- A Button with an `href` can be disabled. Pagination's Previous and Next take the size's space at the sides. `ButtonDisclosure` is deprecated. Needs the kol-theme released with it.
- Button no longer documents `pressed`; it still draws for one release and warns. A button that stays on is a Toggle, and one that opens something takes `aria-expanded`, which holds its hover fill while it is open. The parts that used it moved: Toggles in ColorInputRow, AppItemMenuProvider, ColorPicker, FindBar, RailRack, RailSections, TimelineDock and WindowColorModes; `aria-expanded` in VariantsControl, PlaybackBar, PopoverEffect, TimelineDock and MediaLibrary.
- Toggle's `plain` look stands on ButtonBase; it looks the same. Pagination's current page is a secondary Button with `aria-current`. `RailAct` and `RailHeadAct` take `open` for a button that opens something; `lit` draws a Toggle.
- `Link` is deprecated: `<Button variant="text">`, which it draws now, so it is grey and not teal. Toast's and RailFind's actions are text Buttons.
- MenuFilter, MenuMore and DatePicker no longer take `variant`; it did nothing.

## 0.458.0: 2026-12-19

- ToggleGroup `icons`: icon buttons joined in one outlined group with a line between them, the look of ButtonGroup's `joined` `icons`, keeping ToggleGroup's `aria-pressed` and arrow keys (BrowseViewSwitchLook, kol-fxr). A showcase example, Icons.

## 0.457.0: 2026-12-19

- `A4Pages` (new here, from kol-styleguide): content flowed over A4 sheets, a page breaking only where no line of text, picture or rule crosses in any column (kol-website record's breaks, A4PagesCutsLines); `paged` shows one sheet at a time. Needs kol-theme's `.kol-a4-*`.
- `Tooltip` takes `defaultOpen`; an open tip follows its trigger as the page scrolls. Dropdown hands its trigger's fill to its list. Schedule's day view draws the now line under the events.
- A popover over a canvas closes on a press on empty canvas, the press still spent so the selection stays; a layer, a gradient handle or an armed eyedropper keeps it open. `pickFromCanvasElement` marks its canvas `data-eyedropping` while armed.
- `RailField` and `RailFieldMode` take a sum (`100*2`, `10+5`, `(4+4)*3`), read by `readSum`, never `eval`. Input takes `scrub`, `onScrubStart` and `onScrubEnd`: its lead or icon drags the number, 1 a pixel, 10 with Shift, held in `min` and `max`, Escape restores; every `RailField` scrubs.
- `TypeScreenChrome`'s zoom stepper and Preview rise above the dock when the canvas is under 576 wide.
- `Slider` under a finger (SliderTouchDrag, kol-fxr): on a touch screen the row takes the drag, slower the further the finger is off the track (half at 40, a tenth at 120, the speed shown), a tap sets the place, an up or down move scrolls; `onDragState`; mouse and keys unchanged. A chevron (`IconGlyph`) and a dropdown's caret read `--kol-chevron` and `--kol-dd-caret`, their sizes unchanged when unset.

## 0.456.0: 2026-12-16

- **BREAKING:** `CardFeatureItem` leaves the exports (nobody imports it); use `SectionCardItem`.
- `Swatch` drops `hoverable`, `ColorPickerPopover` drops `brightness` and `KbdKeys` drops `variant`; none of them did anything. `Steps` lives in its own file (WindowFrame still exports it and `THIN_SCROLL`); `BezierPathEditor` moves to organisms, the export unchanged.
- Accordion and Field make their context once on a global key. Field's separator draws the line colour. The prose preview's pull-out sets `kol-mono-12` so it can wrap.
- Menus hold the page still while open: Menu (and so Dropdown, ContextMenu, MenuBar, AccountMenu), Combobox, ButtonSplit's menu and LayerStack's add menu; a list inside still scrolls. `PopoverPanel` takes `lockScroll` (`scrollLock.js`).
- `usePopover` ties the card to its button with CSS anchor positioning where the browser has it, so the card no longer trails its button while the page scrolls; a point or transformed anchor falls back to floating-ui.
- IconToggle and ViewToggle are back in the exports, deprecated: other repos and published kol-styleguide 0.33.0 still import them. They warn once in dev and go in the release after next; use Toggle and ToggleGroup.
- ControlsCard's fields and menu stand on the page's ground. CodeBlock scrolls sideways with no scrollbar drawn.
- Tag: `active` is deprecated (still drawn for one release, warns in dev); a filter that stays on is a Toggle. Tag has no hover fill; with `href` (new) or `onClick` it underlines on hover. PageControls' series and MediaLibraryPages' smart folders are Toggle `xs`.
- **Breaking:** AspectRatio and NativeSelect leave the exports; use Tailwind `aspect-*`, and Dropdown or a plain `<select>`.
- Spinner moves to atoms (export unchanged). ControlsCard's Dropdown takes the field fill. Descriptions inside Checkbox, Switch and RadioGroup labels cannot be selected. FieldSeparator carries its own spacing in a FieldGroup. Files' grid root carries `kol-files`, StepList's list `kol-step-list`.
- Input with a `unit` is as wide as its value's text, so the unit stands right after the last digit.
- Textarea's corner drags wider up to its clipping box. Input's `unit` stands right after the value, as Stepper's does. FieldLabel, FieldLegend and the labels of Checkbox, RadioGroup and Switch cannot be selected.
- `Table`, `Files`, `ControlsCard` and `CurveEditor` take `size` (`sm` compact, or `md`: no text under 12, Table's cells at the md control text). Files' grid file is `file-solid`, and folders take one colour in every view. ControlsCard's preview is `surface-deep`, a third tone.
- `TabsRow variant="track"` as tabs: Left and Right move between them, and only the lit tab is in the tab order.
- Every control on the size ladder defaults to `xs` (24, what `sm` drew); `size={28}` reads as `sm` and warns once. The glyph ladders are remapped. Dropdown's transparent `xs` field and MenuRow's 20 row are gone with the 22. `ButtonSplit` and `RowMenuButton` turn their `tone` into Button's `variant`. `VARIANT_TONE` is gone.
- `Button` takes `variant` after shadcn's: `primary` (the ink), `secondary` (the grey), `outline`, `ghost`, `destructive`, `link`; `accent` still draws. `tone` and `variant="danger"` still work and warn once in dev. The shapes (nav, tab, tab-filled, field, bare, control, and the new `disclosure` and `plain`) move to `kind`; a shape passed in `variant` is read as `kind`. **Breaking for other repos:** `variant="primary"` is now the ink fill and `variant="secondary"` the grey one.
- `Button`: `loading` (a Spinner, the width kept, `aria-busy`), `focusableWhenDisabled`, `confirmIcon` and `confirmed`; an icon alone with no name warns in dev; 8 between the words and a `cap`. `ButtonDisclosure` (new): the 24 ghost with a chevron that opens and closes.
- `ActionButton`, `CopyButton` and `CloseButton` are drawn by Button; ActionButton no longer uses gsap. Its copy look is Button's ghost at its size's height.
- `KbdKeys`: one gap of 4, and `keys="Ctrl+B"` draws a "+" between the caps.
- `Menu`, `ContextMenu`, `Combobox` and `DropdownStepper` take `size`; `Dropdown` and `MultiSelect` hand theirs to the list. `MultiSelect`'s headings are quiet and at the rows' size, with a dot on the picked row.
- `AccountMenu compact` with `items` opens them.
- `Slider`: the value's box is as wide as its longest value, so Range's track keeps its width; takes `id`. `Textarea` grows as you type.
- `Table`: `footer` for a last row such as a total; `sort`, `dir` and `onSort` hold the sort outside the table. `SortHeader`: an arrow on every label at 16, quiet until sorted; ascending points up. `Tree`: rows stand 8 in from the list's edges.
- `TabsRow` `size="md"` on the underline and text looks; `NavRow` `size="md"`, 32 high.
- `MenuNavigation` (new): a site's navigation, a row of links where some open a card of links. `Questionnaire` (new): questions one at a time with progress, Previous, Skip and Next.
- `Alert` takes `onClose`. `ButtonSplit` takes `shortcut`. `Stepper` keeps the focus in its field while stepping, and its unit follows the number. A ghost action on `Card` stands on the card's edge.
- `Rail`: its `mode` can change on a mounted Rail (it threw).
- `Field` (new), with `FieldLabel`, `FieldDescription`, `FieldError`, `FieldContent`, `FieldGroup`, `FieldSet`, `FieldLegend` and `FieldSeparator`: the label points at its control, help and error are read out with it, an error marks it invalid. `Input`'s `error` text is drawn by `FieldError`; `LabeledControl` at `md` uses its words. Needs kol-theme 0.297.0.
- `Input` marks itself invalid from `aria-invalid` as well as `error`; `Checkbox` and `Dropdown` take `id`, `aria-describedby` and `aria-invalid` from a Field; `Dropdown` takes `disabled`.
- `CodeBlock`: with a `filename` it has a header with wrap, download and copy; without one the buttons float at the top right. Long lines scroll until `wrap`. New `startLine`, `lines` (highlighted, added, removed), `maxHeight`, `actions` and `variant` (`error`, `terminal`). Show more sits in a footer. Needs kol-theme 0.297.0.
- `Slider`: no box round the track or the value, 12 between label, track and value. Two ends have two equal thumbs, the part between filled, and read "20 to 80". Steps are marks under the track.
- `Combobox`: the arrow keys light a row and Enter picks it; Escape closes the list.
- `AlertDialog`: a press outside counts as Cancel.
- One box each (plan 2.36): `ColorPickerPopover`'s swatches, `SearchPopover` and `PopoverPaint` open in `PopoverPanel`, and `WindowNewSlide` in `ModalShell`, so their corner and shadow are the theme's popover and window ones. `ModalShell` and `PanelShell` take `header={false}`.
- `DatePicker` stays open after a pick, until a press outside or Escape. `Calendar`'s days are 28 with corners of 8 and 4 between them; a range still runs unbroken.
- `Rail` over the page stands 8 in from the edges with corners of 16, over a blurred page, and its footer has no line. The phone's bottom rail and the docked rail are as they were.
- `Accordion`'s chevron and `SearchInput`'s back arrow take the solid ink.
- `Input`'s error under the field is 14, the size of a description.
- `Toggle` shows the solid icon when it is on, where the set has one (`iconOn` still wins). On is one step stronger than hover, and the text keeps its color in every state.
- **BREAKING: the four sizes are four heights**, 22, 24, 32 and 40, each with its own text (kol-theme 0.297.0). Rename what you pass to Button, Input, SearchInput, Dropdown, Stepper, Combobox, ButtonGroup, IconFrame, ActionButton and ThemeToggle: `md` to `sm`, `lg` to `md`, and `xs` to `sm` where it should stay 24. Heights then stay as they were; text on the old `lg` goes to 14.
- `Button` and `ButtonSplit` take `size={28}`: 28 high with 13px text, between `sm` and `md`. Needs kol-theme 0.297.0.
- `ButtonBase` (new): the press, hover, focus ring and disabled state under Button, NavRow, OptionRow, the menu rows, TabsRow and TreeRow. Needs kol-theme 0.297.0.
- Short names, the old ones still import: `Swatch` (ColorSwatch), `Eyedropper` (EyedropPick), `PaletteGenerator` (PaletteBody), `DatePicker` (MenuDatePicker).
- **BREAKING: gone, no repo used them**: `AddLayerButton` (give `LayerStack` `types` and `onAdd`), `TabsRow orientation="vertical"` (the column is part of `WindowFrame`) and `SegmentedField`'s `fields`.
- `ColorPicker` (new) is the one color picker, solid or gradient; `ColorPickerPopover`, `PopoverPaint` and `PopoverSolid` draw it.
- `Stroke` (new): the stroke's rail section, settings window and pen nib; `PopoverStroke` and `StrokePanel` draw it.
- `Bezier` (new): the curve editor, with a reset and three mirroring choices per point; `BezierPathEditor` draws it.
- `Schedule` (new): one calendar with day, week, month and timeline views over one `events` list; `CalendarDay`, `CalendarWeek`, `CalendarMonth` and `CalendarTimeline` draw it with one view.
- `ControlsCard` (new): a preview with a menu and fields or sliders. `CurveEditor` and `TypeTester` are drawn on it.
- `Tree` (new) draws a list of any depth from data. `TreeRow` has one look and its arrow beside the row; `LayerStack` draws its rows and its add button with them.
- `Files` (new): files as columns, rows or a grid. `FileRow` (new) is its row and the media library's. Folders are solid.
- `VariablePlayer`, `VariableLoader` and `GlyphMetrics` (new), from kol-website's foundry. `FolderCount` (new): where you are and what is there.
- `SegmentedField` is a code field, one character per box (`length`, `groups`, `digits`, `invalid`, `onComplete`). `Stepper` takes `unit`.
- `PaletteGenerator` has a spectrum with a flag per color, split buttons and a button group per row.
- `Button` pads 10 on its icon's side and takes a node in `iconLeft`. `Badge` takes `href`, `color` and a node `icon`. `Breadcrumb` takes `size="md"`, `chevron` and `max`. `Carousel` takes `sides`. `Item` opens with `children` and `defaultOpen`. `AlignmentGrid` takes `disabled`.
- `CodeBlock` knows zsh, c++, sh, js, ts and md. The player bar is tight and its timeline takes the width.
- `Toggle` (new): a button that stays on, with an icon, a label or both. It replaces `IconToggle`; `<Toggle plain>` draws what that drew.
- `ToggleGroup` (new): joined buttons where one stays on, or several with `multiple`. It replaces `ViewToggle` and the choices `ButtonGroup layout="joined"` drew; `track` is that old look.
- **BREAKING: `IconToggle` and `ViewToggle` are gone.** `SegmentedToggle` still works and draws `ToggleGroup`.
- `ToggleCheckbox`, `ToggleSwitch` and `ProgressBar` are now `Checkbox`, `Switch` and `Progress`. The old names still work.
- **`SearchInput` is the one search field**, 24 (`sm`) or 32 (`md`), drawn by `Input`. Its `variant` and `bare` are gone; use it in place of `Input iconLeft="search"`.
- `Checkbox` takes `description`, `invalid` and `disabled`. Its label is 14, and in kolbox a ticked box is the text color.
- `LabeledControl` takes `description`, `size="md"` (14 text, for a form) and `htmlFor`.
- `CommandOverlay` draws no ⌘K in its field unless `shortcutHint` is passed.
- `Input` with an `error` message fills its row, as it does without one.
- The 17 Core atoms' prop comments are rewritten, one short line each; their old history notes are gone.
- `ButtonSplit` takes `menuTooltip={false}`: no tooltip on the chevron, where it sat on the spot the menu opens in.
- **BREAKING: the default size is `sm`** (24) on every control that defaulted to `md`. An icon-only `ButtonSplit` stays 32.
- `CodeBlock` takes `fold={false}` (every line drawn, no Show all row) and `numbers` (numbered lines, a long line scrolls sideways while the numbers stay put).
- **`CodeBlock` draws its code in the mono face in every theme**: kolbox drew it in Inter, so indents and columns did not line up.
- **BREAKING: `Accordion` holds one panel open at a time**: opening a panel closes the open one. `SectionFaq` follows, so its `singleOpen` prop is gone.
- **`Accordion` has one size**, heading and content in `kol-ui-body` (14 on 20), the heading at `--kol-ui-label-weight`, a chevron for the plus and minus, an underlined heading on hover, and lines only between panels. The content slides and fades open and closed over 300 ms and the chevron turns with it. The `meta` note sits beside the chevron.
- **New parts:** `Alert`, `AlertDialog`, `AspectRatio`, `AvatarGroup`, `Calendar`, `Card`, `Collapsible`, `Item`, `NativeSelect`, `Pagination`, `RadioGroup`, `ScrollArea`, `SegmentedField`, `Skeleton` and `Spinner`. kol-dashboards has a `Card` too; rename one where you import both.
- **BREAKING: 26 parts nothing imported are gone**: `BentoCard`, `ColorField`, `ContentItem`, `Delta`, `DropdownTagFilter`, `IndexRow`, `InlineAddRow`, `InspectorRail`, `LinkAddRow`, `LoaderOverlay`, `PropertyInput`, `ReadingChapterNav`, `ReadingHighlight`, `ReadingNotes`, `ReadingSettings`, `SectionFooter`, `SectionLabel`, the `Settings*` controls, `ShapeDropdown`, `SizeChip`, `SplitToolButton`, `TableColumnSummary`, `TaskRow`, `TiltBento`, `TocRow` and `ValueField`.
- `Pill` is now `Badge`. The old name still works and draws a Badge: `primary` is `secondary`, `secondary` is `outline`, `inverse` is `default`. `Badge` renders a `span`.
- `Avatar` takes `dot`, a green dot at the corner.
- `Switch` takes `label`, `description` and `hint`; with a description it stands at the end of the row.
- `Progress` is 4 high with round ends and fills up on load.
- **`Toast` without an `action` shows no link.** It drew `Show in kol-ds-ui` before. It rises in.
- `MenuDatePicker` opens a month to pick from (`date`, `onDate`, `range`, `min`, `max`, `placeholder`); with `groups` alone it is as before. `size` sets its height.
- `MenuTrigger` takes `filled`, a grey fill at rest.
- `ModalShell`, `ModalDialog` and `useModal` windows have 16 corners in kolbox.
- `EmptyState` is centred: an icon tile, a title, a `description` and actions as children.
- `Carousel`'s arrows are Buttons; it takes `size` and `slideClassName`.
- `Stepper` is drawn in `Input`'s box. `QuantityInput controls="field"` follows `size`.
- `ButtonGroup layout="joined" variant="icons"` takes `size`. A `w-full` track of icons fits a narrow rail.
- `CanvasGuides` takes a guide only from a ruler inside its own box.
- `CodeBlock numbers` no longer hides the first letter of a line.
- `SpecList` applies its `className`. `MultiSelect` joins its values with a comma.
- `SettingsDisclosure` opens and closes as `Collapsible` does, and keeps its content mounted.
- The prop comments of every part on the new showcase are rewritten, one short line each.
- `TypeTester`: `lineClamp` no longer shows the top of the next line. `ModalHeader`'s count stays on one line, and `Files` draws its columns in the library's text.

## 0.455.0: 2026-12-16

- **BREAKING: `Divider` has no `inverse` prop** (plan-2026-12-16-colour-cut): its `bg-fg-inverse-NN` and `bg-oq-inverse-NN` classes left kol-theme, and nothing in the estate passed it. Set the part's mode (`.dark`, `.light`, `data-theme`) and the plain rule follows it.
- **`Input unitQuiet`** reads `text-body` (it read `--kol-input-affix-color`, gone from kol-theme, the same colour). `TabsRow`'s lit tab reads `--kol-fg-body` (was `--kol-fg-default`) and `DeckSections` reads `--kol-color-white` (was `--kol-color-absolute-white`); no colour changes. Needs kol-theme 0.295.0.

## 0.454.0: 2026-12-16

- **`IconToggle tone="starred"`** (ticket StarredColourRole): the pressed ink is `--kol-status-starred`. The stars of `FileTable`, `FolderCard`, `ContentCard` and `MobileFileRow` draw it in place of the accent. Needs kol-theme 0.293.0.

## 0.453.0: 2026-12-16

- **BREAKING: the `accent` prop is retired** (plan-2026-12-16-colour-tokens 1.1): Button, ButtonSplit, Menu, MenuRow, Dropdown, Slider, TabsRow (`variant="track"`), TabsDocument, ToggleSwitch, ToggleCheckbox, IconToggle, IconFrame, Kbd, Link, AccountMenu, TreeRow, ColorInputRow, ParamBindDot, SwatchControls, StepList, OriginPicker, BezierPathEditor, FunctionPlot and ContentCard's record card no longer take it or stamp `data-accent`. Every part draws the theme's one accent. No caller in the estate passed it; the nine that spread their other props onto the element (Button, IconFrame, IconToggle, Kbd, Link, ToggleCheckbox, ToggleSwitch, AccountMenu, TreeRow) drop it, so it never lands as an attribute.
- The stars of `ContentCard`, `FolderCard`, `FileTable` and `MobileFileRow` draw the theme's accent; `RailRecipe`'s numbers take the ink. Needs kol-theme 0.292.0.
- `IconFrame color` no longer reads `--kol-palette-<key>-ink`: the glyph always takes kol-theme's tile ink rule, the same in every theme (plan-2026-12-16-colour-tokens 3.4). Needs kol-theme 0.292.0.
- `WindowSwatches`' AC palette reads the theme's palette (`--kol-palette-<hue>` and `-<hue>-light`) in place of the brand ramps (red, cream, grey) (plan-2026-12-16-colour-tokens 4.1).

## 0.452.0: 2026-12-16

- **BREAKING:** `RailFloat` is retired (plan-2026-12-16-minimized-ui 3.1): the export and its file are gone; nothing in this repo drew it. kol-foundry's typelab stays on 0.378.0 (his ruling 2026-12-16).
- The minimized UI as Figma draws it (plan-2026-12-16-minimized-ui W2). `RailPill` is 48 high (was 32), its mark the lg control (32), still at radius 12. `LeftRail float` still draws its Pages, Layers and find pieces under the pill (KOL keeps Layers in view where Figma floats none, his ruling 2026-12-16).
- `CanvasRuler`'s graduated bars draw their own ground, `--kol-ui-ruler-ground` (the secondary surface where a theme sets none): they were see-through outside kol-fxr's editor scope (plan-2026-12-16-minimized-ui 2.4).
- `EditorShell docked` takes `rulers`: the canvas sets `--kol-canvas-ruler` to the rulers' size (18), and `RailPill` and kol-shell's `RailPillRight` sit 12 inside them; unset, 12 from the canvas's edge as before. A host without EditorShell sets the variable itself.

## 0.451.0: 2026-12-15

- `FileTable` and `ContentCard`'s record star take `FolderCard`'s rule (ticket FileStarAtRest): an `IconToggle`, hidden at rest, the outline on hover and on focus inside the row or card (and on a selected card), always where there is no hover, so a touch screen can still star; `star-solid` when starred. All three draw the starred one in `--kol-accent-secondary` (`tone="accent" accent="secondary"`). Needs kol-theme unreleased.

## 0.450.0: 2026-12-15

- **BREAKING in look:** a `ButtonGroup layout="joined"` pick-one with no `variant` and no `tone` draws TabsRow's track (plan-2026-12-15-showcase-noticed 2.1). Its buttons are `aria-pressed` in a group, not radios with arrow keys. `size` lg draws the 32 track, every other size the 24 one. A vertical group, an action strip (`value` null) and a set `tone` keep the joined cells, and no longer default to the sunken tone.
- `TabsRow variant="track" choice` takes `fill={false}`: the cells hug their labels in a row in place of filling the column. A tab takes `ariaLabel`, its tooltip when the label is not text.
- **BREAKING:** `TabsRow`'s `onClose` and `onMinimise` are gone; nothing in the estate passed them.
- `SearchPopover`: its field is 32 high (kol-theme 0.288.0).
- **`useSearch`** (plan-2026-12-15-one-search): kol-search's model wired to a field, the address and the kept searches. It returns `field` (HomeRail), `bar` (an `Input` for one place), `results` (kol-shell's CatalogSearch), and `top` and `allRow` (CommandOverlay). `load` asks a server.
- `SearchPopover`: `onSubmit`, `onForget`, `recentLabel`, `empty` and `allLabel`, the last row that opens every result; the arrows walk every row.
- `HomeRail`: `query`, `onQueryChange` and `onQueryClear` control its field.
- `Input`: `onClear` draws KOL's cross while a search field has text, in place of the browser's; WindowSwatches' search has it. Needs kol-search 0.5.0 and kol-theme 0.288.0.

## 0.449.0: 2026-12-14

- `LabeledControlSection` `variant="rail"` and `"editor"` take `defaultOpen` (default true), so a fold can start shut (plan-2026-12-14-chess-home-dashboard W4).
- `RailSwitcher`'s tiles have 4px corners (`--kol-radius-4`): they read kol-fxr's `rounded-track`, which no KOL sheet defines, so outside fxr the lit tile was square (W5).
- `HomeRail`: a row takes `count`, and `children` drawn under it while it is `open`; `groups` are titled lists under the places; `starred={null}` draws no Starred group and `account={null}` no foot; `children` stand in place of the lists. Folio's sidebar is this rail now (plan-2026-12-15-folio-host-pages 1.0). fxr and chess pass none of these and draw as before.

## 0.448.0: 2026-12-14

- `LeftRail` `sections`: a screen whose own things are not Pages and Layers draws its own foldable `LabeledControlSection`s in their place (plan-2026-12-14-database-on-fxr W7).

## 0.447.0: unpublished

- `RailFile` takes `title` (default `File`) and `verbs` [{ icon, label, run }] after its own; Edit, Download, Duplicate and Delete are drawn only with their handlers (plan-2026-12-14-database-on-fxr W2: chess's Game rail). Callers that pass every handler, kol-fxr's Home among them, draw as before.
- `LeftRail` takes `pagesLabel` (default `Pages`); the Pages header's search is drawn only with `onFind`, its `+` only with `onAddPage`, and the switcher's Inserts button only with `inserts` (W3: chess's Queries).
- `CodeCell` takes `wrap`: long lines wrap to the cell's width (chess's SQL window in a 240 Rail).

## 0.446.1: 2026-12-14

- Republish of 0.446.0: the registry left 0.446.0 staged and never served it. No change.

## 0.446.0: 2026-12-13

- New `CodeCell`: an editable SQL cell, CodeMirror on KOL's tokens (field, ink, mono face, the palette for the syntax), no editor theme of its own; `ref.insert(text)` puts text at the cursor. Adds `@codemirror/{view,state,commands,language,lang-sql}` and `@lezer/highlight` to the dependencies (plan-2026-12-13-checks-that-see W6).
- New `TableColumnSummary` and `summarizeColumn`: a result column's head with its type, distinct count, a histogram or its commonest values, sort and group presses (W6.2, W6.3).
- New `RailSchema`: tables and their typed columns as Rail tree rows, `onColumn` for an editor to insert the name (W6.1).
- Every `tone="grey"` inside the package draws `tone="primary"` by name (AppItemMenuProvider, MediaLibrary, PaletteBody, RailFind, RailSections, TypeScreenChrome); the same paint, `grey` was its alias (plan-2026-12-13-checks-that-see W3). `TONES` lists the six tones; `toneClass` still maps both old names to primary for the retirement window.
- `Dropdown fused={false}` with `tone="primary"` is the filled field, as the old name drew it; unset tone stays outlined.

## 0.445.0: 2026-12-13

- `LeftRail variant="editor"` takes `listLabel`, the Layers section's heading (default `Layers`), and draws no Pages section when it has one page or none and no `onAddPage` (plan-2026-12-13-chess-ui-match 8.3).
- `ButtonGroup layout="joined"` takes `vertical`: the cells stack in a column, each at the size's height, a rule between them, ↑/↓ move the pick (plan-2026-12-13-chess-ui-match 3.5). Needs kol-theme 0.284.0.
- `CollectionTable` is read-only without `onChange` (5.1): a click on a row opens its record, and the Rail shows each field's value as text. `FieldRow` without `onChange` shows a text, status or select value as text, no input; `Table` default and simple take `onOpen(row)`, a click on the row.
- `LabeledControlSection` is the component's name again and `ControlSection` its alias on the retirement ledger (plan-2026-12-13-chess-ui-match 2.1); same props, label still optional.

## 0.444.0: 2026-12-13

- `surface="glass-light"` writes `kol-float-glass` (page glass, follows the mode) and `"glass-dark"` writes `kol-float-glass dark` (media glass). Needs kol-theme 0.282.0.
- Menus, popovers and dropdowns read `--kol-menu-shadow`; Rail over a backdrop reads `--kol-modal-shadow`; ProfileCard and VariantsControl read `--kol-shadow-float`; PlaybackBar's blur reads `--kol-glass-dark-blur-m`. No Tailwind size shadow is left (plan-2026-12-13-shadows-and-effects W2).

## 0.443.0: 2026-12-13

- SearchInput's bare glyph inks `text-oq-48` (was `text-meta`, an fg role on an icon).
- RailHint no longer takes `variant`; it was read by nothing.
- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged. Figma is no longer named as the source of a look in the docstrings (W4).

## 0.442.0: 2026-12-13

- **BREAKING: `variant="kolbox"` and `variant="folio"` are no longer read** (kol-fxr plan 99 W2, ticket NoVariantKolbox). No component checks either word; pass the job name that drew the same: Dropdown and DropdownStepper `fused={false}`, Slider `variant="minimal"` (with `readout="value"` for the old readout), ButtonGroup `variant="icons"` or `"track"`, TabsRow `"track"`, ToggleSwitch `"bare"`, ColorInputRow `"joined"`, ColorPickerPopover `"panel"`, ButtonSplit `"joined"`, StepList `"rail"`, Table `"files"`, Rail `mode="docked"`, RailHint and RailHeader `docked`, AccountMenu `compact`, Input and FieldPair `size="sm"`, ParamBindDot `align="start"`, TreeRow `list`, EditorShell `docked`, SelectionOverlay `"corners"`, ShortcutsOverlay `"search"`, ControlSection `"rail"`, SectionText `pageHeader`, Figure `src`, AlignmentGrid `layout="strips"`, QuantityInput `controls="field"`, SwatchControls `"compact"`, TimelineDock `layers`, CommandOverlay `active`; elsewhere drop the word. Textarea's default rows are 3 for every caller.
- AccountMenu, ParamBindDot and RailHeader no longer take `variant` at all; it was read by nothing.

## 0.441.1: 2026-12-13

- **SettingsRamp draws again:** it read a `FILL` constant dropped with the nine aliases and threw `FILL is not defined`. The constant is back in `SettingsControls.jsx` (the curve dropdown fills its column). Found by the family pictures run (plan-2026-12-13-family-pages 2.1).

## 0.441.0: 2026-12-13

- **On the system** (plan-2026-12-13-tracker-to-green W1): OverlayShapeHandles, TiltBento and PresentFrame paint with the palette tokens, not typed colours. CurveEditor's field takes the Style's face. Dropdown and MultiSelect rows, ButtonGroup cells and MenuItem's trigger and rows read the control's text step (`kol-control-*`), as the trigger does, in place of a `kol-mono-*` by size. Input's and SearchInput's text box is one line of its own type (`h-lh`). `h-lh` needs Tailwind 4.1 or later in the app; older, the box falls back to the font's own height (about half a pixel taller). TreeRow, FileTable's header, OriginPicker, PresentFrame's restart button and RailHeader's title sit on spacing steps, not pixels. ButtonGrip's least height reads `--kol-size-*`. ContentText's hero eyebrow is `kol-eyebrow`.

## 0.440.0: 2026-12-13

- **No variant names a Style** (plan-2026-12-13-no-variant-names-a-style 1.2): every `variant="kolbox"` inside kol-component now says its job, drawing the same. New job names: ButtonSplit `variant="joined"`, RailHint `docked`, StepList `variant="rail"`, Table `variant="files"`, DropdownStepper `fused`. The word stays accepted (retirement ledger).
- **The Workbox parts on KOL's tokens** (plan-2026-12-13-component-families 6.1): TaskRow, SizeChip, ValueField and the four calendars drop the float language: radius 4, the field fill, the focus ring, the control ladder, `kol-mono-*` type that follows the Style.

## 0.439.0: 2026-12-13

- **`ControlSection`** (plan-2026-12-13-component-families 5.1): `LabeledControlSection` renamed, same props and fold; the group for controls with or without a label. `LabeledControlSection`, `RailSection`, `InspectorSection` and `Section` are aliases on the retirement ledger.
- **`ControlSection variant="inspector"`**: InspectorSection's render folded in (`actions` reads as `end`, both work); `molecules/InspectorSection.jsx` and `Section.jsx` are removed, the names stay exported.
- **`CollectionTable`** (plan-2026-12-13-component-families 6.2): `RecordManager` renamed, same props; `RecordManager` is an alias on the ledger. The `kol-record-manager*` classes keep their names.
- **ProsePreview's lists carry a nested level** (plan-2026-12-13-component-families 6.3), so a collection's nesting is reviewed too.

## 0.438.0: 2026-12-13

- **BREAKING: 19 unused components removed** (plan-2026-12-13-component-families W4, his rulings on `docs/documentation/00-overview/07-unused-components.md`): FlyoutRow, FramedMediaBand, KeyframeEditor (with `KEYFRAME_EASES` and `DEFAULT_KEYFRAMES`), MediaGalleryModes, NavDrawer, NoticeBanner, PanelsMenu, QuadrantSync, ReadingActions, ReadingColumn, ReadingContents, ReadingContinue, ReadingOverview, ReadingPanel, SummaryLine, TextFold, ToggleBracket, ToolPalette, WorkspaceSwitcher. Nothing in kol-fxr, kol-website, kol-chess, kol-mirror or kol-foundry imported them; the files are kept outside the tree.
- 69 components' header comments open with a short sentence (8 words at most), the description the showcase reads.

## 0.437.0: 2026-12-12

- **`tone="accent"` on Button and ButtonSplit**: the colour is a tone, beside `tone="danger"`; `variant="accent"` draws the same button as the old spelling (docs/documentation/06-research/06-button-props.md).
- **Look:** every window's main button (Export, Save, Apply, Use, Done, Add), WindowOutput's Export PNG split and ErrorBoundary's Try again ask for `tone="accent"`; the tool buttons that wore `tone="secondary"` (Randomise, Reset, Group and the rest) wear `primary`, so they keep the field fill on Kolbox (plan-2026-12-13-tones-mean-one-thing W2.1).
- **`tone="grey"` and `tone="faint"` draw `primary`** (plan-2026-12-13-tones-mean-one-thing W1.4): they were the same see-through grey. Aliases on the retirement ledger; `inverse` stays `sunken`'s.
- **BREAKING (look): controls drop their per-size type** (plan-2026-12-13-one-size-one-height). Input, Textarea, SearchInput, Stepper, Dropdown, MultiSelect and ViewToggle no longer stamp `kol-mono-8/12/14/16` by size; their text is the control step's, as Button's, so a medium Input is 24 with Button's text (needs kol-theme 0.277.0). Combobox's box is its field's height (was 2 taller).
- **BREAKING (look): Pill draws through Tag** (plan-2026-12-13-pill-on-the-system; PillAndTagNotKolbox). Same name and props; it renders `span.kol-tag` with no `#` and its label as typed, so it follows the Style as Tag does (Inter, 24 high and the field fill on Kolbox). Its corner is Tag's 6 in both Styles, was fully round. The `pill-*` classes are gone (needs kol-theme 0.277.0).
- **Corners 4, was 5** in DeckSections' template button (2026-12-13, every control corner is 4).
- **Mono follows the Style (look, Kolbox only).** Every place that wrote JetBrains Mono itself (Tailwind `font-mono`, `font-family: var(--kol-font-family-mono)`) reads `var(--kol-type-text-font, var(--kol-font-family-mono))`: mono on Default as before, Kolbox's sans on Kolbox (needs kol-theme 0.277.0). AsciiCursor and Folio's Writer keep mono, their layout is fixed-width.

## 0.436.0: 2026-12-12

- **BREAKING (exports leave): nine aliases dropped**, past 30 days with no import in the estate (retirement rule R3): `FloatModule` (use `RailFloat`), `SettingsGroup` (`LabeledControlSection variant="settings"`), `SettingsCell` (`LabeledControl`), `SettingsSlider` (`Slider readout="input"`), `SettingsRange` (`Slider variant="dual"`), `SettingsSelect` (`Dropdown`), `SettingsSegmented` (`TabsRow`), `SettingsToggle` (`LabeledControl horizontal` around `ToggleSwitch`) and `SettingsText` (`Input`). The originals are in `_local/retired/200-nine-aliases-dropped/`.

## 0.429.0: 2026-12-09

- **`LayerRow` takes kol-fxr's layer row whole** (plan-2026-12-08-ds-owns-the-ui 3.3). The default row is `TreeRow list tree`, 24 high, on `--kol-ui-selected`. New props: `placeholder`, `glyph`, `depth`, `expanded` and `onToggle` (the chevron), `tinted`, `onRename(value)` (double-click, Enter or blur commits, Escape cancels), `hovered` and `onHover`, `drop` ('above', 'below', 'into'), `dragging`, `onPointerDown`, `onContextMenu`; `onClick` gets the event. Eye and lock hide until hover and stay pinned when hidden or locked; their labels are "Hide", "Show", "Lock", "Unlock". The `head` variant is unchanged.
- **`ColorInputRow` takes kol-fxr's colour field whole.** `picker` (hand in `ColorPickerPopover`) opens the square and hue with the palette refs and Theme and None in its footer; `inline` with `hideLabel` puts the swatch inside the hex field; `inline` alone is the swatch, label, hex order; `transparentTone`. **Changed for every default row:** the hex commits on blur or Enter, not per keystroke; invalid text reverts, Escape restores.

## 0.428.0: 2026-12-09

- Fix, found by kol-fxr on a phone: a child `Menu` shifts back on screen across its side when neither side of its parent has room (`usePopover` `shiftCross`, set for a flyout); it sat at x -71 at 390 wide. It may then lie over its parent.

## 0.427.0: 2026-12-09

- Fix, found by kol-fxr on a phone: a `Menu` is never taller than the room it has where it opened (`usePopover` takes `clampHeight`, which Menu sets); its rows scroll inside. The cap was the window less 16 whatever the panel's top, so a menu opened at 50 on an 844 screen ran 34 past the foot.

## 0.426.0: 2026-12-09

- Fix, found by kol-fxr: TypeScreenChrome's ruler is `CanvasRuler variant="plain"` (bare centred numbers, no ticks), as fxr's type lab and Editor draw it; it drew the graduated ruler.

## 0.425.0: 2026-12-09

- Fix, found by kol-fxr on the lifted parts: their fields drew at md (32) where fxr's drew 24, since the old `variant="kolbox"` had meant sm. Every `Input` in the lifted rails and windows is `size="sm"` (RailTweaks, RailModules, RailRack, EffectBody, WindowExport, MotionWindow, WindowColorModes, WindowSaveAs, WindowLayerEffects), and RailRack's buttons are `sm`.

## 0.424.0: 2026-12-09

- `TabsRow variant="track"` takes `fill`: tabs that share a full-width track equally, 4 in (still tabs; `choice` is the setting). Fix, found by kol-fxr on the lifted parts: their tracks hugged their text, so RailRandomiser's four tabs overran its 208 rail. The rail-wide tab tracks are `fill` (RailRandomiser, RailModules, PopoverStroke, PopoverEffect, FontWindow) and the settings are `choice` (the loop and aspect rows, WindowStroke's Style, Cap and Join, WindowExportFrame's format, RailTweaks' two-value enum, EffectBody's Off and On).

## 0.423.0: 2026-12-09

- Fix: the randomiser's phone sheet and its scrim end above a phone tab bar (`--kol-phone-nav-clear`), so Home stays tappable from Randomiser. Fix: `bg-ui-line`, a utility KOL does not define, is `bg-(--kol-ui-line)` in the lifted parts (five files), so their rules and grabbers draw.

## 0.422.0: 2026-12-09

- plan-2026-12-08-ds-owns-the-ui 3.2: the parts kol-fxr drew itself, lifted here; fxr's engines arrive as props (`engine`, callbacks, slots). None run in a browser here; kol-fxr measures them on its swap. The prop contract per part: `_local/tmp/193-fxr-48-contracts/contracts.md`.
- New, windows: `WindowFrame` (+ `THIN_SCROLL`), `WindowPane`, `WindowExport`, `MotionWindow`, `WindowColorModes`, `PaletteBody`, `ModalColorModes`, `WindowFile`, `WindowSaveAs`, `WindowBatchExport`, `WindowLayerEffects`, `WindowBaking`, `WindowHistory`, `WindowNavigator`, `WindowOutput`, `WindowStroke`, `ModalRollScopes`, `StepPicker`, `WindowLineSwell`, `LineSwellSettings`, `PopoverStroke` (+ `EndPointSelect`), `PopoverEffect`, `WindowNewSlide`, `WindowExportFrame`, `FontWindow`.
- New, rails and panels: `LeftRail`, `RailPill`, `RailTweaks`, `KineticPanel`, `EffectBody` (+ `StackCards`, `EffectChips`, `EffectSourceCard`, `EFFECT_TABS`), `RailModules`, `RailRack`, `RailRandomiser`, the randomiser's `EntryScreen`, `CategoryScreen`, `EffectScreen`, `SourceScreen` (+ `useSheetFrame`), `FolderCard`, `DeckSections`, `TemplateWindow`, `PresentChrome`, `TunerScreenChrome`.
- New, type lab: `TypeScreenChrome` (+ `FONT_TAB`), `EditBar`, `FontBar`, `GlyphCell` (+ `GlyphArt`, `GLYPH_LABELS`), `StrokePanel`, `TransformationsPanel`, `RailResize` (+ `useRailResize`, `RailResizeSplit`, fxr's SectionSplit).
- New, phone kit: `MobileLargeTitle`, `MobileThumbnail`, `MobileSectionHeader`, `MobileEmptyState`, `MobileTitlePill`, `TooltipMobile`, `MobileFileRow`, `MobileFileCard`, `MobileNotification`, `MobileAnnouncementCard`, `MobileActionsPill`. `Rail side="bottom"` takes `grabber` (the handle, a centred title, drag down past 80 to close); `ToggleSwitch` takes `size="touch"`.
- **BREAKING (look): FileTable** is fxr's file list: the star's column 25 and the row 8 in from the left with a rounded row (was 33 and flush); `file.icon` takes a drawn node and `file.iconColor` inks a glyph; the Size column shows with either action; with `onMenu` the cog and bin draw on a coarse pointer only.

## 0.421.0: 2026-12-09

- **BREAKING (look): TimelineDock `layers` draws three controls with the base parts**, as kol-fxr's copy did (TimelineDockLayersControls): the zoom is `Button tone="ghost"` (it was a mono 12 button), the eye and lock are `IconToggle size="2xs" tone="accent"` with their tooltips and no hover ground, the time cells are `Input variant="bare" unitQuiet`, where Escape restores the value.

## 0.420.0: 2026-12-09

- Fix: PathNodeOverlay's vector strip has a ground (`--kol-surface-secondary`, the dock's). It had the overlay's shadow and line only, so its labels read over the artwork. Found by kol-fxr.

## 0.419.0: 2026-12-09

- From kol-fxr's ForksBackToKol: the canvas and the vector tool. Neither was run in a browser here; kol-fxr measures them on its bump.
- **PathNodeOverlay is the vector-edit tool when it is given `engine`** (PathNodeOverlayVectorTool): Move, Lasso, Bend, Cut, Erase, Paint and Width, several nodes selected, handle modes, nudge, with its strip, paint layer and width layer drawn here. `engine` is the app's own: the edit store (`getVectorEdit`, `setVectorEdit`, `resetVectorEdit`, `useVectorEdit`, `modeOf`, `otherHandle`), `bendSegment`, `cutPath`, `eraseSegment`, `shiftRegions`, `loopsOf`, `toggleRegion`, `segCount`, `widthAtPlace`. Also takes `addLayer` and `select`. With no `engine` it is the one-node editor as before. The file moved from `utilities/` to `organisms/` (the index export is unchanged).
- `hooks/pathMath.js` is kol-fxr's: `shiftNode` keeps a node's `mode` and `radius`, and `pathBounds` measures the drawn curve, not the anchors.
- CanvasEditor (CanvasEditorFxrViewport): new props `offset` (the frame's translate, virtual px), `view` and `onViewChange` (the view, controlled), `fpsKey` (default `'F'`), `cmdDragPan` (default `true`), `pinchStrength` (default 1). `customRatio` wins over a named aspect whenever given. The rulers and guides re-measure on pan, zoom and a frame moved by style, and take `[data-ruler-origin]` as their zero; `kol:zoom-fit` with `to: 'frame'` fits that element. The editor's wheel and pinch are kol-fxr's: Safari gesture events, deltaMode in px, a 25 step clamp, one update a frame.
- **BREAKING (look): CanvasEditor.** A frame with no `bgColor` draws no border (the border reads `--kol-canvas-line`, falling back to `--kol-oq-24`); the ruler corner is empty (it read "px"); the zoom chip is `Button tone="secondary" size="xs"`; a custom aspect's label reads "Custom, N"; ⌘-scroll zooms about 1.28x a notch (was about 1.16x).

## 0.418.0: 2026-12-09

- From kol-fxr's ForksBackToKol, what KOL's parts lacked against fxr's copies.
- **BREAKING (look, phone): `EditorShell docked` under 768** draws the `toolbar` in the column under the canvas, on the canvas fill, never over its foot; the rails' block is as tall as it holds, up to half the display (it was always half). EditorShellDockedPhone.
- **BREAKING (look): RailSwitcher's lit tile is the selected fill** (`--kol-ui-selected` and `--kol-ui-selected-ink`); it was the field wash with the plain ink. The mark wears it while its menu is open. Its tooltips open to the right and show a row's `shortcut`; `onSelect(row, element)` hands over the pressed button; new export `SwitcherTools`, a screen's own tools drawn in the switcher's `[data-switcher-tools]` slot. RailSwitcherSlotsAndLit.
- `SectionText pageHeader` takes `glyph`, a node drawn in place of the 40 folder. SectionTextPageHeaderGlyph.
- `LabeledControlSection` `variant="rail"` and `"editor"` take `collapsible`: a press on the head folds the section to its head (`data-collapsed`), a chevron shows on the head's hover. LabeledControlSectionCollapsible.
- ContentCard's record card: `file.coverSvg` is the cover when given; `fit="cover"` fills the cover (default `contain`); `file.icon` takes a drawn node; with `onMenu` the foot's cog and bin draw on a coarse pointer only. `fileAgo` and `fileDay` are in the index. ContentCardRecordCover.

## 0.417.0: 2026-12-09

- CommandOverlay `mode="shortcuts"`: a key in `shortcuts` that carries `run` keeps it, so Enter on its row runs it (the fold dropped `run`, so the sheet could only be read). `combo` is the drawn caps ("⌘Z"), not keymap grammar. Fix; from kol-fxr's ShortcutsSheetFromKol.
- SettingsSections keys a section by its place and label (or its `id`), so two sections with one label no longer collide (kol-fxr's two "Canvas" sections, SettingsWindowFromKol). Fix.
- RailSwitcher reads KOL's variables (`--kol-surface-secondary`, `--kol-ui-field`, `--kol-surface-on-primary`, `--kol-accent-primary`). It was written with kol-fxr's own utility names (`bg-panel`, `bg-field`, `text-text`, `outline-accent`), which no KOL sheet defines, so outside fxr the strip drew unfilled. Fix; found by kol-fxr's ForksBackToKol.

## 0.416.0: 2026-12-09

- NavRow: `icon` takes a drawn node as well as an icon name, and `as` names the row's element when it is neither a link nor a button (kol-workshop's rail).
- ContentCard's record card (`file`) selects before it opens: `onSelect(file)` takes the single click and `selected` draws the accent ring; the double click and Enter stay `onOpen`. The star shows on hover, focus and selection and stays lit while `file.starred`. `ratio` makes the card that shape, the cover filling it and the foot over its bottom edge. Needs kol-theme with the ring.
- **BREAKING (look): CommandOverlay draws `size="md"` by default** (fxr's search: field and rows 32, type 13 / 22); it was `lg`, which only media's search had been moved off. Pass `size="lg"` for the large window.

- CommandOverlay: `active` beside `results` means the host keeps the lit row (the grouped build), as `variant="kolbox"` did; folio passes it and no longer needs the theme word.

- MediaLibraryBrowse: the row size slider's button shows at every level in the row and column views, as the tile size slider does in the grid (it showed only at the top on the page, everywhere in the window). Not on a phone.

## 0.415.0: 2026-12-08

- **BREAKING: the alias `QuickLookHeader` is dropped.** It was `ModalHeader` under its old name, 30 days on the retirement ledger with no importer in the estate. Import `ModalHeader`.

- Media's search: a kind tab lists the bucket's files of that kind with nothing typed (it showed "Nothing to show"). CommandOverlay: pressing a tab leaves the typing in the field. A media client may seed `created` and `modified` from the upload date for files it already holds.

- Media's search rows read a date line where they read the folder path (plan-2026-12-08-default-on-roles 13.5): Edited or Created from a file's new `modified` and `created`, Uploaded when a client hands only `uploaded`. A client should record `created` once and `modified` on every replace.

- SettingsSections draws a `key` row with `KbdKeys`; `KbdKeys` draws ↵ as a glyph (13.7).

- **BREAKING (look): MediaPicker's window draws the page's crumb row, count line, size slider and search** (plan-2026-12-08-default-on-roles 13.2), through `MediaLibraryBrowse`'s new `outlets`. The window's own Breadcrumb, expanding search field and count line are gone; `formatSize` is no longer read. Media's search window is `size="md"` with four tabs that fit (13.3).

- **BREAKING (look and keys): MediaPicker's window draws the media page's own views** (plan-2026-12-08-default-on-roles 12.1): its rows, grid, columns and preview, its keys and its menu. The window keeps its head, crumb line, foot and `accept`. Opening a file (a double click) takes it when its kind is one the place takes. The window's own rows, pick tiles, columns and inline preview are in `_local/retired/175-media-picker-own-views/`.

- `MediaLibraryBrowse`: `chrome={false}` draws the listing alone; `query` hands it a host's filter. Media's search window passes `tabs` (All, then one per kind the bucket holds).

- 12 `IconFrame`s used as buttons are icon `Button`s (11.2): CloseButton's `hover={false}` form, PlaybackBar's five, PlayTile's disc, SettingsPanel's reset, the media head's Trash and Display settings, RecordManager's row button, the file rail's foot. `IconFrame` still takes `onClick`.

- `utilities/keyTravel.js`: the root carries `data-kol-keys` from a key that is not a modifier alone until the next pointer press (12.5). MediaTile imports it.

- TabsRow's track padding reads `--kol-tabs-track-inset`. CommandOverlay's tabs track scrolls when it holds more tabs than fit.

- **BREAKING (look): CommandOverlay is one build** (plan-2026-12-08-default-on-roles 9.1). A caller that passes no `groups` (`results`, `suggestions`, `shortcuts`) now gets the same window as one that does: the field with its key mark, the tabs track, grouped rows, the key legend. Its words are kept (`suggestions`, `tabs` with `id`, `selectLabel`, `enterLabel`, `onOpenResults`, `onBack`, `chips`, `expanded`, `onExpand`, `keepOpen` rows). `shortcutHint` is the field's key mark (`⌘K` in `search`, `false` for none). `anchor` is gone: no caller in the estate passed it. The old build is in `_local/retired/174-command-overlay-default/`.

- Components read `--kol-size-*` for a control's size (were `--kol-rung-*`): SearchInput's square and OptionRow's `xs` row. Needs the kol-theme release that carries the new names.

- **BREAKING: components name colour roles, not ladder steps** (plan-2026-12-08-default-on-roles). 134 ground and line utilities in 65 files are `bg-ui-field`, `-field-hover`, `-field-strong`, `-field-deep`, `border-ui-line` and `-line-strong` (were `bg-fg-*`, `bg-oq-*`, `border-fg-*`, `border-oq-*`); 195 text inks are `text-subtle` to `text-scream` (were `text-fg-*`). Icons stay on `text-oq-*`. Needs the theme of the same release.

- MediaPicker: Cancel, Use and the size button say `sm`, so they are 24 high in every skin (size-less they were 32 on Default).

- MediaPicker: Use carries the class `kol-media-picker-use`, the hook Default colours it by.

- Media explorer: the view switcher is the Media window's divided icon group (was its sunken form), and the row and tile size Sliders fold behind a button on the count line, as in the window. `SizeFold` moved to `MediaLibraryPages.jsx` and takes its Slider as a child.

- Button's glyph box reads the skin's density (`--kol-glyph-solo-*`, `--kol-glyph-adj-*`; `--kol-btn-icon` still pins one for a group) and its chevron is a 12 box in every theme; OptionRow's xs row reads `--kol-rung-xs` (kol-theme, one build per control).
- `sm` is 24 high (was 26, kol-theme): OptionRow's sm pad is 3px, OriginPicker's sm box loses its 1px pad on a fine pointer, ColorSwatch's `control-sm` is 24.
- A third glyph ladder, `INSET` (xs 12, sm 14, md 18, lg 22: about 56% of the pinned square, to the nearest even) with `insetGlyph(size)`, exported beside `SOLO` and `ADJACENT`: an icon alone in a cell that wants air round it, opt-in, never a default. RailSwitcher's spaces and fallback mark read `INSET.md`, 18 as before. Additive. The media explorer's header frames (lock, trash, settings) draw 14 (`iconSize={INSET.sm}`, was 16). Its trash and settings frames take `kol-ink-step` (ink to full on hover).
- ButtonSplit, the host-menu shape: `menuOpen` lights the ⌄ in the accent tint while the host's menu is open (BucketSplit passes it); `onRename` (with `renameValue`) makes the main half's press a rename field over the split, Enter or a press outside commits, Escape leaves. The shape now passes `size` to its two Buttons (was always md); BucketSplit asks for `sm`. Additive.
- The media explorer back to production (plan-2026-12-06-media-explorer-back): MediaLibraryPages' preview docks by default again (`previewPlacement="dock"`; reverts 9.1's default), the bucket field is `BucketSplit` (new molecule, moved out of MediaPicker and re-exported there), the tools and views are `ButtonGroup layout="joined" variant="icons"` (the views `tone="sunken"`), the preview's star and tags are parked, `onOpenSettings={false}` hides the gear, Space never presses a mouse-clicked button and closes a folder's Quick Look. MediaViewer's inline audio and video are KindPreview's play tiles. MediaPicker `layout` (`compact` default, `explorer` the explorer in a window, which takes the host's `settings`, `onSettingsChange` and `onOpenSettings`). ButtonGroup icons options take `dividerBefore`. FullscreenOverlay and Modal hand focus back only to an opener reached by the keyboard. Needs the kol-theme that ships with it.
- New `SearchPopover` and `HomeRail` (plan-2026-12-06-media-kolbox 10.1): kol-fxr's Home search panel and Home rail, built from KOL parts with the data as props, read live equal to fxr's. `NavRow` takes `iconColor` and `lit` (additive). Previews in the showcase, and the Controls set's fxr parts page sets each beside fxr's picture.
- ColumnBrowser's `inline` preview is Finder's (plan-2026-12-06-media-kolbox 9.1): the column after the last one fills the rest of the width, its content at the preview width and centred (`.kol-column-browser-preview-fill`); it no longer takes a drag handle. MediaLibraryPages' `previewPlacement` defaults to `inline` (was `dock`): a page that wants the docked pane passes `previewPlacement="dock"` (kol-website's media page, ticketed).
- One menu list (plan-2026-12-06-media-kolbox 8.2): every menu's rows go through `MenuList` (Dropdown's options and Combobox's, MultiSelect, ShapeDropdown, MenuFilter's active rows, LayerStack's add menu, AppItemMenuProvider's and MediaLibrary's context menus, MediaLibrary's view menus); a row takes `iconLeft`, `rowClass: null` (MenuRow's own row) and `tone` (additive). A multi-select Dropdown is MenuList's `choice`: each row's check in the lead column, no trailing ✓. Default 0 pixels changed (the bucket, Kinds and file menus diffed).
- Combobox `onCommit(text)` (additive): Enter commits the typed text and a picked row commits its value; `size` (unset sm). MediaLibrary's tag field is a Combobox on the bucket's tags (was an Input with a native datalist; Enter adds, comma-separated adds several). The preview pane's name, labels and values carry `.kol-preview-name`, `-label`, `-value` (plan-2026-12-06-media-kolbox 7.6, 6.1). Default changes in the tag field only (KOL's field and list in place of Chrome's).
- Tag: the × pulls in by its glyph's blank (less the fixed line's half), so the space right of it equals the space left of the label in every theme (plan-2026-12-06-media-kolbox 7.5).
- TabsTrack: a `choice` track fills its cell and shares it equally (plan-2026-12-06-media-kolbox 7.3); a track of tabs still hugs. Changes media's Skin and folio's Typeface and Theme rows in both skins.
- Text reads a role (plan-2026-12-06-media-kolbox 6.1): RailHeader's title, TabsRow's text tabs, SettingsPanel's section heading and MediaPicker's meta lines carry role hooks in place of their type and ink utilities; SettingsRow passes its label as written (the case is the theme's `--kol-label-case`, uppercase by default); SettingsSections `type: 'key'` draws a row's value as a `Kbd`; Kbd's box moved into its size classes. Needs the kol-theme that ships with it. Default unchanged except the Shortcuts tab, whose keys are now caps.
- NavRow `sm` reads `--kol-rail-row-h`, MediaPicker's window `--kol-window-media-w` and `-h` (the same 28, 820 and 656). Needs the kol-theme that ships with it.
- `Divider` `color`: a CSS colour in place of the ramp class. Rail's header rule and footer edge read `--kol-rail-rule` (unset fg-08 and oq-08). Default 0 pixels changed. Additive.
- ColumnBrowser's two preview frames and MediaLibrary's folder preview read `--kol-column-browser-preview-well` (unset their fg-04 and oq-04). Default 0 pixels changed.
- MediaPicker's regions (plan-2026-12-06-media-kolbox 5.1): the body, crumb row, listing and count row carry `data-region` (the listing `flush`), the columns a line read from `--kol-region-line-w`, the listing's well `--kol-media-picker-well` and `-r` (unset the surface and 8). Rail's over panel reads `--kol-rail-fill`, `--kol-rail-line`, `--kol-rail-line-w` and its scrim `--kol-rail-scrim`, each unset as before. Needs the kol-theme that ships with it. Default 0 pixels changed.
- `MediaPicker` is kol-fxr's editor Media window (plan-2026-12-06-media-kolbox 3.1): pick one file from a bucket in a ModalDialog, its data a `client` as MediaLibrary's; the bucket Dropdown, crumbs, Search, columns, rows and grid, the count line with the size Slider, Cancel and Use; `onSelect(url, { key, bucket, contentType, kind })`. BREAKING for the old name: it was a deprecated alias of `MediaLibrary variant="modal"` (`onPick`), which nothing imported; use that variant directly.
- `NavRow` `size="xs"` (24 high, the 16 glyph 8 in and 8 to the label) and a `trailing` slot. Additive.
- MediaLibrary `onMedia`: a Media button after Search in the tools well. Additive.
- MediaLibrary's header and count lines carry `.kol-media-head` and `.kol-media-foot` (kolbox draws its full-width bar lines on them). Same look by default.
- MenuItem's sm to lg row reads `--kol-menu-item-h` and `--kol-menu-item-px`, unset its 32 and 8, so a theme gives a composed row (ContextMenu's MenuRow) its menu's row. Same look by default.
- MenuItem: a single pick also draws a check before its label (`.kol-menu-pick-check`, hidden unless the theme shows it) and its dot sits in `.kol-menu-dot`, so a theme picks the mark by value. Default unchanged.
- MediaLibrary under kolbox looks like kol-fxr's media window (kolbox media as kol-fxr's media window, 2026-12-06), by variables only: the masthead title (`.kol-media-library-title`), the crumb row (`.kol-media-crumbs`, its casing now CSS: same strings, same look by default), the tool row (`.kol-media-tools`, `.kol-media-views`), the count line (`.kol-media-count`); ColumnBrowser's frame, lines and column width, OptionRow's md height and glyph ink and ViewToggle's icon well read new `--kol-column-browser-*`, `--kol-option-row-*` and `--kol-view-toggle-*` variables, unset as before. Needs the kol-theme that ships with it. 0 pixels change by default.
- `NavRow`: a Rail's places (a row you go somewhere from, not a tree's): 28 high, the 18 glyph and label in the ink, hover the field fill, `selected` lit in `--kol-ui-selected`, a count at the right. From kol-fxr's own NavRow (its `sm`). Additive.
- Media parts take their look from kol-theme variables (plan-2026-12-06-folio-in-kolbox W6): PlaybackBar's glyphs, clock and speed, ModalHeader's Quick Look name and facts, MediaPlayer's `Time:` line, KindPreview's notes, Figure's frame and MediaViewer's caption wear their own classes instead of type and colour utilities, and MediaLibrary's pages carry `.kol-media-library`. Needs the kol-theme that ships with it. Same look by default.
- CommandOverlay: a row's `highlights` (kol-search's [start, end] ranges) now underline in the grouped build too, and a row with a `body` underlines its `bodyHighlights`; a host no longer marks its own labels.
- Table `list` sorts and links: a column's `sortKey` with `sort`, `dir` and `onSort(key)` makes its header a button (the sorted one in the ink with its 12 arrow), and `rowHref` with `linkComponent` makes each row a link. `catalog` (never published) is retired into it and draws `list`. The column list drops its empty leading column, sits its cells on the page gutter with the hover fill 12 past it, and rules its head.


- Table `catalog`, ContentCard `book` and ReadingContinue read kolbox's UI type roles (`kol-ui-*`) for their interface text instead of folio's `kol-reader-*` (label to section, meta to help, meta-sm to meta, row to rail-title, shelf to title); display titles keep theirs.

- Table `catalog` is built on Table's list anatomy: one grid for head and rows, `role` table, row and cell, a 64 row 12 in at each side so the hover sits around the cells (it was cut at the first and last), rows 4 apart with no rules, the KOL list hover (`fg-04`, radius 8).


- TabsRow `variant="track" choice`: the track as a setting, a group of pressed buttons named by `ariaLabel` (not tabs). A pick-one (Sort by, Miter Round Bevel, Off and On) is a segmented control, and this is its one home.
- ButtonGroup `layout="joined" variant="track"` (and `kolbox` or `folio` with a `value`) is RETIRED into it, on the retirement ledger; until callers move it draws through TabsRow's track, so a long label keeps its 12 a side instead of running to the edge (folio's Sort by).

- `LabeledControlSection variant="editor"`: the rail section of kol-fxr's writer (folio's editor, plan-2026-12-06-folio-home 4.2): the rail section with its rows inset 16 left and 8 right, the field pair on two equal columns and a 16 icon column, and a headless section 16 down. `rail` is unchanged.
- `StatusBar variant="page"`: the page's foot of kol-fxr's writer: 40 high, 24 in, 24 between cells, no rule over it, in the frame's weight. Needs kol-theme's `.kol-status-bar--page`. The default bar is unchanged.
- `CanvasRuler variant="plain"`: kol-fxr's rulers: no ticks, each number centred on its position, the hairline marked `data-ruler-edge`. Needs kol-theme's `.kol-canvas-ruler--plain`. The default is unchanged.
- `RailHeader docked size="sm"`: 64 high (8 under the line, was 9), Figma's file header as kol-fxr re-measured it.
- `CanvasRuler`: `axes="h"` draws the top ruler alone, no left bar and no corner (folio's editor page ruler, after kol-fxr's writer, plan-2026-12-06-folio-home W4). The default, `both`, is unchanged.

## 0.414.0: 2026-12-06

Folio's own parts come home (plan-2026-12-06-folio-home W1.1). Needs kol-theme 0.263.0 for their look.

- `ReadingContinue`, new: a book partway through and the way back in (folio's continue card, which it drew twice): `media`, `eyebrow` with `end`, `title`, `meta`, `progress` with `progressLabel` and `progressText` over the ProgressBar, `onResume` and `resumeLabel` (a Button with its arrow), `note`.
- `Table variant="catalog"`: a catalogue whose every row links to its item (folio's table of books): `columns` ({ header, width, render }), `rows`, `rowKey`, `rowHref`, `linkComponent`, `empty`.
- `ContentCard variant="book"`: the cover card (folio's), the cover over the title, meta and label, the whole card a link (`href`, `linkComponent`).
- `SectionText`: `inline` draws the numbered section head, eyebrow, headline and meta on one baseline row; `metaClass` replaces the meta's class.

## 0.413.1: 2026-12-06

- `TabsRow variant="track"` at sm: each tab sizes to its label and keeps its 12 padding. It took an equal share of the track, so "All" sprawled and "Sans Serif" lost its padding (kol-website). md, the mode track stretched to a width, still shares it equally.

## 0.413.0: 2026-12-06

- A Tooltip with no `placement` in a rail's head opens under its trigger again, not level at its left over the neighbouring button. The head is `[data-rail-head]`: RailHeader's root and a LabeledControlSection's head row carry it; an app's own rail top can too. A rail's rows keep the tip at the left (lobby: TooltipRailHeadOpensUnder).

## 0.412.0: 2026-12-06

**BREAKING: ten aliases dropped** (the retirement ledger, R3: past 30 days, nobody in the estate imports them).

- `AudioPlayer`: use `MediaPlayer variant="audio"`; the label is yours to draw.
- `AudioPreview`: use `MediaPlayer variant="audio"`; `onDuration(s)` is `onMeta({ len })`.
- `AudioSheet`: use `MediaPlayer variant="audio" frame={…}`; `onDuration(s)` is `onMeta({ len })`.
- `VideoSheet`: use `MediaPlayer variant="video" frame={…}`, same props.
- `HlsVideo`: use `BackgroundVideo`, same props.
- `Logomark`: use `VectorLoader`, same props. kol-shell before 0.143.0 re-exports `Logomark` from here: bump kol-shell with this.
- `MobileTabBar`: use `TabsRow variant="stacked" placement="phone"`, same props; `TABBAR_H` comes from TabsRow.
- `PAGE_HEADER_ROLES`: use `SECTION_TEXT_LEVELS`.
- `PanViewport`: use `CanvasEditor panEnabled`.
- `RotaryDial`: use `Knob`, same props; the `./atoms/RotaryDial` deep path is dropped with it.

Also in this version, from the `pnpm validate` pass (plan-2026-12-06-validate-green W4). Needs kol-theme ≥ 0.258.0 for the three radius steps below.

- **The site rail shows the KOL Tooltip, never the browser's.** A nav node's `title` in `NavRail variant="site"` is drawn as a `Tooltip` beside the row; a category's `title` replaces its label in the tip when the rail is expanded. A node with no `title` is drawn as before.
- `VariantsControl`'s "Drag to move" hint is a `Tooltip`, hidden while its panel is open.
- Corners read the scale: the reader's code block `--kol-radius-3`, its quoted passage `--kol-radius-14`, the settings window `--kol-radius-20`, and six 4px corners `--kol-radius-4`. Nothing changes size.
- `Menu`, `TabsDocument` and `FindBar` no longer list `variant` in their signature. It did nothing before and does nothing now.
- Two icons take their ink on the opaque ladder: the upload tile's plus (`oq-48`) and the site rail's external-link glyph (`oq-24`).
- `ColumnBrowser`'s docstring sits above `ColumnBrowser`. Comments only: 118 header comments open with a short description.

## 0.411.0: 2026-12-05

**A Dropdown's root is the control's height.** The `Dropdown` and `MultiSelect` roots are `inline-flex align-top`, no longer `inline-block align-middle`. The inline-block root made a line box of its own around the trigger, so an sm root was 27 with the trigger 1 down and an xs root was 26 with the trigger 4 down, in every parent. A block parent then added a fraction more. Measured at 2x with getBoundingClientRect in the showcase's body text, row height then trigger top:

- sm, before: block 27.156 / 1.156, LabeledControl 27.156 / 1.156, grid 27 / 1, flex row 27 / 1, inline in a sentence 27.156 / 1.156. After: 26 / 0 in all five.
- xs, before: block 26.656 / 4.656, LabeledControl 26.656 / 4.656, grid 26 / 4, flex row 26 / 4, inline 26.656 / 4.656. After: block 24 / 0, LabeledControl 24 / 0, grid 26 / 0 (the grid row is the 26 input beside it), flex row 24 / 1, inline 25.594 / 0.
- md and lg: 32 and 40 in every parent, before and after. Widths unchanged at every size.

Two costs, accepted. An xs Dropdown in a block parent makes a 24 row, not 22, because the parent's text line is taller than the control. An inline Dropdown sits on the top of its text line, not its middle.

## 0.410.0: 2026-12-05

**BREAKING: an identity mark's name no longer draws in `RailSwitcher markIcon` or a string `mark.icon`** (the `app` card and row through `useAppItem`, the record card's `file.mark`), because kol-icons 0.81.0 dropped the identity set. Both still name your icons. Pass the mark as a node instead: `mark={<IconIdentity name="fxr" size={18} />}`, `mark.icon` as `<IconIdentity name="fxr" size={20} />` (kol-identity). Comments only in this package; the alias window announced in 0.408.0 is closed early, on his word.

## 0.409.0: 2026-12-05

**`iconComponent` on `TabsRow` and `MenuFloatRows`: the rail and nav glyphs take the host's renderer** (AppHub's seam and contract: an `ElementType` given `{ name, size, className }`, default kol-icons `IconLoader`). TabsRow draws its tabs' `icon` names through it (stacked and underline); MenuFloatRows its rows' and actions'. Not passed, nothing changes. AppFloatNav (kol-shell) hands its own through both, so an app's mark is its renderer's, never a name a base looks up.

## 0.408.0: 2026-12-05

**The bases take a mark, they do not fetch one** (plan-2026-12-05-brand-side-leaves-foundry-retires W5.1; the identity marks moved to `@kolkrabbi/kol-identity`).

- **`RailSwitcher mark`:** the host's own mark as a node, drawn in the 32 tile at 18 where `markIcon` drew it (`mark={<IconIdentity name="fxr" size={18} />}`). `markIcon` is read when `mark` is not passed; an identity mark's name there is an alias until 2027-01-04.
- **`mark.icon` takes a node** on the `app` card and row and on the record card's `file.mark` (the 20 box, the record card's 16 with `.kol-icon-hairline`, as the name drew). A string still names your icons; an identity mark's name is an alias until 2027-01-04.
- Comments only: the foundry package's mentions say it retired (SectionHeader, KindPreview, LoaderOverlay, the barrel), and VectorLoader's path example reads kol-identity.

## 0.407.0: 2026-12-05

**InputMode, OriginPicker `flow`, and the icon ButtonSplit's 24 rung** (kol-fxr's SelectionHeadSplitAndFigmaGaps). Needs kol-theme 0.254.0.

- **`InputMode` (new):** an Input with a mode menu at its end, Figma's W, H and gap fields. `modes`, `mode`, `onModeChange`, and `modeTag` to show the mode's label in place of the chevron; every Input prop passes through.
- **`OriginPicker flow="horizontal" | "vertical"`:** auto layout's alignment box, two field rows tall, the picked point drawn as three accent bars across the flow. With no `flow` it is the nine dots as before.
- **`ButtonSplit iconOnly size="sm"`:** the 24 rung (24 tile, 16 glyph, 16 by 24 chevron half). The default stays 32.
- **`ButtonSplit tooltipPlacement`:** for both halves' tooltips. A `Tooltip` with no `placement` reads the theme's `--kol-tooltip-placement`.
- `Menu` no longer marks a returned trigger `data-focus-returned`; kol-theme 0.254.0 does not read it.

## 0.406.0: 2026-12-05

**A menu row's gap is the theme's.** Pairs with kol-theme 0.253.0 (lobby KolboxDefaultsFxrStillSets).

- MenuRow spaces its parts by `--kol-menu-row-gap`, unset 8 as before. kolbox sets 4 after a leading icon outside the `lg` menu. Nothing else draws differently.

## 0.405.1: 2026-12-05

**Menu marks the trigger it hands the focus back to.** Pairs with kol-theme 0.252.1.

- When a menu closes and the focus returns to its trigger, the trigger carries `data-focus-returned` until the focus leaves it. kolbox uses it to draw no ring after Escape; nothing else reads it.

## 0.405.0: 2026-12-05

**kol-fxr's plan 94 tickets, and the float style's names are `app`.** Needs kol-theme ≥ 0.252.0: the parts read `--kol-app-*` and the list row weight from there.

- **Avatar `ring` sits inside the disc:** a 1px line pulled in by its width, so it draws over a photo and a ringed 24 measures 24 by 24 (it was outside). Its colour is the theme's `--kol-avatar-ring`, unset the ui line it was (lobby AvatarRingInsideAndAccountChip).
- **Input `stepper`:** an up and a down arrow at the field's right end, each a press of the field's own ArrowUp or ArrowDown (by 1, Shift 10, then the commit). Needs `onCommit`; out of the tab order; focus stays in the field (lobby InputKolboxInterAndStepArrows).
- **Menu `size="lg"`:** rows 40 high, Figma's Create menu. A row's leading icon sits in a column the theme sizes (`.kol-menu-lead-icon`, `--kol-menu-icon-w`: 16, kolbox 24), so rows align (lobby MenuKolboxAsFigma).
- **A long name in a menu trigger is cut with an ellipsis** and the chevron keeps its place; a Button's label can shrink inside a width its caller sets, its glyphs never do (lobby ButtonKolboxTriggerPillFocus).
- **OptionRow:** the hint and the leading mark are their own parts (`.kol-option-row-hint`, `.kol-option-row-lead`), so the theme sets their type and column; lg's vertical pad reads `--kol-option-row-py-lg`, unset 10 as before (lobby OptionRowAndTagSearchRows).
- **TreeRow `list` `leading`:** a control before the name (a 20 IconToggle), drawn beside the row's button, never inside it, 4 in, the name 28 in. `className` and the other props stay on the button (lobby TreeRowListLeadingSlot).
- **The float style's names are `app`:** every part that wore a `kol-float-*` type class or read a `--kol-float-*` token or `--kol-font-family-float` now wears `kol-app-*` and reads `--kol-app-*` and `--kol-font-family-sans`. Names only: nothing renders differently.

## 0.404.0: 2026-12-03

Needs kol-theme ≥ 0.248.0.

- **IconFrame `color` and `size="3xs"`** (lobby IconFramePaletteColorAnd16): a palette fill (blue, teal, green, yellow, red, orange, purple, neutral) with the glyph in the ink that reads on it, and the 16 mark rung at radius 2 with a 12 glyph. Unset, as before.

## 0.403.0: 2026-12-03

Needs kol-theme ≥ 0.247.0. kol-fxr's plan 90 § 4.9 follow-ups, batch three.

- **Input `unitQuiet`** (lobby InputBareUnitQuiet): under `variant="bare"` the unit in the affixes' muted ink, 2 after the value; unset as before.
- **MediaTile pick `nameInside`: a column** (lobby MediaTileNameInsideColumn): the picture at its own size, the caption under it, both centred.
- **OptionRow `height` is the whole height** (lobby OptionRowFitsControl24): border inside it, so `height={24}` with a 24 control is 24; 28 and 56 rows measure as before.
- **TabsDocument `trailing`** (lobby TabsDocumentTrailingSlot): a node inside the strip at its right edge, on its ground and over its line.
- **ToolRailSlot `filled`, `iconSize`, `variant="action"`, `join`** (lobby ToolRailSlotFilledAndGlyphSize): the dock's slot unchanged unset.

## 0.402.0: 2026-12-03

Needs kol-theme ≥ 0.246.0. kol-fxr's plan 90 § 4.9 follow-ups, batch two.

- **Button `narrow`** (lobby ButtonIconOnlyOutlineKolbox, follow-up): a labelled button 8 in at the sides, any rung (Figma's lg); folio's labelled lg keeps 12, so both ship.
- **CommandOverlay `size="md"`** (grouped; lobby CommandOverlayKolboxSizes): Figma's quick actions window, panel 586, field and rows 32, type 13 / 22 at 450, tabs 24; `lg` as before.
- **MediaTile pick: `aspect`, `nameWrap`, `nameInside`, rest props** (lobby MediaTilePickAspectAndName): `aria-label`, `title` and `data-*` land on the button.
- **OptionRow `leadingLabelled`, `height`, a focus line** (lobby OptionRowLeadingReachable).
- **SwatchStack: the four names as props and `variant="square"`** (lobby SwatchStackLabelsAndSquareChips).
- **TabsDocument `closeLabel`, middle press closes, `shrink`** (lobby TabsDocumentCloseLabelAndMiddlePress).

## 0.401.0: 2026-12-03

Needs kol-theme ≥ 0.245.0. kol-fxr's plan 90 § 4.9 follow-ups, batch one.

- **AccountMenu compact `showName`: fixed** (lobby AccountMenuCompactShowNameCaret): picture, caret, then the name 8 after; under kolbox the caret's disc lay over the name's last letters.
- **ButtonSplit `groups` and `onSelect`** (lobby ButtonSplitMenuGroups): the ⌄ opens the one `Menu` (rules between groups, checked rows) in every shape that opens its own menu; `items` as before.
- **Breadcrumb `size="lg"`** (lobby BreadcrumbTopBarSize): the browser top bar's path; `sm` as before.
- **New export `ToolRailSlot`** (lobby ToolRailSlotToComponent): the dock's slot moved from kol-shell, same API and markup.
- **Input `variant="bare"`: `minChars`** (default 6) **and the unit in the value's type** (lobby InputBareNarrowAndUnit).

## 0.400.0: 2026-12-03

Needs kol-theme ≥ 0.244.0. A part sets its mode (plan-2026-12-03-color-styles-and-ladders W1.2).

- **MediaViewer** chips, caption and position set the dark mode on themselves and take the plain steps (they always sit on the black scrim). On a dark page they now draw light ink, where the retired inverse ink drew dark ink on the scrim; on a light page the white shifts slightly (#fcfbf8 to #fafafa, kolbox #f9f5d7 to #ffffff).
- **ContentText** `card` (the showcase drawer) reads the inverse surface's ink directly, the same colors as before.

## 0.399.0: 2026-12-03

- **New export `Breadcrumb`** (moved from kol-shell; user ruling: a control, not a frame, and kol-fxr imports kol-component alone). Same API, markup and classes as kol-shell 0.138.0's; its look stays in kol-theme `.kol-breadcrumb`.

## 0.398.0: 2026-12-03

Needs kol-theme ≥ 0.243.0.

- **ButtonSplit `iconOnly`: `variant="tool"` and `variant="action"`** (lobby ButtonControlSize32 follow-up, his ruling: both hovers ship). `tool`, the default, is the look as it was (Figma's dock, the hovered half fills alone); `action` is fxr's SplitButton (a hover on either half fills both, outer corners 5 and square where they meet, open the ⌄ in the accent tint and the main half unfilled). `kolbox` and `folio` draw as before.

## 0.397.0: 2026-12-03

Needs kol-theme ≥ 0.242.0. Amendments from kol-fxr plan 90 § 2.1.

- **ButtonSplit `iconOnly`: `iconSize` and `filled`** (lobby ButtonControlSize32, amended): the main glyph's box (22 as before) and the fill at rest on both halves; the hover stays per half.
- **AccountMenu compact: the chevron has its own box** (lobby AccountMenuShowsName, amended), which kolbox draws as a disc over the picture's edge; the default theme is unchanged.

## 0.396.0: 2026-12-03

- **Avatar: a 24 rung, `ring` and `onRemove`** (lobby AvatarSize24RingRemove, kol-fxr). `size="24"` is a 24 disc (no size name owns 24, so the rung is named by its px, as `--kol-ctl-24`). `ring` draws a 1px line outside the disc in `--kol-ui-line`, `--kol-oq-08` where a theme does not set it, so the disc keeps its size. `onRemove` makes the avatar a `<button>` named by `removeLabel` (default `'Remove picture'`): the overlay scrim and the `x` over the disc, opacity 0 at rest, 1 on hover and keyboard focus. Every existing call draws as before.
- **Button: kolbox `lg` is 32** (lobby ButtonControlSize32): a labelled `size="lg"` button 32 high, an icon-only one a 32 square with a 20 glyph; xs, sm and md stay 24. The default theme is unchanged.
- **Button `variant="field"` and `muted`** (lobby ButtonFieldVariant): a field-looking button that opens a popover; left-aligned, fills its cell, an `iconComponent` node is its leading swatch (no icon name needed), the label truncates; `pressed` or `aria-expanded` draws a 1px accent line inside; `muted` the label in oq-64.
- **MenuTrigger `leading`, `chevron`, `size`; Menu `head`; new export `MenuHead`** (lobby MenuTriggerLeadingAndMenuHead): `leading` a node before the label in place of `icon`, `chevron` the small chevron after it, `size` now honoured (default sm, as it always drew). `head` sits above the search and rows and stays put while they scroll; `MenuHead` draws an avatar centred over a label. AccountMenu's icon-only trigger no longer passes its `size`, so it stays the sm it always drew.
- **AccountMenu `showName`** (lobby AccountMenuShowsName): the name beside the circle inside the one trigger, 8 after it, truncating; the trigger fills its row. Both forms; the full form's trigger is MenuTrigger with the circle as `leading`.
- **Input `variant="bare"`** (lobby InputIconGapAndBareVariant): no chrome, as wide as its text (6 characters at least), the row's type and ink, no focus line; `onCommit` as every Input. kolbox md with a glyph takes 8 in and 10 to the text (kol-theme).
- **IconToggle `size="2xs"` and `tone="accent"`** (lobby IconToggle2xsAccentTone): 20 square with a 12 glyph; the on ink the accent. kolbox draws off in oq-64, the ink on hover, the accent's 1px focus line; still no ground.
- **OptionRow `description` and its theme values** (lobby OptionRowKolboxSelectedAndDescription): a muted second line under the label; the row's height at xs, padding, type, inks and fills are `--kol-option-row-*` (its type now its own rule, the same mono 12 or 14 by default). kolbox: 24, 8 in, the UI text, the field on hover and active, selected the accent tint with the accent ink. `ROW_FILL` and `ROW_HEIGHT.xs` read the same properties first.
- **CloseButton `variant="media"`** (lobby CloseButtonOverMedia): the round 44 close over full-screen media, on the overlay scrim, the white `x` at 20 in every theme, one step darker on hover, a white focus line.
- **TabsRow `orientation="vertical"`** (lobby TabsRowVerticalWithNote): the tabs in a column, `aria-orientation`, up and down keys (wrapping), a tab's `note` under its label, the lit tab on the field with a 2 by 18 accent bar.
- **TabsDocument: a tab's `pinned`, `dragRegion`, `inset`** (lobby TabsDocumentPinnedTabAndDragRegion): a pinned tab is icon only, a 40 square, no close, not draggable, its label the tooltip and name; `dragRegion` attributes go on the strip and its empty space; `inset` is space before the first tab.
- **New export `ButtonGrip`; `usePointerSort` exported** (lobby ButtonGripPart): the handle a row is reordered by, 20 wide by its row's height, the 12 grip glyph; `onPointerDown` starts the host's drag, ArrowUp and ArrowDown call `onMove(-1 or 1)`. StepList's grip is now ButtonGrip, so its rows also move by key.
- **New export `SliderStops`** (lobby SliderStopsGradient): the stops of a gradient over its bar; each stop a keyboard slider (Left and Right 1 %, Shift 10 %, Delete above `min`), a press on the bar adds, a drag 32 off removes. Holds no state.
- **MediaTile `variant="pick"` and `disabled`** (lobby MediaTilePickVariant): a real button pressed once to pick, `aria-pressed`, no second-press open, no more button, no marquee; hover the field, picked the accent tint.
- **SwatchStack `onPick`** (lobby SwatchStackPickPerChip): a chip's own press picks its paint with `aria-pressed`; without it every chip swaps as before.
- **Tag: the dismiss is named and reachable** (lobby TagDismissNamedAndReachable): a real button named `removeLabel` (default "Remove <text>") in the Tab order; with `onRemove` alone the tag is a span (it was a button that did nothing), with `onClick` too the label and the dismiss are sibling buttons.
- Needs kol-theme ≥ 0.241.0.

## 0.395.0: 2026-12-02

- **The confirm, prompt and form footer's cancel takes a ground** (lobby ConfirmCancelHasNoGround, kol-fxr): it was `tone="ghost"`, bare text beside the filled OK, so a cancel that is a real second choice (`cancelLabel: 'New file'`) read as a label. It is now `tone="secondary"`: the page surface in the default theme, the field in kolbox. OK is unchanged. No new option.

## 0.394.0: 2026-11-29

The theme words leave the names (plan-2026-11-29-one-set-fold W6). Names only: nothing renders differently. Needs kol-theme ≥ 0.240.0. Every old name keeps working until 2026-12-29 (the retirement ledger, Theme names).

- **Attributes:** `data-kolbox-overlay` → `data-overlay` (every layer stamps both; the layer stack counts a layer carrying either, so a host's own layer with the old name still counts); `data-kolbox-popover` → `data-panel-shell` (PanelShell stamps both); `data-kolbox-menu` → `data-menu-panel`, already on the same panel (Popover's `over` placement reads it; Menu stamps both); `data-kolbox-search` → `data-search-panel` (CommandOverlay's grouped panel stamps both).
- **Module:** `utilities/kolboxGlyph` (`KolboxGlyph`) → `utilities/IconGlyph` (`IconGlyph`); the old module re-exports it. It draws `kol-icon-hairline` and `kol-chevron` (was `kol-kolbox-icon`, `kol-kolbox-chevron`).
- **Classes on the markup:** `kol-kolbox-surface` → `kol-overlay-surface` (Toast, CommandOverlay), `kol-kolbox-icon` → `kol-icon-hairline` (ButtonSplit, SwatchControls), `kol-kolbox-row` → `kol-ui-row` (FindBar), `kol-folio-meta` → `kol-reader-meta` (CodeBlock, Figure). `kol-dd--kolbox`, `kol-dd-caret--kolbox`, `kol-menu-row--kolbox`, `kol-tabs--kolbox-sm` and `kol-tree-row--kolbox` stay on the markup as kol-fxr's hooks (on the ledger since W3 and W5).
- **Properties read:** ColorInputRow's height `--kol-kolbox-ctl` → `--kol-ctl`; SettingsPanel sets `--kol-field-pair-cols` (was `--kol-kolbox-row-cols`); FieldPair still reads `--kol-kolbox-row-cols` first, so a host section that sets it lands.
- Internal names in TimelineDock: `TimeCellKolbox` → `TimelineTimeCell`, `RowToggleKolbox` → `TimelineRowToggle` (not exported).

## 0.393.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W5: Table, TreeRow, ContentCard, SectionText, CodeBlock, Figure, ColorPickerPopover). Needs kol-theme ≥ 0.239.0. After this, no file in kol-component branches on `variant === 'kolbox'` or `'folio'`.

- **New export `FileTable`** (organism): kolbox's file list, Table's `variant="kolbox"` without `columns` until now, same props (`rows`, `sort`, `onOpen`, `onStar`, `onSettings`, `onRemove`, `onMenu`).
- **Table `variant="list"`**: kolbox's `columns` list under a plain name. The default and `simple` tables are unchanged.
- **TreeRow `list`**: kolbox's ListRow under a plain prop; the search modal's rows draw it. The default float row is unchanged. `kol-tree-row--kolbox` rides along on the row as a hook for kol-fxr's CSS.
- **ContentCard**: a `file` draws the record card (kolbox's file card). **SectionText `pageHeader`**: kolbox's title row. **CodeBlock `header`**: the 36 header with the language and Copy. **Figure**: a `src` draws the image figure. **ColorPickerPopover `variant="panel"`** and **`variant="swatches"`**.
- **Aliases** (retirement ledger): `variant="kolbox"` and `"folio"` stay accepted on all seven and draw the plain builds above; every kolbox caller draws as before, and the default theme measures as before.
- **Fix**: SwatchGrid keys a swatch by its place, so a page whose tokens resolve to one color twice (the panel picker) logs no duplicate-key error.
- **BREAKING (look, folio):** Folio's own builds of TreeRow, Table, ContentCard and SectionText are gone: `variant="folio"` draws `list`, the `list` table, the default card and the default block. apps/folio draws those pieces itself. Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w5.jsx`.

## 0.392.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W4 run 2: EditorShell, TimelineDock), and the lobby ticket TooltipUnderOpenLayer. Needs kol-theme ≥ 0.238.0.

- **Tooltip does not open over an open layer** (TooltipUnderOpenLayer, kol-fxr): while a Menu, a Dropdown's list, a PopoverPanel or a ModalDialog is open, a tip whose trigger is outside it does not open, and one already up closes; a trigger inside the open layer still shows its tip at the theme's delay; a trigger with `aria-expanded="true"` never opens its tip. This reaches every DS tip (the auto tip on icon-only Buttons, TabsRow, NavRail). `layerStack.js` keeps a list of open layers apart from the keyboard stack (`openLayer`, `subscribeLayers`, `layerCovers`): `PopoverLayer`, every floating-ui panel `PopoverPanel` draws and `ModalDialog variant="settings"` register; which layer answers Escape and Tab is unchanged. A consumer can drop its `disabled={open}` stopgaps.
- **EditorShell `docked`**: kolbox's shell under a plain name (whole Rails, a floating `toolbar` and `canvasFooter`, phone stacking); its canvas `--kol-editor-canvas-bg` and text from the theme. The default two-rail build is unchanged.
- **TimelineDock `layers`**: kolbox's layer timeline under a plain name (keys in seconds, eye and lock, zoom, expand), 200 high (`--kol-timeline-h`), its lines and fills from the theme. The default dock is unchanged.
- **Aliases** (retirement ledger): `variant="kolbox"` and `"folio"` stay accepted on both and draw `docked` and `layers`; every kolbox host draws as before, and the default theme measures as before.
- **BREAKING (look, folio):** Folio's display-only timeline is gone: `TimelineDock variant="folio"` draws `layers`, which reads `time`, `duration` and `keyframes`, not Folio's `t` and 0..1 `keys`. Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w4b.jsx`.

## 0.391.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W4 run 1: Rail, RailHeader, RailSwitcher, LabeledControlSection, StatusBar). Needs kol-theme ≥ 0.237.0.

- **Rail `mode="docked"`**: kolbox's rail under a plain name, a frame always at its edge (`header`, scrolling body, `footer`, `collapsed`), 240 wide (`--kol-rail-docked-w`), its edge line `--kol-rail-line` set by the theme. `over` and `push` are unchanged.
- **RailHeader `docked`**: kolbox's header (`leading`, `size` md or sm). Unset, the default title line, unchanged.
- **LabeledControlSection `variant="rail"`**: kolbox's rail section (the rule, the 40 head, inset rows). The default and `settings` sections are unchanged.
- **RailSwitcher** and **StatusBar** are one look each, their line `--kol-rail-line`; `variant` is accepted and does nothing.
- **Aliases** (retirement ledger): `variant="kolbox"` and `"folio"` stay accepted. Rail, RailHeader and LabeledControlSection read `kolbox` as the new plain build, so every kolbox host draws as before; the default theme measures as before.
- **BREAKING (looks, folio):** Folio's own bare Rail, section group and 40 status bar are gone: `Rail variant="folio"` draws `docked`, `LabeledControlSection variant="folio"` the default section, `StatusBar variant="folio"` the one bar. apps/folio draws its library aside itself. Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w4a.jsx`.

## 0.390.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W3 run 3, the last of W3: CommandOverlay, ShortcutsOverlay, SelectionOverlay, ReadingContents). Needs kol-theme ≥ 0.236.0.

- **CommandOverlay** picks its build by what it is passed: `groups` (or `mode="commands"`, the command list from `results`) draws the grouped search modal (kolbox's, the host keeping `active`, `tab`, `empty`), width `--kol-command-w`; anything else the default build, unchanged. `variant="kolbox"` and `"folio"` are accepted and ask for the grouped build, reading `results` as groups, so every kolbox host draws as before.
- **ShortcutsOverlay `variant="search"`**: the keymap in the grouped search modal (was `variant="kolbox"`). `overlay` and `rail` are unchanged.
- **SelectionOverlay `variant="corners"`**: the line, four corner squares and the size chip (was `variant="kolbox"`); unset, the default build, unchanged.
- **ReadingContents** is one build; Folio's parts are optional props: `eyebrow`, `title` (the list's head, `count` at its right), `sections` under the current chapter, `headings`, `empty`, `linkComponent`, `progressText`. A caller passing none of them draws as before. **TocRow** takes `linkComponent`.
- **Aliases** (retirement ledger): the theme words above stay accepted. Toast had no branch and is unchanged.
- **The prompt's field sets words in the sans**: `useModal().prompt` and the form prompt pass `text` on their Input, so in the kolbox theme the placeholder and typed value are Inter 11 / 16; a value field at `sm` elsewhere stays mono (lobby KolboxPromptFieldText).
- **BREAKING (looks, folio):** Folio's own search modal, command list, key list and reader contents are gone; `variant="folio"` draws the one build in the theme's look (Folio wears the kolbox theme). Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w3c.jsx`.

## 0.389.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W3 run 2: ButtonGroup, ButtonSplit, AccountMenu, TabsRow, TabsDocument, FindBar). Needs kol-theme ≥ 0.235.0.

- **One markup per part, its look the theme's** (kol-theme's `--kol-btn-group-*`, `--kol-btn-split-fill`, `--kol-account-chip-fill`, `--kol-tabs-track-*`, `--kol-doctabs-*`, `--kol-find-bar-line`): the default theme measures as before; `[data-theme-variant="kolbox"]` draws kolbox's, the same as the old `variant="kolbox"`.
- **New plain builds:** ButtonGroup `layout="joined"` `variant="icons"` (each option its own action) and `variant="track"` (a choice on the tab track); TabsRow `variant="track"` (sm and md); AccountMenu `compact` (the chip, no menu). ButtonSplit picks its shape by what it is passed: its own menu from `items` at `placement` (unchanged default, `bottom-end`), `onMenu` the host's menu with the narrow ⌄, `iconOnly` the tool dock's slot for every caller.
- **TabsDocument** and **FindBar** are one build each (the old kolbox ones); `variant` is accepted and does nothing.
- **Aliases** (retirement ledger): the theme words stay accepted. ButtonGroup `kolbox` and `folio` draw `icons` without a value and `track` with one; TabsRow's draw `track`; AccountMenu `kolbox` draws `compact`; ButtonSplit `kolbox` the `onMenu` shape, `folio` the default. `kol-tabs--kolbox-sm` rides on the sm track as a hook for kol-fxr's touch height. AlignmentGrid's strips name `variant="icons"` (the bridge is gone).
- **BREAKING (looks, folio):** Folio's own ButtonGroup rows, split, document strip (TabsDocument's old default) and find bar are gone; `variant="folio"` draws the one build in the theme's look (Folio wears the kolbox theme). Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w3b.jsx`.

## 0.388.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W3 run 1: the Menu fold, with MenuList, Dropdown, DropdownStepper and ParamBindDot). Needs kol-theme ≥ 0.234.0.

- **One Menu.** The three menus (the default engine, kolbox's and Folio's) are one `Menu` on one engine (floating-ui) with one return path. It keeps everything the default did (`trigger`, `items`, composed rows, `search`, `fused`, a point `anchor`, the tone carried onto the panel) and gains kolbox's: an `anchor` element, ref or box with `open`, `onClose` and `placement` (bottom-start, bottom-end, left-start, right-start, `over`), `groups` (`[[row], { title, rows }]`, rows with `check`, `shortcut`, `tag`, `submenu`, `highlighted`, `inset`), `onSelect(row)`, flyouts as a child menu beside the panel, typeahead, and the scroll foot. With no trigger and no anchor the panel hangs under the element it is rendered in.
- **The keys, every menu:** the panel takes focus on open; the arrows move the lit row (`data-active`), Enter picks, ArrowRight and ArrowLeft open and close a flyout, a letter jumps, Escape closes the topmost menu only; closed from a trigger, the focus goes back to it. A press outside skips a menu or layer opened later and spends a press on `[data-canvas]`.
- **The look is the theme's** (kol-theme's `--kol-menu-*`): the default theme measures as before; `[data-theme-variant="kolbox"]` draws kolbox's menu (rows 24 touching, the lit row solid accent, the check in the leading column, plain shortcuts, a child menu 4 off the panel and level with its top).
- **MenuRow** takes `check`, `lead`, `tag`, `flyout`, `expanded`, `chosen`, `rowRef` and `onPointerMove`; its key cap is drawn in `.kol-menu-kbd`. **MenuList** takes `onSelect`, `tag`, `check`, `highlighted` and `inset`; a data flyout is a child `Menu` (it closes when the pointer moves on another row, not when it leaves).
- **Dropdown `fused`** (true unset): the one-piece select as before; `fused={false}` is the field kolbox drew, its list the one Menu under it, its look the theme's (`--kol-dd-field-*`). `variant="kolbox"` and `"folio"` ask for the field.
- **ParamBindDot**: the kolbox Menu bridge is gone; `variant="kolbox"` and `"folio"` open the one Menu and keep `align` at `start`. **ContextMenu** passes its own placement (right of the point, 2 off).
- **Aliases** (retirement ledger): `MenuKolbox` and `MenuFolio` export `Menu`; `Menu variant="kolbox"` and `"folio"` do nothing; `kol-dd--kolbox`, `kol-dd-caret--kolbox` and `kol-menu-row--kolbox` still ride on the same elements as hooks for kol-fxr's CSS.
- **BREAKING (looks, folio):** `Menu variant="folio"` and `Dropdown variant="folio"` draw the theme's menu and field (Folio wears the kolbox theme); Folio's own in-place list and listbox are gone. A plain Menu in the kolbox theme now draws kolbox's look. Copies in `_tmp/2026-11-29-one-set-fold/`.

## 0.387.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W2 runs 3 and 4: ColorInputRow, ColorSwatch, SwatchGrid, SwatchControls, AlignmentGrid, ParamBindDot, the spectrum controls). Needs kol-theme ≥ 0.233.0.

- **One markup per part, its look the theme's** (kol-theme's `--kol-color-row-*`, `--kol-swatch-*`, `--kol-swatch-stack-line`, `--kol-bind-*`, `--kol-spectrum-*`, `--kol-wheel-*`): the default theme leaves them unset and measures as before; `[data-theme-variant="kolbox"]` draws kolbox's.
- **ColorInputRow `joined`**: kolbox's FillRow for everyone, the swatch, hex and opacity in one commit field (`actions`, `picker`, `onSwatch`, `lit`, `hidden`, `clearable`, `resolved`). **`variant="readonly"`**: Folio's colour line, the picker, label and hex, no field. `variant="kolbox"` draws `joined`, `variant="folio"` draws `readonly`.
- **SwatchStack `variant="compact"`**: kolbox's stack in a 32 dock cell; `variant="kolbox"` draws it.
- **AlignmentGrid `layout`**: `stacked` (default) or `strips`, kolbox's two strips side by side in a slot FieldPair; `variant="kolbox"` draws `strips`.
- **ColorSwatch** keeps its Tooltip and one markup; an unnamed `radius`, the `frame` ring and the `selected` chrome are the theme's. **SwatchGrid** with `children` is one wrapping row 8 apart for everyone.
- **ParamBindDot** is one trigger; kolbox's 6 dot in a 16 box comes from the theme. Without a theme word it opens the one `Menu` (`items`).
- **SBSquare, HueStrip and AlphaStrip** are one build each with the default's keys and drag for everyone, and all take `className`; the handle, strips, checker and travel inset come from the theme. **WheelTriangle**'s handle strokes and focus ring come from the theme.
- `variant="kolbox"` and `variant="folio"` are accepted on all of them; where no build is named above they do nothing. On the retirement ledger history.
- **BREAKING (looks, folio):** `variant="folio"` ColorSwatch draws the default swatch (in the kolbox theme, kolbox's): folio wears the kolbox theme.
- **No change for kolbox callers:** ParamBindDot with `variant="kolbox"` or `"folio"` still opens kolbox's Menu (a bridge until W3's Menu fold), and ColorPickerPopover `variant="kolbox"` gives its SBSquare its square shape itself, so it draws in any theme.

## 0.386.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W2 run 2: Slider, QuantityInput, ToggleSwitch, ToggleCheckbox, XYPad). Needs kol-theme ≥ 0.232.0.

- **Slider, QuantityInput, ToggleSwitch, ToggleCheckbox and XYPad have one markup each.** Their look comes from the theme (kol-theme's `--kol-slider-*`, `--kol-switch-*`, `--kol-check-*`, `--kol-xy-*`): the default theme leaves them unset and measures as before; `[data-theme-variant="kolbox"]` draws kolbox's.
- **`variant="kolbox"` and `variant="folio"` are accepted** on all five. Slider's draw `minimal` with the `value` readout, ToggleSwitch's draw `bare`, ToggleCheckbox's and XYPad's the default; QuantityInput's draw the new `controls="field"`. On the retirement ledger.
- **QuantityInput `controls="field"`**: an `Input` (sm) between − and + icon `Button`s, kolbox's stepper. The value is typed in every layout (chevron and split too): Enter or leaving commits it, held to `min` and `max` and snapped to `step`.
- **Slider `stops`** is every horizontal slider's; the `input` readout's keys are every slider's: Escape restores and leaves, ArrowUp and ArrowDown move one `step` (Shift ten) and commit. The readout Input carries `kol-slider-number`, the `value` readout `kol-slider-value`.
- **ToggleSwitch** is `role="switch"` with `aria-checked` for everyone (was `aria-pressed`).
- **XYPad** takes `w-full min-w-0` for everyone, as kolbox's did.
- **ToggleCheckbox**'s input is visually hidden but focusable (was `display: none`): Tab reaches it and Space toggles it in every theme; `aria-label` names the input; the box draws a ring on focus from `--kol-check-focus-*` (kolbox: 1px accent, 4 off).
- **BREAKING (looks, folio):** `variant="folio"` Slider, QuantityInput and ToggleSwitch draw the default parts (in the kolbox theme, kolbox's): folio wears the kolbox theme. QuantityInput's `down` and `up` text is no longer drawn.

## 0.385.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W2 run 1: Input, Textarea, FieldPair, LabeledControl, Kbd). Needs kol-theme ≥ 0.231.0.

- **Input, Textarea, FieldPair, LabeledControl and Kbd have one markup each.** Their look comes from the theme (kol-theme's `--kol-input-*`, `--kol-textarea-*`, `--kol-label-*`, `--kol-kbd-*`): the default theme leaves them unset and measures as before; `[data-theme-variant="kolbox"]` draws kolbox's (Input sm 24, md 32, lg 44; Textarea the field in the one edge with native vertical resize; LabeledControl the 76 column; Kbd the canvas plate).
- **`variant="kolbox"` and `variant="folio"` are accepted and do nothing** on these five and on `KbdKeys`. On Input the old words keep `sm` as the default size, on Textarea the browser's rows, so their callers keep their box. On the retirement ledger.
- **`useFieldCommit`** (`atoms/Input`): the field's commit, was `useKolboxField` (kept as its alias). Input with `onCommit` uses it for everyone: a changed value commits on Enter or leaving, Escape restores and leaves, ArrowUp and ArrowDown step a number by 1 (Shift 10) and commit; `onChange` still fires live.
- **Every Input** selects its whole value on the press that focuses it (a second press places the caret); `hug` (the value sized to its text) and `text` (a field for words) are every field's props.
- **FieldPair takes slots for everyone:** `first`, `second`, `trailing`, `span`; `fields` fills the two slots with Inputs. The row is a grid (the rail's `--kol-kolbox-row-cols` inside a section, else two equal columns and the trailing's own).
- **LabeledControl `controlFirst`** is every row's: the control, then its label. A stacked row wraps its controls in `.kol-labeled-control-body` (`display: contents` in the default theme, so nothing moves).
- **Kbd `onAccent`** is every cap's.
- **BREAKING (looks, folio):** `variant="folio"` Input, FieldPair and LabeledControl draw the default parts (in the kolbox theme, kolbox's): folio wears the kolbox theme. FindBar's folio fields follow.

## 0.384.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W1). Needs kol-theme ≥ 0.230.0.

- **Tooltip, the panel shell and Button have one markup each.** Their look comes from the theme: the default theme on `:root`, kolbox under `[data-theme-variant="kolbox"]` (kol-theme's `--kol-tooltip-*`, `--kol-modal-*`, `--kol-popover-w` and `--kol-btn-*`). A component never asks which theme it is in.
- **`variant="kolbox"` and `variant="folio"` are accepted and do nothing** on Tooltip, PanelShell, ModalShell, ModalDialog, useModal (the provider's and a call's `variant`) and Button. Button's real variants (`bare`, `accent`, `danger`, `nav`, `tab`, `tab-filled`) are unchanged. On the retirement ledger.
- **`PanelShell`** (new export): the one panel shell (header with title and close, a scrolling body, a footer of buttons) under PopoverPanel windows, ModalShell, ModalDialog and useModal. `KolboxShell` stays as its alias. ModalShell given `title`, `leading`, `actions`, `onClose` or `width` is a PanelShell.
- **`InTooltip`** (new export): the context a Tooltip gives its trigger, so a Button inside one does not tip twice. `InTooltipKolbox` stays as its alias.
- **Button:** an icon-only Button with an `aria-label` names itself in a Tooltip unless it already sits in one; `children` stand in for a glyph on an icon-only Button. New props `glyph` (a character after the label, `.kol-btn-glyph`) and `keepFocus` (a press does not take the focus, so an editor's selection stays), for every Button. Your icons take the theme's glyph size; a custom `iconComponent` still gets the number.
- **BREAKING (looks, default theme):** dialogs (useModal confirm and prompt, ModalDialog) are the panel shell, with a header and a close button; useModal's buttons are a ghost Cancel and an inverted OK at `sm`. Tooltips are the measured one for everyone: they open after the theme's delay (400 ms default), stay inside their rail and wrap to it. The folio CSS-only tip and folio's own dim layer are gone.
- ButtonGroup's folio row, FindBar's folio bar and its close pass `keepFocus`, as their folio look did.

## 0.383.0: 2026-11-29

- **BREAKING: `LogoSystem`, `LogoTuner` and `logoInks` are gone** (plan-2026-11-29-editor-leaves-the-ds 5.1, no aliases). The form tuner left with the editor: kol-fxr disconnected it and nothing in the estate imports them. The `@kolkrabbi/kol-tuner` dependency is dropped. Sources in `_tmp/2026-11-29-editor-leaves/packages/component-organisms/`. Their board rules left kol-theme 0.229.0.

## 0.382.0: 2026-11-28

kol-fxr's six kolbox tickets (plan-2026-11-28-fxr-tickets-and-doc-frame W1). Needs kol-theme ≥ 0.228.0.

- **`accent="primary" | "secondary"`** (KolboxAccentBlueAndSecondary) on every base part that draws the accent: Button, ButtonSplit, ToggleSwitch, ToggleCheckbox, ToggleBracket, Slider, TabsRow (its kolbox look), TabsDocument, Menu (its panel and rows), MenuRow, Dropdown, SwatchStack, AccountMenu, TreeRow, ColorInputRow, ContentCard, ParamBindDot, StepList, Kbd, Link, IconToggle, IconFrame, BezierPathEditor, FunctionPlot and OriginPicker. `secondary` stamps `data-accent="secondary"` (kol-theme's one remap rule); a theme with no secondary draws its primary.
- **BREAKING (behaviour): `Dropdown variant="kolbox"` opens its list under its field** (KolboxDropdownOpensUnder), 4 apart, and over it only when there is no room under; `align="right"` puts the right edges together. It laid the list over the field (the chosen row on it) until now. `PopoverLayer` gains `placement="bottom-end"`.
- **`Input variant="kolbox"`** (KolboxInputPlainTextField): `md` with no `iconLeft` is 8 in (`px-2`, was 4); new `text` prop sets the value in the sans 11 / 16, `sm` without it keeps the mono.
- **`Tooltip variant="kolbox"`** (KolboxTooltipDelayAndSize): opens after `delay` ms of rest (new prop, default 1000; was at once), at once within 500 ms of the last tip closing, closes at once on leave, press or blur; 24 high, padded 4 by 8, under its trigger 6 clear and centred (over it when there is no room; was over it, 4 clear), with a point toward the trigger.
- **`useModal` prompts, confirms and alerts act on Enter's key up** (PromptEnterReopensItsOpener), in the default look and the kolbox look: acting on the key down handed the focus back while the key was still down, and the opener (a Dropdown's button) took the same press and opened again.


## 0.381.0: 2026-11-27

- **`pickImage` and `imageToDataUrl` exported** from the index (the cover picker's file input and its webp data URL). design-editor's kolbox Home imports them by name.

## 0.380.0: 2026-11-27

- **`LabeledControlSection` keeps `end` and `collapsible` on its one look** (ARCHITECTURE §8): the head's right-hand `end` slot and the collapsible head (`collapsible`, `open` / `defaultOpen`, `onToggle(open)`, the 12 chevron) lived only in the float branch PropertyRail used; they are back on the shared section.

- **BREAKING: float is out** (ARCHITECTURE §8, 2026-11-27, no aliases). `FloatModuleHeader` and `NavRail variant="float"` (`NavRailFloat`) are gone. Every `variant="float"` branch is removed from the shared components (Button, Input, Textarea, ToggleSwitch, ToggleCheckbox, ViewToggle, Badge, Pill, Tag, ProgressBar, SectionLabel, ButtonGroup, ButtonSplit, Dropdown, Menu, MenuList, MenuFloatRows, Modal, ModalHeader, ModalShell, QuickLookFrame, LabeledControl, Slider, TabsRow, QuantityInput, RailHeader, SearchInput, SectionText, SpecList, EmptyState, DocsToc, ContentRow, LinkAddRow, WorkspaceSwitcher, SelectionOverlay, Tooltip, CommandOverlay, ContentFilters, MediaLibrary, SettingsPanel, Table and the rest); `variant="float"` now renders the default. `MenuList`'s `panelClass` export is gone. `RailFloat` / `FloatModule` stay (the rail frame PropertyRail, NavRail and ReadingContents build on).

## 0.378.0: 2026-11-13

His ModalSettings mock and windows (plan-2026-11-12-one-header W8.1, W10.1):

- **`ModalDialog variant="settings"`**: no outer border, radius 20 (`ModalShell settings`); the header's × 15 from the right edge. Live against his mock 879P1yBsBPqpdGI5a5v2Y5 143:35343: sheet 880×656, header 60, body 536, footer 60, every block within 2px.
- **`Header variant="property"` `kind`**: the quiet second text beside the title (the preset beside the effect: "Drift" + "Storm", never `Drift · Storm`). **`RailFloat` `kind`** passes it, open and collapsed.
- **`LabeledControlSection variant="float"` `collapsible`** (`open`, `defaultOpen`, `onToggle`): the head is the toggle with ONE indicator, the 12 chevron at its right end (⌄ open, › closed); the items hide while closed.

## 0.377.0: 2026-11-12

ModalSettings on base float parts only (plan-2026-11-12-one-header W6.1), needs kol-theme ≥0.225.0 (`--kol-float-window-w`):

- **`Slider variant="float" readout="input"`**: the value as an `Input variant="float"` pill at the track's right, sized in `ch` to the widest value; typing shows the raw number and commits on Enter or blur, clamped (Escape reverts). Unset, a float Slider is still the track alone. Every Slider's typed value now reads `45°` / `0,5` back (parseFloat).
- **Settings parts**: `SettingsPoint`, `SettingsRamp`, `SettingsLights` draw float Inputs, float Dropdowns and float Buttons (no 28 bordered boxes, no 6 round); the ramp's label column is `--kol-float-label-w`. Retired as deprecated aliases, each now rendering its base: `SettingsCell` → `LabeledControl variant="float"`, `SettingsSlider` → `Slider variant="float" readout="input"`, `SettingsRange` → `Slider variant="dual"`, `SettingsSelect` → `Dropdown variant="float"`, `SettingsSegmented` → `TabsRow variant="float"`, `SettingsToggle` → `LabeledControl horizontal` + `ToggleSwitch`, `SettingsText` → `Input variant="float"`. The private `NumberBox` is gone.
- **`ToggleSwitch` `label` / `hint`** deprecated: a switch is bare, its words a `LabeledControl`; still drawn, warns once in dev.
- **`ButtonGroup align="between"`**: first button left, last right (a float window's Cancel, Export row).
- **`ModalDialog variant="float"`** is `--kol-float-window-w` wide unless `width` is given; the useModal float prompts too, their action row a `ButtonGroup`.
- **`MenuFloat`, `MenuFloatRows`** moved in from kol-shell (rows take `disabled`); **`ButtonSplit` float** draws its menu with `MenuFloatRows`: one float menu, not a copy.
- **`ReadingPanel`** renders `Header variant="property"`; its collapse-v chevron is 12 (was the 18 glyph).

## 0.376.0: 2026-11-12

One header, collapse-v / collapse-h, ButtonSplit (plan-2026-11-12-one-header W1.1, W2.1, W4.1), needs kol-theme ≥0.224.0 (`--kol-float-collapsed-h`):

- **`Header`**: the one header, `variant` nav, property, modal, settings; the title a slot; `end`, then expand (`onExpand`), collapse-h (`onCollapseH`), collapse-v (`onCollapseV` + `collapsedV`, the 12 chevron, aria "Collapse"/"Expand"), close (`onClose`); modal adds − (`onMinimise`), settings `kind`. RailFloat, NavRail float (its switcher row is `variant="nav"`, the ⌄ now 12: was the lg chevron), ModalDialog float and settings, the useModal float prompts, QuickLookFrame float and MenuFloat's card all render it.
- **`RailHeader variant="float"`** and **`ModalHeader`'s float window row** render `Header` (deprecated under those names, on the retirement ledger). RailHeader's default title line and ModalHeader's menu row and default window row stay.
- **Words**: RailFloat and NavRail float take `collapsibleV`, `collapsedV`, `defaultCollapsedV`, `onCollapseV` (`foldable`, `folded`, `defaultFolded`, `onFold` still accepted, deprecated); RailFloat takes `onExpand`, `onCollapseH`, `headerVariant`, `icon`, `onSwitch`; ReadingPanel `onCollapseV` (`onFold` deprecated); `data-float-module="collapsed"` (was `folded`); the chevron reads "Collapse"/"Expand" (was "Fold"/"Open").
- **`ButtonSplit`**: the main action, a 1px divider and a 12 ⌄ opening the other actions; `variant` default, float (MenuFloatRows' rows on the float sheet, or your `menu(close)`), `tone` incl. `grey` (the float well).

## 0.375.0: 2026-11-12

- **NavRail float** search capsule: 12 in on both sides (was 12, 8), so the ⌘K key sits clear of the edge.

## 0.374.0: 2026-11-12

- **ModalDialog settings section rows** take the list-row selection: the lit section fills fg-12 (its 2px marker stays), the others hover fg-04 (was hover oq-08, no selected fill).

## 0.373.0: 2026-11-12

- **`RailFloat`**: `FloatModule` renamed to lead with its family word (the Rail family); the file is `molecules/RailFloat.jsx`. Same component, same props; `FloatModule` stays its deprecated alias.
- **`RailHeader variant="float"`**: `FloatModuleHeader` folded into `RailHeader` (its own molecule now, `molecules/RailHeader.jsx`; the rail kit re-exports it): `variant` default is the kit's title line, unchanged; `float` is the old FloatModuleHeader, and its `title` is a slot, a node fills the title position (NavRail float's switcher row). `FloatModuleHeader` stays a deprecated alias (`RailHeader variant="float"`).

## 0.372.0: 2026-11-12

- List rows: selected fg-12, hover fg-04, Figma-style white selection (TreeRow, TocRow, IndexRow, MediaLibrary; were fg-16 and fg-08).

## 0.371.0: 2026-11-12

- **`ModalDialog`**: `Dialog` renamed to lead with its family word (the Modal family). Same component, same props; `Dialog` stays exported as its deprecated alias (04-retirements.md).

## 0.370.0: 2026-11-12

plan-2026-11-12-float-rails-figma W12.1 and W13.1 (*"CODE IS WRONG"*: where code breaks a law, the code is fixed), needs kol-theme ≥0.223.0 for LayerRow's selected fill to match LayerStack:

- **LabeledControl**: `variant="settings"` (the settings window's row: Inter 10 oq-64 label, 6 over the control; `horizontal`
  8 beside, the label hugging); `labelClass` replaces the label's type and ink on every variant (was panel only); other
  props (`style`, `onClick`, `data-*`) land on the wrapper; a display or `gap-*` class in `className` replaces the
  wrapper's own (a caller's `hidden md:flex` holds).
- **LabeledControlSection**: `variant="settings"`: the window's group (title, note at its right, 15 over the items,
  `divided` the rule under it).
- **Slider**: a `label` renders through LabeledControl (`horizontal` for the row and the dual, above for `vertical`); the
  label keeps kol-helper-12 at fg-80 and the track row draws as before.
- **ReadingSettings**: every setting is `LabeledControl variant="float"`: the float label as written (no uppercase,
  fg-64), 8 over the control (was its own uppercase `kol-float-ruler` label 10 over).
- **Settings\***: `SettingsCell`, `SettingsToggle` and `SettingsRamp` are LabeledControl `variant="settings"` (the
  toggle's words now before the switch); `SettingsSlider` and `SettingsRange` show their values as editable number boxes
  (Enter or blur commits, Escape reverts), not raw text; `SettingsDisclosure` is a settings LabeledControlSection with the
  12 chevron (was a typed 16px ›) and moved to `organisms/SettingsPanel.jsx` beside the section it draws.
- **Deprecated: `SettingsGroup`** → `LabeledControlSection variant="settings"` (on the retirement ledger; same render).
- **Dialog `variant="settings"`**: the lit section row carries its marker and no fill (LAW 16; it sat on oq-12); the
  header's spacer span is gone (its right side is pushed by its own margin).
- **LayerRow**: `selected` is fg-12 with the name at emphasis and its glyphs on oq-96 (was fg-16), LayerStack's selected row.

## 0.369.0: 2026-11-12

plan-2026-11-12-float-rails-figma W11.1: needs kol-theme ≥0.222.0:
- **Every list's rows sit `--kol-spacing-0-5` (2px) apart**: Menu's panel, `MenuPanel`, MenuFlyout's panel, ContextMenu, Dropdown's list and CommandOverlay's results. With the theme's current-row change, hover (and keyboard focus) is the only fill; the current row shows its dot.


## 0.368.0: 2026-11-12

- **LAW 9, chevrons are 12** (the user, 2026-11-12: *"USE 12px chevron"*): a float `Button` whose every glyph is a chevron or caret sizes it with the float chevron token (`--kol-float-chev-sm|md|lg`: 12, 12, 16, touch 14, 14, 18) instead of the 18 glyph. This reaches ReaderBar's prev/next, PeriodNav, ProgressDock and the fold. `ReadingChapterNav`'s chevrons take `--kol-float-chev-md`. Matches the Figma Button float `content=chevron`.

## 0.367.0: 2026-11-12

plan-2026-11-12-float-rails-figma W7.1, W8.1, W10.1 and W4.1:
- **`LabeledControl horizontal`**: true, the label beside the control; false (default), above it. `inline` is its deprecated old name and renders the same (retirement ledger). `label` takes any node.
- **`LayerRow`**: the eye and the lock render only when their handler is given. `variant="head"` is the selected object's line at the top of an inspector (the 18 glyph, the name in `kol-float-panel`, the eye as a float ghost Button), PropertyRail's `selected`.
- **`LabeledControlSection variant="float"`**: the one float section, a head (`label`, any node, and `end`) over its items, each rendered only when given; `gap` and `rowGap` per call site, `as`. NavRail float's groups (`{ heading }` items) render it, the 72 rail's groups too, 24 apart.
- **New: `FloatModuleHeader`**: the title, an `actions` slot and the fold, whose glyph is the 12 chevron token (`--kol-float-chev-sm`), no longer the float button's 18.
- **`FloatModule` is three slots**: `header` (default a FloatModuleHeader), the body and `footer`, which renders only when given. Folded is the same component with the same header, the body and footer hidden, not removed, drawn as the 40 pill.
- **BREAKING `ReadingContents` is body content**: no sheet, header or top margins; `bare`, `title`, `status`, `width` and the fold props are gone. Put it in a `FloatModule title="Contents"` and pass the status line as the module's `footer`. A column 24 apart: the book (4), the chapters as a float LabeledControlSection (12, rows 4, 36 TocRows, no longer pulled 8 past the module inset) and the progress (12).

## 0.366.0: 2026-11-12

plan-2026-11-12-float-rails-figma 2.1:
- **`NavRail variant="float"` expanded falls back to 264** (was 280) when `--kol-shell-float-rail-open` is unset; with kol-theme ≥0.221.0 it reads the token (264). Float Rails are 264 and 360 wide, nothing else.

## 0.365.0: 2026-11-12

plan-2026-11-12-float-system W4.1:
- **New: `FloatModule`**: the one float Rail shell: the sheet on the float surface at `--kol-float-menu-r`, a header (`title` or `head`, `actions`, the fold ⌃), a body that scrolls under the header with its scrollbar hidden, a `footer`; `foldable` / `folded` / `defaultFolded` / `onFold` fold it to a `--kol-float-fold-h` pill (title and ⌄) at its width. Width `--kol-float-module-w` (`wide` the wide one, `width` overrides), `compact` rows, `inset` md, sm, none, `surface`, `as`. kol-shell re-exports it.
- **`NavRail variant="float"` draws on FloatModule** (expanded and the 72 rail) and **folds**: `foldable`, `folded`, `defaultFolded`, `onFold`, the pill is the title and ⌄ at 280, separate from collapse and hide. Same look otherwise.
- **Changed: `ReadingContents` draws on FloatModule**: its header is the module's (title in `kol-float-panel`, was `kol-float-body-lg`), the inset 16 (was 20), the width `--kol-float-module-w` (was 304; `width` overrides), the float shadow on the solid surface. `onFold` now receives `(folded)` and the sheet folds to its pill; `foldable`, `folded`, `defaultFolded` added.

## 0.364.0: 2026-11-12

plan-2026-11-12-float-system W3: needs kol-theme ≥0.220.0:
- **Changed: `Dropdown variant="float"`'s caret is the float spec's chevron for its size** (`--kol-float-chev-*`: 12 at sm and md, 16 at lg), was the 18 glyph token (P1). The current row no longer adds a fill: its dot marks it (the theme's list states).
- `NavRail variant="float"`: the switcher row's chevron reads `--kol-float-chev-lg` (16, was 14).

## 0.363.0: 2026-11-12

plan-2026-11-12-float-system W2: needs kol-theme ≥0.219.0:
- **Changed: `Slider variant="float"` is track and thumb only**: the label and readout head is gone (the user: *"SOME IDIOT tried to put label on the slider instead of using a fucking LABELEDCONTROL"*). A `label` passed to it is drawn by `LabeledControl variant="float"`, a `readout="value"` as its hint; without a label it renders the bare range, `className` and `style` on the input.
- **Changed: `LabeledControl variant="float"` reads the float spec**: `inline` takes the `--kol-float-label-w` column (a `labelWidth` still wins) and stands at least `--kol-float-h-sm`; label to control is `--kol-float-label-gap` (stacked and inline). Its wrapper carries `data-labeled-control`. The app and panel variants are unchanged (`labelWidth` still defaults to 48 there).

## 0.362.0: 2026-11-12

- `ReadingContents` `bare`: the body only (book, chapters, progress, status) with no sheet and no header, for kol-shell's `PropertyRail`, which carries the title and the fold.

## 0.361.1: 2026-11-12

- `MediaLibrary`'s play badge, `PlayTile` and `RecordManager`'s Preview name `play-solid` / `pause-solid`, so they keep the filled look now that `play` and `pause` are outline (kol-icons 0.69.0). Peer `@kolkrabbi/kol-icons` >=0.69.0. `PlaybackBar` is a transport and draws the outline.

## 0.361.0: 2026-11-08

- **Fixed: `Slider variant="dual"` draws its label row only when `label1` or `label2` has text.** Empty strings (SettingsRange, the generator Rail) drew an empty 16px row that pushed the rail below the field's centre; SettingsRange now sits centred in its 28px field. Callers that pass no labels or real labels are unchanged.

## 0.360.0: 2026-11-08

- **Fixed: SettingsSlider/Range/Toggle: content centred in the field.** A fieldset does not centre its flex children, so the slider and its readout rode the top 16px of the 28px box; `Dim` takes `row`: an inner flex row at the box's inner height (26 inside the bordered field, 28 without), centred (modal-system review 2026-11-08).

## 0.359.0: 2026-11-08

- **Deprecated: `RailSection` and `RailRow`**: aliases of `LabeledControlSection` and `SettingsRow`, same components, same props (user: *"I always called it labeledControl and LabeledControlSection… I never approved the rename"*). Still exported for 30 days; on the retirement ledger. kol-workshop's own `RailSection` / `RailRow` are different components and keep their names.

## 0.358.0: 2026-11-08

- `NavRail preset="workshop"` docs name kol-workshop's `ShellRail` (was ShellSidebar, now its deprecated alias). No behaviour change.

## 0.357.0: 2026-11-08

One modal header (user: *"are you both accounting for default and float?"*):
- **Changed: `ModalHeader` is the one header of every float sheet and modal, in both looks (`variant` default, float).** It keeps the menu row (`avatar`, `icon`, `title`, `actions`, `onClick`) and takes the window row that was QuickLookHeader, class for class: `meta`, `nav`, `onMinimise`, `onClose` (passing any of them draws the window row; `avatar` or `onClick` keeps the menu row).
- **Changed: `Dialog variant="float"`, the useModal float prompts and `QuickLookFrame` (default and float) render `ModalHeader`**: the same DOM and pixels (diffed before and after in light and dark).
- **Deprecated: `QuickLookHeader`**: an alias of `ModalHeader`, same props; on the retirement ledger.

## 0.356.0: 2026-11-08

plan-2026-11-08-outstanding W2 (his Figma issue 52, modals not built on one modal):
- **New: `ModalShell`** (molecule): the one modal panel: the surface, the radius, a `header` slot, the body (`children`) and a `footer` slot; `variant` `'lift'` (default, `.kol-overlay-panel`), `'bordered'`, `'float'`, `'settings'`; `className` / `style` and any other prop (role, aria-*, handlers) land on the panel, the ref is the panel. Scrim, portal and keys stay the caller's.
- **One modal radius: `--kol-radius-sm` (4px)**, the one Modal's prompts and Dialog already wore. The float style's windows keep their own (`float` 28, the generator `settings` window 16).
- **Changed: `useModal`'s dialogs and `Dialog` (every variant) render `ModalShell`**: same look, same DOM order.
- **Changed: `QuickLookFrame`, `MediaLibrary variant="modal"` / `"picker"` and `SettingsPanel variant="overlay"` (so `ShortcutsOverlay`) render `ModalShell`.** QuickLook's own panel (oq-04 ground, an oq-12 hairline, radius-md) and the media picker's (the page surface) give way to the lift panel: no hairline, the scrim is the edge. Needs kol-theme ≥0.217.0.

## 0.355.0: 2026-11-08

- Renders kol-icons' `IconLoader` (was `Icon`, now its deprecated alias) everywhere it drew a glyph, and re-exports `IconLoader` beside `Icon`. Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.354.0: 2026-11-08

- **`Label icon`**: a kol-icons name drawn before the text at the label's own size (`1em`), gap 4px. Without it the label renders unchanged.
- **Changed: ColumnBrowser's phone row (`zones`) draws its name and meta with `ContentText form="row"`**: date, then size, as two slots (no ` · ` join); same look (name mono-12, meta helper-10 fg-48, 2px gap). A folder's `folderMeta` string sits in the date slot.

## 0.353.0: 2026-11-08

- **NavRailSite `pageIcons`** (lobby SiteRailPageIcons, kol-kerner): `'inline'` (default, unchanged) puts a page's glyph before its label; `'gutter'` hangs it in the gutter under the category glyph, so an iconed page row's label sits exactly where a plain one's does (same x, same height; rows without an icon stay aligned). Through SiteLayout: `sideNav={{ pageIcons: 'gutter' }}`.

## 0.352.0: 2026-11-08

- **New: `TypeTester`** (molecule, lobby TypeTester): one live type-testing block: a style `Dropdown` and Size / Leading / Spacing `Slider`s over an editable sample, ported class-for-class from kol-website's foundry `FontPreviewItem`. `fontFamily`, `fontStyle`, `text`, `styles` (`{label, value}[]`, the value is the font-weight), `initialStyle` (by label or value, default `'Regular'`), `initialSize` (64), `initialLeading` (10; 0–50 → 90–140%), `lineClamp`. The website's weight map, sample passage and size ladder stay with the caller.

## 0.351.0: 2026-11-08

- **New: `SwatchCaption`** (molecule): the name, value and meta lines under a swatch, the text block of the Swatch family: `name`, `value`, `meta`, `layout` `'inline'` (name and value on one baseline row, meta under), `'stacked'` (default), `tone` `'muted'` (default: quiet name, strong value), `'strong'` (emphasised truncating name, quiet value), and `rowClass`, `nameClass`, `valueClass`, `metaClass` to replace a slot's classes whole. It renders siblings, so the parent owns the gap.
- **Changed: `SwatchTile` renders `SwatchCaption`** at every size, the rendered HTML is identical (48 prop combinations diffed before and after).

## 0.350.0: 2026-11-07

- **New: `SwatchTile`** (molecule): a ColorSwatch with its name and value under it: `hex`, `name`, `meta` (a third line, e.g. the token), `value` (default the hex uppercased; null hides it), `size` `'tile'` (default: the full-width specimen bar, `height` 96, over a name-left, value-right row), `'grid'` (a square cell, name over value, truncating), a number (a fixed chip, the caption under it), `anchor`, and `selected`, `onClick`, `title` passed to ColorSwatch, `chipClassName`. Each size is a form callers drew by hand, class for class.
- **Changed: `ColorRamp` renders `SwatchTile size="grid"`** for its chips, same DOM, same look.
- **Moved: `CloseButton` → `molecules/`** (it composes Button and IconFrame, like CopyButton), and with it **`FullscreenOverlay`** and **`LoaderOverlay`** → `molecules/` (a utility may not import a molecule). The barrel names are unchanged; the old deep paths `atoms/CloseButton`, `utilities/FullscreenOverlay` and `utilities/LoaderOverlay` stay in `exports` as aliases (on the retirement ledger). No API change.

## 0.349.0: 2026-11-07

plan-2026-11-07-menu-system W4.1:
- **New: `ModalHeader`** (molecule): the top row of a floating surface: `title`, `avatar` (picture url, initials or a node), `icon` (kol-icons name), `actions` (trailing node, e.g. a close), `variant` float, default, `onClick` (the row becomes the pressable nav Button). Classes are MoreRows' account row, class-for-class.
- **Changed: `PanelsMenu`'s title is a `ModalHeader`** (no avatar): it takes the shared header look.

## 0.348.0: 2026-11-07

plan-2026-11-07-menu-system W1 (needs kol-theme ≥ 0.216.1 for the in-panel rule ink):
- **New: `MenuList`**: the rows of every menu: `items` (`heading` → MenuLabel, `divider` → MenuDivider, rows with Menu's keys, `items` → a MenuFlyout), `search`, `children` above the rows, `variant` float, sheet, `dividerClassName`, `headingClassName`. `Menu`, `Dropdown` and `ContextMenu` (through Menu) render it inside their PopoverPanel: rows are mapped in one place. No API change to Menu, Dropdown, ContextMenu or the presets. `MenuLabel` takes `className`.
- **Changed: `MenuDivider` renders the Divider atom** (oq-08, my-1, the same look); `Divider` gains `ink` ('fg' default, 'oq').
- **Changed: `WorkspaceSwitcher` has no label of its own**: it is a Dropdown (a button); wrap it in `LabeledControl label="Workspace"`. `label` stays as its aria-label.
- **BREAKING: `MenuPopover` dropped** (deprecated alias of `MenuItem` since 2026-07-02, no importer). Use `MenuItem`, same props.

## 0.347.0: 2026-11-07

- **Changed: `ProgressBar` draws the Slider's track** (needs kol-theme ≥ 0.216.0): `.kol-track` / `.kol-track-run`, so a ProgressBar and a Slider at the same variant are one track. API unchanged; a `tone` sets `--kol-track-run`. **Visible change:** default is now 2px square on `--kol-slider-track` (fg-64) with the run in the thumb's ink (was 4px, fg-08 under fg-64); float is 3px with an fg-64 run (was 4px, emphasis run).

## 0.346.0: 2026-11-07

plan-2026-11-07-figma-library-tiers 2.8:
- **New: `ProsePreview collection`**: `prose` (default, renders exactly as before), `doc` (the documentation roles: `kol-doc-heading`, `-section-title`, `-lede`, `-body`, `-code`, `-caption`, the doc callout). A collection is a block → class map; the file writes no style of its own.

## 0.345.0: 2026-11-06

plan-2026-11-06-buttons-page 2.7 (the user: *"button group CAN be segmented toggle … just by the fact it wraps multiple buttons"*):
- **`ButtonGroup layout`**: `'row'` (default, unchanged), `'stack'` (stacked at every width, the 8 gap), `'joined'`, the segmented control: SegmentedToggle's whole API (`options`, `value` / stateless `null`, `onChange`, `variant`, `size`, `tone`, `surface`, `ariaLabel`, `className`), the same radiogroup roving tabindex, tooltips, `count` and disabled cells, and the same `.kol-seg*` DOM, it renders identically.
- **Deprecated: `SegmentedToggle`**: now an alias of `<ButtonGroup layout="joined">` (same props), on the retirement ledger from 2026-11-06; a one-time dev warning names the replacement. Its source moved to `molecules/` (an atom may not import a molecule). Every call site in kol-ds-ui moved.

## 0.343.0: 2026-11-05

plan-2026-11-05-float-editor W7.1, W7.2:
- **New: `Dialog variant="settings"`**: the generator settings window (his frame 12:2282, 880 × 656): a 60 header (`title`, `kind`, `headerEnd`, ×), a 156 section list (`sections` `[{ key, label, state }]`, `section` / `onSection`, ↑ / ↓ walk it), the body, a 248 `aside` and a 60 `footer`; oq-16 rules, a 16 round. Other variants unchanged.
- **New: the `Settings*` controls** (`molecules/SettingsControls.jsx`), the window's rows, each a shipped control in his dense look: `SettingsGroup`, `SettingsGrid`, `SettingsCell`, `SettingsSlider`, `SettingsRange` (the dual Slider), `SettingsSelect`, `SettingsSegmented`, `SettingsToggle`, `SettingsText`, `SettingsPoint`, `SettingsRamp` + `SettingsRampHead`, `SettingsLights`, `SettingsFieldMap`, `SettingsDisclosure`. `disabled` dims to 40% and leaves the tab order.

## 0.342.0: 2026-11-05

plan-2026-11-05-float-editor W2.6:
- **New: `SelectionOverlay variant="float"` + `name`**: the float editor's selection (his frame 19:6066): a solid 1px oq-64 outline, 6 square handles at full ink, the rotate handle a 6 circle, `name` above the box's top-left (`kol-float-label`) and the size cap under it (`kol-float-ruler` on oq-08). Same `data-handle` routing and zoom compensation; unset, as before.

## 0.341.0: 2026-11-04

FloatActionStatesAndMotion (kol-website): needs kol-theme ≥0.212.0:
- **`PopoverPanel motion`**: unset, nothing changes; `true`, `{ duration, ease }` fades the panel in and out from its trigger's side and holds it in the tree while it leaves; `false` the same with no motion.
- **`NavRail variant="float"` `motion`**: expand ↔ collapse eases the width and fades the new rows in; the slots and rows ease their hover. Default `true`.
- **`CommandOverlay` `motion`**: with `surface`, the card and scrim fade in and out. Default `true`; without `surface` nothing changes.
- **`floatMotion(motion)`, `FLOAT_MOTION`** (utilities/motion.js) and **`useFloatPresence(open, ms)`**: the one resolver for every float piece's `motion` prop (`true`, `false`, `{ duration, ease }`) and the hook that keeps a float mounted while it leaves.

## 0.340.1: 2026-11-04

- **`Menu variant="float"` reads one pair** (FloatMenuPanelInk, kol-website): the panel no longer takes the trigger's `--kol-tone-panel-*`, so it paints the theme's float surface under its theme-ink rows, as RailTrigger's card, the search modal and the float Dropdown do. An inverted trigger painted it the opposite ground and the rows vanished (label contrast now 12.3:1 light, 13.2:1 dark). No API change.

## 0.340.0: 2026-11-04

- **CommandOverlay `surface`** (FloatSearchAndPanels, kol-website): `'solid' | 'glass-dark' | 'glass-light'`, RailTrigger's prop: the search modal in the float look: RailTrigger's card (`kol-more-sheet-float` on `--kol-float-menu-r`, the float surface and shadow), the float SearchInput, float rows (Inter, `--kol-float-row`, the cursor lit fg-16). Unset, it is drawn as before.

## 0.339.1: 2026-11-04

- **The app rail's `toggleRef` carries `open` and `snap(open)`**: AppShell reads them to bring the rail back from a hide as it was (RailShortcutsAllFrames).
- **A snap always reports its state**: a remounted app rail (StrictMode's second effect, a show) kept a stale `labelled`, so a collapse after it left the rail marked open. No API change.

## 0.339.0: 2026-11-04

- **`useRailKeys`** (RailShortcutsAllFrames, kol-website): one keyboard rule for every nav rail: `\` expands ↔ collapses, `⇧\` hides ↔ shows. Ignored while typing, on repeat and with ⌘ / ⌃ / ⌥. `useRailKeys(keys, { onCollapse, onHide })`: `keys` is `false`, or `{ collapse, hide }` over `RAIL_KEYS` (`'\\'`, `'shift+\\'`); the same key in both → `hide`. `railShortcuts(keys)` returns the pair as a shortcuts section (**Rail**). AppShell, FloatLayout (kol-shell) and SiteLayout (kol-framework) use it.
- **NavRail app and site `toggleRef`**: the rail fills it with its own expand ↔ collapse toggle (the app rail's grab click; the site rail's `useDragResize` toggle, persisted as `kol-sidenav`). Unset, nothing changes.
- **NavRail float wears the float shadow** (FloatRailOverlayShadowRestore): `--kol-shadow-float`, the pill's and the card's, at 280 and 72. It was flat on `surface-secondary`.

## 0.338.1: 2026-11-04

- **`useDragResize` wakes the grab pill on a top or bottom Rail** (DragResizeBottomWake): it passed `useGrabEdge` no axis, so the near test always ran across a vertical line and a horizontal handle never got `is-near`. It now passes `axis: 'x'` for `side: 'top' | 'bottom'`, and `grabProps` carries `aria-orientation: horizontal` there. Side Rails are unchanged; no API change.

## 0.338.0: 2026-11-04

- **`Dialog` and `ModalProvider` `container`**: an Element to portal into instead of `<body>` (plan-2026-11-04-float-operational W2). The layer turns `absolute` and fills it, so a specimen box (`position: relative`, a height) shows the window or the useModal confirm open in place; the confirm skips its visual-viewport fit and opens without scrolling the page. Unset, nothing changes.

## 0.337.0: 2026-11-04

- **`NavRail variant="float"` `onItemHover`**: collapsed only: `(item, element)` when the pointer enters a slot, `(null, null)` when it leaves. The seam kol-shell's FloatLayout hangs RailFlyout off (the hover flyout of the 72 rail). Nothing changes when it is unset.

## 0.336.1: 2026-11-04

- Align icons moved to the `-solid` names (kol-icons 0.63.0 gave the bare `align-*` names to new outlines), so the alignment buttons keep their filled look.

## 0.336.0: 2026-11-04

Float, all of it: W11 Calendar + reader (plan-2026-11-04-float-everything; the gap map's rows 145–152 and 158–161 in kol-float--style). Every part is new; no existing default moves. Needs kol-theme ≥0.211.1 and kol-icons ≥0.61.1.

- **Calendar**: **`CalendarTimeline`** (a year of phases: month head, a 26 row per phase with its fg-16 bar, an `emphasis` row for the span itself, `today`'s line), **`CalendarMonth`** (weeks of 60, today's disc, weekend fg-02, events as 16 bars split and relabelled at each week's edge, packed into lanes, `onSelect`), **`CalendarWeek`** (seven columns with the day's events as chips, `empty`, the `running` phases as cards), **`CalendarDay`** (the all-day lane, hour rows in a 110 gutter, timed `events`, `now`). All on the page ground at the sheet radius, no gridlines (no-borders law).
- **Reader**: **`ReadingColumn`** (position line, eyebrow, title, standfirst, the prose styled inside, `p`, `h2`, `blockquote` + `cite`, `small`, in the reading face at `size` / `leading` / `width`, the chapter nav last), **`ReadingHighlight`** (a marked passage + `Your highlight · Note 1`), **`ReadingActions`** (Highlight, Note, Copy, `···` in a 40 capsule), **`ReadingChapterNav`** (the two 56 capsules), **`ReadingContents`** (book head, a `TocRow` per chapter, progress on the float ProgressBar), **`ReadingPanel`** (the 320 side sheet: title, fold, Notes, Reading chip track, `children`) with **`ReadingNotes`** and **`ReadingSettings`** as its two sides, **`ReadingOverview`** (cover, metadata Tags, the saved place, Resume, Add to collection). The reading face is `font` (default Literata: the consumer loads it; Georgia stands in); `ReadingSettings` takes the theme row as `themes` (kol-styleguide `ThemeTile`, which kol-component cannot import).
- **QuantityInput** float: `unit` (`22 px`) and `ariaLabel` (the − + read `Decrease text size`); unset, as before.

## 0.335.0: 2026-11-04

Float, all of it: W6 Windows, W8 Lists + tables, the kol-component rows of W5 and W9 (plan-2026-11-04-float-everything; the gap map's rows 67, 68, 78, 82–94, 115–128, 131, 135, 137, 138, 140, 141 in kol-float--style). `variant="float"` is opt-in everywhere; today's defaults render as they did. Needs kol-theme ≥0.211.1 and kol-icons ≥0.61.1 (a float Button's glyph drew blank before it).

- **Windows**: new **`QuickLookHeader`** (QuickLookFrame's header lifted out, unchanged; `variant="float"`: glyph, title, −, ×). **`Dialog variant="float"`** (the float window: `kol-float-solid` on `--kol-float-window-r`, 24 in, the header from `icon`, `title`, `onMinimise`) and **`blocking`** (default true, the scrim stays for a blocking task; `false` drops it). **`useModal` float**, `variant: 'float'` on `prompt`, `confirm`, `alert`, `form` (or the provider), with `header`, `icon`, `body`, `tone: 'danger'`: the destructive confirm, recovery quiet at the left, the next step at the right. **`QuickLookFrame variant="float"`**, the utility window: non-modal, `icon`, `onMinimise`, the body yours, `status` the footer line with the resize corner. **`MediaLibrary variant="float"`**: the 310 asset window (search, cover rows, `onImport`).
- **New**: `SummaryLine` (`Estimated size · 18.4 MB`), `NoticeBanner` (title, detail, one action), `NavDrawer` (the hidden nav called up: a 280 float overlay with its tree). **`EmptyState variant="float"`**.
- **Lists + tables**: **`Table variant="float"`** (its own render: mono head, no rules, `align: 'right'`, `sans` columns, `framed` on a sheet; covers and status pills through `render`). **`DocsToc variant="float"`** + new **`TocRow`** (`01 · First interlude`, `current`). **`ContentRow variant="float"`**: the link row (title, `url`, ↗). **`SpecList variant="float"`** + `title` (the info sheet, no dividers). New rows: **`TreeRow`** (glyph, name, count, chevron at xs 26, sm 32, md 34, lg 40), **`FlyoutRow`** (TreeRow md), **`LayerRow`** (eye, lock), **`IndexRow`** (check, title, columns), **`TaskRow`** (check, title, date chip).
- **Navigation**: **`NavRail variant="float"`** (`NavRailFloat.jsx`, its own path): expanded 280 (switcher, search ⌘K, section labels, TreeRow tree, `footer`) and `collapsed` 72 (44 round slots, the lit one fg-16 with its 3 × 14 bar, expand, search, hide on the well). **`SectionText variant="float"`**, the float page header (mono eyebrow, `kol-float-sheet`, body), and **`meta`** at the end of the headline's row (`Website traffic · kolkrabbi.io · Umami`).
- **TabsRow**: float `size="xs"` (the inspector's 26 chips), float `type="mono"` (text tabs, the selected one filled), a float tab's `icon` and `count`, float `surface` (the row in its own capsule, `lg` makes the 56 pill), and **`trailing`** inside the float capsule or the stacked phone pill (kol-shell's transport Timecode now sits inside it). **`SectionLabel variant="float"`** + `onAdd` (the section header's +).
- The global filter row (row 138) is composed, float Dropdowns, MenuDatePicker float, Tag float, no new part.

## 0.334.0: 2026-11-04

Float, all of it: W2 Controls, W3 Fields, W4 Menus (plan-2026-11-04-float-everything; the gap map's rows 6–60 in kol-float--style). `variant="float"` is opt-in everywhere; today's defaults render as they did. Needs kol-theme ≥0.211.1. The float roles are tones (W0.5): primary `inverted`, secondary `secondary`, quiet `ghost`, destructive `danger`.

- **Button**: `kbd` (a key cap after the label, inside the button; a leading ⌘ is the `command` glyph), `tone="danger"` accepted on a float button, the destructive role. Hover, pressed, focus (the 2px ring), disabled (40%) and the sm, md, lg icon circles were already there; the preview shows them.
- **`variant="float"`** on **Tag** (a 26 capsule in Inter, `active` fg-16, `onRemove`, `count`; `size="md"` is the filter bar's 30 chip), **Badge** (the count capsule), **Pill** (the status capsule with a value), **ToggleSwitch** (32 × 20 track, one size), **ToggleCheckbox** (an 18 plate, checked the bare glyph), **Slider** (label and mono readout over a 3px capsule track), **QuantityInput** (− value + in one capsule, `size`), **Dropdown** (the capsule trigger on the well, its list 8 under it on the list radius), **ViewToggle** (32 rounds, the view switch and a pagination are one shape), **ProgressBar** (the 4px capsule track), **Input** (`error`, the mark inside, the message under; the focus ring and disabled were there), **LabeledControl** (the float hint over a capsule), **Textarea** (the note field on the sheet radius), **SearchInput** (the capsule with the drawn ⌘K cap).
- **SegmentedToggle**: `count` on an option (`Open 5`), drawn on the float.
- **The Menu family float**: `variant="float"` on `Menu`, `MenuPanel` (+ `sheet`), `MenuTrigger` (+ `mono`), `MenuFilter`, `MenuDatePicker` (the date chip: its value in mono on the well), `MenuMore` (the More sheet on `--kol-float-menu-r`), `ContextMenu`: a list on `--kol-float-list-r`, 34 rows in Inter lifted fg-16, flyouts 8 off the row, the rule through the inset, the section label in the float label role. `MenuRow tone="danger"` (and `{ tone: 'danger' }` in `items`) is the destructive row. `Menu offset` now overrides the fused / anchor defaults.
- **ContentFilters `variant="float"`**: each group's chips are float Tags with the count of items each shows, in a capsule track.
- **New atoms**: `Delta` (`↗ 19.8% from 10,740`), `LiveDot` (the breathing dot, a 32 mono count, its words), `SizeChip` (`S · M · B`), `ValueField` (a read-only value in the field's capsule).
- **New molecules**: `FieldPair` (two Inputs on one line, `X · Y`), `PasswordInput` (the eye reveals), `InlineAddRow` (+ label, Enter adds, ↵ cap), `LinkAddRow` (name, URL, Add link, under an optional head on the sheet), `ColorField` (swatch, name, hex), `PanelsMenu` (name, state, action rows on a sheet), `WorkspaceSwitcher` (label over a Dropdown), `AccountMenu` (the account circle, Avatar or the user glyph, and its float menu).

## 0.333.3: 2026-11-04

- **Avatar initial in Inter** (his ruling 2026-11-04): `font-narrow font-semibold` → `font-inter font-semibold`. Needs kol-theme ≥0.210.3; the app loads Inter.

## 0.333.2: 2026-11-03

- **`Button variant="bare"` keeps its type on touch** (BareButtonTouchRung, kol-website metric): it stamps `kol-menu-btn--bare` beside the borrowed `kol-menu-btn`, and kol-theme 0.210.1's touch rung skips it. A bare surface set `kol-helper-12` computes 12px on a phone, as the doc promised.

## 0.333.1: 2026-11-03

The ladder (taxonomy § The ladder, user rulings), patch, no API change:

- **`Rail` (and its alias `ShellDrawer`) → organisms.** A whole region of the screen, not a small unit.
- **`ButtonGroup` → molecules.** It paints buttons, stacked or in a row.
- The old deep paths still resolve (`./molecules/Rail`, `./molecules/ShellDrawer`, `./utilities/ButtonGroup` in `exports`), so `@kolkrabbi/kol-component/molecules/Rail` keeps working.

## 0.333.0: 2026-11-03

FloatFoldBothSidesGrey (kol-fxr), minor:

- **TabsRow `foldSide="swipe"`**: a foldable pill folds to the edge the swipe went toward (left or right), not one fixed edge.
- **TabsRow `foldTone="handle"`**: the edge tab is the grey edge handle (iOS's): `--kol-oq-24` ground, `--kol-oq-96` chevron, whatever the pill's `surface`. `foldTone="ground"` (default) is today's tab. Both unset, nothing changes.

## 0.332.0: 2026-11-01

GrowthLineSeedOutline (kol-atlas), minor:

- **`GrowthLineStage seed="outline"`** starts the line on the shape's edge, inset `minGap`, so it fills inward: the path itself for a path `d`, the density's 0.5 iso-line for the orb or a canvas fn; under `intro` it replaces the centre seed. `seed="centre"` (or none) is today's. A number is still the rng seed. Needs kol-growth 0.5.0.

## 0.331.0: 2026-11-01

LoaderAppIntro (kol-fxr: the loader is the line), minor:

- **The app loader's runtime lives here now** (`src/utilities/loaderApp.js`): `hideLoaderApp` plus the intro claim, `claimIntro()`, `introClaimed()`, `endIntro()`, `releaseIntro()`. kol-framework re-exports all of it (its documented home); it moved because GrowthLineStage claims the intro and kol-component never imports kol-framework. With `kol-intro` on <html> (stamped by `loaderApp({ intro })`) and nothing claiming, `hideLoaderApp()` waits 600 ms and, still unclaimed, ends the intro and hides the loader at once. Without the stamp it is unchanged.
- **`GrowthLineStage intro`** claims a stamped intro on mount, hides the loader on its first drawn frame (`minMs: 0`) and ends it with the intro; gone before its first frame it lets go (the 600 ms fallback). No stamp → as 0.322.0.
- **`GrowthLineStage onIntroBreath`**: fires as the rest begins (3.8 s), and at once where the intro does not play (reduced motion), beside `onIntroEnd`.

## 0.330.0: 2026-10-31

**One menu engine** (plan-2026-10-31-menu-engine), minor, public props unchanged:

- **`Menu` is the engine**: `trigger` slot or `anchor={{ x, y }}`, `align`, `fused` (a select's list), `closeOnSelect`, controlled `open` / `onOpenChange`, `panelClassName` / `panelStyle` / `rootClassName`. The trigger's resolved `--kol-tone-*` ride onto the portalled panel, so a menu inside a `kol-tone-*` wrapper floats on that tone.
- **Rebuilt on it:** `Dropdown` (fused), `MultiSelect` (columns; + `align`), `MenuItem` (menubar), `ContextMenu` (anchor; `useContextMenu()` drops `popover`, adds `x` / `y`).
- **`MenuRow` `indicator`** `'dot' | 'check' | 'chevron'` (kol-icons, never typed) and **`kbd`** (a `Kbd` cap). `shortcut` is deprecated; a string renders as `Kbd`. Single picks wear the dot, many-of-N the check: Dropdown, MultiSelect, MenuDatePicker, SplitToolButton, MediaLibrary's menus.
- **`Dropdown multiple`** + `label`; `SettingsMulti` on it (no summary row, no typed ✓, the list stays open).
- **`tone="faint"`** (oq-06) in `TONES`; Dropdown `variant="raised"` is its retiring alias.
- `Combobox` panel on the fused menu panel; `AppItemMenuProvider` on `MenuRow`.

kol-fxr plan 51 4.4: four lobby tickets, minor:

- **`BezierPathEditor`** (new atom: lobby BezierPathEditor), a 2D bezier node editor. `value: [{ x, y, hl?, hr? }]` normalised 0–1 (handles are offsets from the anchor; a missing one is a corner), `onChange(points)`, `closed`, `aspect` (the box fills its width), `size` xs, sm, md (knob sizes), `minPoints`. Drag anchors and handles; double-click splits the nearest segment shape-preserving (`pathMath`'s `splitSegment`); alt-click deletes. Control ground, path oq-80, leashes oq-24, handles oq-48, anchors the accent; no border.
- **`FunctionPlot`** (new atom: lobby FunctionPlot), y = f(u) over u 0–1 in SVG: `fn` or `samples`, `min` / `max` (auto), `cursor` (line + dot, the curve solid behind it, faint ahead), `height`, `labels`. Ground oq-04, zero line oq-24, labels oq-48, curve the accent.
- **`ParamBindDot`** (new molecule: lobby ParamBindDot), the dot beside a param row on `Menu`: `bound` (the accent fill), `mode` (tooltip + name), `items` (every Menu row key), `label`, `size` (hit box a field's height). Rest oq-48 ring, hover oq-80.
- **`StepList` rows take the layers list's slots** (lobby ItemList): optional per-row `swatch`, `shown` (an eye; `onToggleShown(i)`), `control` (an inline node after the name) and `actions` (`[{ icon, label, onClick, hidden }]`, a hidden one keeps its slot). The whole row selects; a plain list renders as before.
- **`ColorPickerPopover footer`** (lobby ColorPickerPopoverExtras): a node or `({ close }) => node` under the hex row (inline: last), so palette swatches and quick states can close the panel.

## 0.329.0: 2026-10-31

- **`OriginPicker`** (new atom: lobby OriginPicker, kol-fxr), the 3×3 transform-origin / anchor picker. `value: [x, y]` (each 0, 0.5, 1), `onChange([x, y])`; a radiogroup of nine radios ("left top" … "center" … "right bottom", `ariaLabel` for the group), roving tabindex, ←/→/↑/↓ move selection and focus. `size` xs, sm, md: the square is a field's height (22, 26, 32; touch 32, 32, 36), on the control ground (`--kol-tone-bg`, `tone` accepted), no border. Dots oq-24, hover oq-48, selected the accent; focus the quiet ring. Replaces fxr's hand-built `AnchorPicker`.

## 0.328.0: 2026-10-31

- **NavRail `variant="top"`**: the horizontal top rail, built from the rail's own parts (user 2026-10-31: *"it would have to be a TopNavRail? and completely rebuilt with Rail Component?"*). 48 tall, `px-4`, the fg-08 rule below: the logomark row (mark + app name, `kol-helper-12 uppercase`), `items` as rail rows (nav Button rung + rail label, `aria-current` on `currentPath`), then `actions`, the right slot for views and menus (`Menu` + `MenuTrigger`). No grab, no drag; a row's `sub` is not drawn. Replaces Atlas's `/lab` header ("Lab bar").

## 0.327.0: 2026-10-31

- **NavRail: a drag holds its width** (RailDragHoldsWidth, kol-fxr): the `app` rail's release keeps the dragged width, no snap; the drag runs 48 → 560 (`RAIL_MAX`, was capped at the open width). A click on the pill still toggles 48 ⇄ the open width and resets a custom width. Under 160 (`RAIL_LABELS`) the rail is icons only (labels, chevrons and the mark's title hide via a container query on the rail) and `railOpen` reports from that threshold, live during a drag. Nothing persisted, as before.

## 0.326.0: 2026-10-31

- **Dropdown `variant="raised"`**: the menus' faint raised look on a select: trigger, open trigger and panel all on oq-08 with the float shadow, one tone closed or open. Opt-in; the default select is unchanged (user 2026-10-31: *"I dont wanna break anything, should we just make a variant?"*).

## 0.325.0: 2026-10-31

- **Menu rows can be links**: `MenuRow href` (and `href` on a `Menu` item) renders an `<a>`: cmd/ctrl/shift- and middle-click open a new tab, a plain click still runs `onClick` (the app's router). DocumentHeader's menus lost real links in kol-framework 0.68.0; apps/document passes `href` again.

## 0.324.0: 2026-10-31

- **SectionText `variant`**: `level` renamed to `variant` (page, app, section, content, document), the one word for a variant (user 2026-10-31: *"why is SectionText LEVEL"*). `level` stays a deprecated alias on the retirement ledger; PageHeader takes the same.

## 0.323.0: 2026-10-31

- **TabsRow dock slots light on hover**: oq-04 ground, on-primary ink (the nav row's hover), built in: the slot's rest ground and ink ride `--slot-bg` / `--slot-ink` so the hover class wins without `!`. AppFloatNav's forced override (kol-shell 0.95.0) goes.

- **`SectionText level="document"`** (DocumentIndexFigma, kol-atlas 2026-10-31): the Research page header: h1 36px / 1.2, weight 700, −0.005em, display face (`--kol-font-family-sans`), 12 under it; the lede 15 / 1.6 in the body face (`--kol-font-family-sans-neutral`) to 724px. kol-framework's `DocumentIndex` renders its `title` / `lede` with it. Additive.
- **Quiet menu triggers**: a labelled `MenuTrigger` has no ground at rest or on hover, only while open (oq-08, the panel's); the ⋮ keeps its hover. Every ready-made menu opens 8px under its trigger.

- **`MenuDatePicker`: trigger and panel one family** (metric Round 6, user: *"relation ship between tab and dropdown is much better at reference"*). The trigger shows its chip at rest (the tab's pressed oq-08, the same ground as `.kol-menu-panel`); the panel opens right-aligned 8px under it. New **`Menu` `offset`** (default 4, unchanged for the other menus).
- **`MenuFilter`: active filters inside the menu** (metric Round 6, 2026-10-31, user: *"dont put this tag there, it breaks the layout"*). `active` (`[{ key, label, group, field? }]`) is now an "Active" section at the top of the menu (`MenuLabel`, one `MenuRow` per filter: click is `onPick({ group, field })` to edit, × is `onRemove`; "Clear all" at 2+), then a rule, then the categories. The chip line under the trigger and the count `Badge` are gone; the trigger holds its `pressed` ground while any filter is set. A group with exactly one field is a plain row (no flyout). Breaking for callers that reserved room for the chip line (metric only).
- **Modal variants** (user 2026-10-31: *"do we not use variants for different styles?"*). `variant="lift" | "bordered"` on the modal family: `ModalProvider variant` sets the prompts' default, each `prompt` / `confirm` / `alert` / `form` call can pass its own, and `Dialog variant`. `lift` is `.kol-overlay-panel` (oq-04, no border), `bordered` the page surface behind an fg-08 hairline. Defaults unchanged: prompts bordered, Dialog lift. apps/overlays shows both.

- **`SettingsRow` `stack`** (metric Round 3, 2026-10-31): the label above the value, both at the row's start; `SettingsSections` passes a row's `stack`. Additive.
- **The Menu\* family** (metric Round 4, 2026-10-31): one family, one prefix. New **`Menu`** (a `trigger` render prop `({ open, props })` + `items` as data: `{ heading }`, `{ divider }`, `{ label, icon, trailing, current, checked, kbd, disabled, tooltip, items, onClick }`: `items` makes a flyout; `search`, `align`, `minWidth`, `children` above the rows). Parts: **`MenuTrigger`** (`Button variant="tab" size="sm"`, `pressed` while open; `iconOnly` = the ⋮), **`MenuPanel`**, **`MenuLabel`**, **`MenuRow`**, **`MenuDivider`**, **`MenuFlyout`**. Ready-made, data and callbacks only: **`MenuFilter`** (category `groups`, flyouts, disabled rows with their reason, active-filter chips + count), **`MenuDatePicker`** (range `groups`, key shortcuts, custom range, `compare`), **`MenuMore`** (⋮ + `items`). Needs kol-theme (Unreleased).
- **Deprecated** (30-day ledger): `MenuDropdownItem` → `MenuRow`, `MenuDropdownDivider` → `MenuDivider`, `MenuDropdownNest` → `MenuFlyout`, same components, renamed.
- **`Dropdown` is the select only**: the `items` / `trigger` action menu added in the working tree (never published) moved to `Menu`.

## 0.322.0: 2026-10-31

- **GrowthLineStage: the line settles, the wave, the intro** (GrowthLineIntro, kol-fxr HomeStage, for kol-atlas). On kol-growth 0.4.0: the line cools and goes still with no hard stop (two steps a frame while it grows, one while warm), the pointer is soft and follows its own speed, and **a resize keeps the line**, re-centred, shape re-sampled, never reseeded. New **`wave`** (default `{ ms: 24000, a: 9, l: 640 }`, `false` lets a settled line sleep; off under reduced motion). New **`intro`**: the line grows only inside `shape` (at `fit` 0.5) in the emphasis ink for 3.8 s, breathes 4 s, then grows out to the orb over 4 s while the stage's ink fades up; the pointer waits. New **`onIntroEnd`**. Default `params` growth 8 → 2.5 (the engine's new per-front-edge rate); the default cap follows the area (w, h/90). Showcase preview: an `intro` variant with the hexagon.

## 0.321.0: 2026-10-31

- **MetricDashboardUpstream** (kol-website metric's /demo-11, its disconnected copies folded back). **`MenuDropdownDivider className`**: the rule's colour and spacing, whole (default `border-oq-08 my-1`, unchanged). **`MenuDropdownNest rowClass`, `panelClassName`, `panelStyle`** (flyout): the nest row's type/padding/height/fill whole, the flyout's surface and its place beside the row; a `marginLeft` gap mirrors to `marginRight` when the panel flips. **`ResizeHandle`** exported from `ColumnBrowser` (the grab gesture with `GRAB_COLUMN`, drawn by `.kol-column-browser-resize-x|y`), no more inlined tuning. New **`Combobox`**, a searchable value field: `SearchInput` (outline, sm) over Dropdown's own panel and sm rows (`MenuDropdownItem`), width-matched. New **`Dialog`** (in `Modal.jsx`): Modal's `.kol-overlay-scrim` + `.kol-modal` shell holding any children, portalled, at z 150 so the DS's floats (z 210+) open above it; Esc and the scrim close it.

## 0.320.1: 2026-10-31

- **Settings switch rows: one rhythm, level with their label** (user, on the showcase's settings next to Media's: *"its too much gap between toggles?"*). `SettingsSections` gives a section of only `type: 'switch'` rows the 4px row gap by default (`rowGap` 1, as the docs always said): the showcase's shell settings sat 32px apart, Media's 28. `SettingsRow`'s control cell is `flex` (was `inline-flex`, which rode the label's text baseline and set the switch 5px low) with a 24px minimum height, so switch rows keep their 28 pitch. Measured: both panels 28 apart, switch centre = label centre.

## 0.320.0: 2026-10-31

- **Round 3's float, accepted** (W16, 2026-10-31). `Button` / `Input` `variant="float"` are capsules whose height and type step together: 28, 36, 44 with 12, 13, 14 (touch 36, 44, 52, 13, 15, 16), an 18 (20) glyph; the provisional 44 / 18-radius shape is gone. New: **`Tooltip variant="float"`** (an inverted pill, 24 / 28), **`SegmentedToggle variant="float"`** + `surface` (a capsule track 6 in, the selected pill filled), **`TabsRow variant="float"`** (chip's row as capsules, the selected one oq-16). **`floatSurfaceClass(surface, medium)`**, `FLOAT_SURFACES`: `solid`, `glass-dark`, `glass-light` to kol-theme's classes; glass-dark stamps `.dark`.
- **⚠ `TabsRow` pill is round 3's nav**: 66 tall (`TABBAR_PILL_H`), 56 slots 4 apart (`TABBAR_PILL_GAP`), 5 in, 28 glyphs, the lit slot a 56 circle at oq-16 (`active` `fill` and `circle` now draw the same); `surface`, `split` (the last slot its own 66 circle 8 off the bar, the × while collapsed) and `labels` (items 58 × 84, a 24 glyph over an 11 label). `tabbarPillWidth(count, { labels, split })` changed value; `tabbarPillSlot(at, { count, labels, split })` is new. Slots name themselves in the float Tooltip. Needs kol-theme (Unreleased).

## 0.319.2: 2026-10-30

- **`GrowthLineStage` rests** (kol-fxr plan 44 6.1: 0.319.1 still jittered). `settle: 120` by default on kol-growth 0.3.0: the packed interior cools and stops, so only the growing front and the pointer's wake move; one step a frame (the front-only growth keeps the old pace); the pointer zone is retired. `params.settle` overrides, `0` is 0.319.1's behaviour. Needs kol-growth 0.3.0.

## 0.319.1: 2026-10-30

- **`GrowthLineStage` sits still once finished** (SignedOutStageStill, kol-fxr). A `full` flag is set once at the cap (reading the live count let merges drop it back under the cap, so the whole line stepped forever; after it only the pointer's zone steps (`r` 0.36, min(w, h)); a resting pointer is not a force) it pokes and wakes only on a move over 0.3 px or a press, and sleeps a second after it stops. `bleed: 48` by default (`params.bleed` overrides). Needs kol-growth 0.2.0.

## 0.319.0: 2026-10-30

- **`GrowthLineStage`** (GrowthLineStage, kol-atlas: fxr's growing line as a stage any app can grow into a shape). kol-fxr's HomeStage sim loop on the new engine `@kolkrabbi/kol-growth` 0.1.0 (now a dependency): one `<canvas>` filling its box at dpr ≤ 2, a closed line growing into `shape` (`'orb'` (default), an SVG path `d` drawn centred at `fit` (0.6), or `(w, h) => canvas`) with `params` (`{ minGap, maxGap, contrast, growth }`, the orb's `{6, 24, 1.4, 8}` by default), `cap` (`min(14000, w·h/112)`), `seed` (a `mulberry32` seed, random when absent) and `pointer` (true). It grows, then stops drawing (no rAF); a move pushes the line, a press blasts it, and it settles a second after the pointer leaves. Ink is the canvas's computed `color` (pass a `text-*` class), repainted on a `data-theme` flip; the stage clears to transparent. **Reduced motion** grows the line off screen and draws it once, with no pointer force. fxr's transport / epoch keying, editor schema and `?stage=logo` switch are not carried.

## 0.318.0: 2026-10-30

- **`Button variant="float"`, `Input variant="float"`**: the floating style B's shape (FloatingStyleAndSignInDemos, kol-fxr): a 44 control (44×44 icon-only), an 18 radius; Button keeps its `tone`'s ground, Input sits on the page's ground inside a float box. A composed float component (kol-shell's `AppFloatNav`, `AccountForm variant="box"`) passes it; a consumer never sets it by hand. Styles are kol-theme 0.201.0's `.kol-btn-float`, `.kol-control--float`.
- **`TabsRow` pill**: `shadow` is the KOL float shadow (`--kol-shadow-float`, was a local 40px blur), and every pill slot names itself on hover in the KOL `Tooltip`.
- **The float values are provisional**: they will change in later releases as the research lands; call sites stay as they are.

## 0.317.7: 2026-10-30

- **`DocsToc` entries take `children: [{ id, label }]`** (DocsTocRailChildren, kol-atlas, on `/lab/t1/type-scale` the ticks under each section were inert graduations, the same count for every gap). On `variant="rail"` the gap under a sectioned entry is one tick per child instead of `minors`: a graduation at rest, a link in the tab order, its label (`kol-helper-10`, smaller than the section's) shown under the lens near its peak, a click going through the same `onNavigate`. The rail's height follows the content. The spy observes the children too: the active child takes the active ink and its section stays lit; the list marks the section. `snap="label"` locks to every labelled link. **`useScrollSpy`** handles nested ids: the innermost visible element wins, and a section takes the active mark back when its entry leaves the band. No `children`, no change. Styles are kol-theme 0.200.6's `.kol-toc-child`.

## 0.317.6: 2026-10-30

- **Get Info on a file draws its preview and hugs it** (MediaGetInfoFileBody, kol-website, on `asmr-sharp.mp4`, a 1080 × 1920 reel, the facts sat at the top of a capped, scrolling box whose lower 60% was the video with no frame painted). The preview is the image or video at the modal's width and its own ratio, never taller than 32vh, so the window ends at the preview; the video loads at `#t=0.1`, so a frame paints under `preload="metadata"` without a poster. The folder case, the frame and Space's Quick Look viewer are unchanged.

## 0.317.5: 2026-10-30

- **`ColumnBrowser previewPlacement="inline" | "dock"`** (ColumnPreviewDocked, kol-website: Columns put the preview straight after the last open column, so it moved as folders opened and closed): `dock` pins the preview pane at the right edge at its `columnWidths.preview` width, beside a strip of columns that scrolls on its own, the way Rows and Grid dock theirs; empty until something is shown; its handle sits on the pane's left edge and still writes `columnWidths.preview`. `inline`, the default, renders exactly as 0.317.4. **`MediaLibrary previewPlacement`** forwards it, `dock` by default. The strip's divider rule is kol-theme 0.200.5's `.kol-column-browser-strip--dock`.
- **⌘I is a Get Info modal** (MediaGetInfoModal, kol-website, 0.317.4 drew a folder's preview pane at overlay size with no container: a full-height folder plate on the scrim). ⌘I now opens Finder's Get Info inside Quick Look's window (`QuickLookFrame` in a `FullscreenOverlay`, as `MediaInspector` draws it): the header bar (name, a `·` meta line, copy URL, download, ×), then a head row (a small kind glyph, the name, the size, "Modified"), the tags, General (Kind, Size in bytes and readable with "for N items" on a folder, Where as `bucket › folder › …`, Newest or Modified; a file adds Type, Dimensions or Length and URL) and, for a file, a small preview. ⌘I again, Esc or × close it. Space on a folder opens the same modal, so the plate is gone from every overlay; Space on a file is the Quick Look viewer as before. No new props.

## 0.317.4: 2026-10-30

- **`TabsRow type="mono-light"`**: the `sans` row exactly (14px at 300, 20px glyphs at the set's 1.5 stroke, a 1px underline, the 40px row, 24 between tabs) on JetBrains Mono instead of Public Sans (the user, 2026-10-30: *"make another variant just like this one but mono, JetBrains Mono, keep it light"*). The face class is kol-theme 0.200.4's `.kol-tab-mono-light`.
- **The underline tab's ink is the opaque ladder, label and glyph together**: oq-48 at rest, oq-80 under the pointer, oq-96 active (the user, 2026-10-30: *"hover state 80, active state 100, like the icons"*). It was fg meta and emphasis on the label with the glyph on its own steps.
- **`MediaLibrary infoKey="mod+i"`** (MediaLibraryInfoKey, kol-website, picking a folder in Columns showed nothing beside the list, and no key opened its facts): ⌘I (Ctrl+I elsewhere) opens the info overlay Space opens, on the pick, a file's Quick Look, a folder's facts, in Columns, Rows and Grid; in the columns the open folder is the pick. Esc closes; `false` turns it off. It shares `settingsKey`'s guard (now one `useHotkey`, no other modifiers, no repeat, not while typing). Also **`columnFolderInfo`** (default on): Columns draws the open folder's facts pane in the preview column, as the rows do for a picked folder, through a new `ColumnBrowser renderFolderPreview(level, width)`; `false` leaves the column empty as before. The library page has no pick, so it takes neither.

## 0.317.3: 2026-10-30

- **`MediaLibrary previewFrame="native" | "preset"`** (MediaPreviewNativeRatio, kol-website: a certificate taller than its nearest preset lost its top and bottom): the preview pane and the column / Quick Look frame take the file's own ratio and show it whole, a very tall one capped at the media box's height; `preset` is the older look, snapped to the nearest preset and filled. Grid tiles are untouched. Also **`settingsKey`** (`','`, AppHub's guard, no modifiers, no repeat, not while typing; off when `onOpenSettings` hands the gear to a host, or on a library page without its header) toggles the settings drawer, and **`settingsOpen` / `onSettingsOpenChange`** let a host drive it, on both pages.
- **`TabsRow type="mono" | "sans"`** names the underline row's type (his word, 2026-10-30): `mono` the default row, `sans` the neutral sans at 300 with the set's 1.5-stroke glyph, a 1px underline and the 40px row (his word, 2026-10-30). It replaces `size="md"` (0.317.1–0.317.3), a flag wearing a size's name that only `LabWindow` passed: the theme class is `.kol-tab-sans` (kol-theme 0.200.3).
- **`TabsRow variant`** is the prop for the look, underline, chip, text, stacked, the DS's one word for it (control-chrome: "variant is the look"; the user, 2026-10-30: *"USE VARIANT"*). `look`, the 2026-10-17 coinage, is read as a silent alias so published call sites keep working; every call site in the repo says `variant`. The three deprecated aliases (`TabChips`, `MobileTabBar`, kol-shell's `TabStrip`) spell it the same.
- **`ColorPickerPopover inline`** mode picker is the plain `Dropdown`, `variant="nav"` was a Button tone pushed through a prop Dropdown never documented (the user, 2026-10-30: *"USE REGULAR DROPDOWN"*).
- **`ColorPickerPopover`** channel number boxes are 56 wide by the Input's own `width`, in 0.317.2 `chars` alone did not hold against the row's flex and the box stretched to the rail (caught in the review-8 pass).
- **`TabsRow type="sans"`** wears the neutral sans (`--kol-font-family-sans-neutral`, kol-theme 0.200.3): the user's reference, Adobe's tab strip.

## 0.317.2: 2026-10-29

- **`TabsRow size="md"`** is medium weight with its glyph at a 2 stroke (review 8: *"the problem … was thickness and stroke"*).
- **`ColorPickerPopover inline`**: the label is the eyebrow (the rail's label style); the channel strips' number box hugs three characters by the Input's own `chars` (the utility width was not honoured in a consumer and the box ran past the rail, ref 81).

## 0.317.1: 2026-10-29

- **`ColorPickerPopover inline` is Adobe's Base color panel** (BrandLabToolWindow review 7 (the user: *"MISSING ELEMENTS"*): the label row with the mode as plain text at the right (`Dropdown variant="nav"`); in HEX one field) the swatch, the hex and `hexEnd` inside the Input (`slotLeft`, `slotRight`); the square, then the hue strip; the mode's channels; and brightness, the ☀ ramp, in HEX and RGB. The eyedropper button is gone (not in the reference).
- **`TabsRow` underline `size="md"`**: the sans body face, a 20px glyph, a 48px row, 24 between tabs (the user's ref, Adobe's tab strip). The lab window's rails wear it.

## 0.317.0: 2026-10-29

- **`SegmentedToggle` is borderless by default** (the user: *"WE DONT USE BORDER, almost NEVER … DONT USE FUCKING BORDER unless I APPROVE it"*): the default variant draws the `sunken` tone, with no outer stroke. The old bordered chrome is `variant="outlined"`, for where he has approved a border. Every caller in the estate goes borderless with this release.
- **`ColorPickerPopover trigger`**: any node opens the same panel (the lab's hex, Adobe's Edit color). Also `placement`, `alpha={false}`, and `brightness`, a brightness row with its number.
- **`Button variant="tab-filled"`** and **`TabsRow look="chip" filled`**: the tab chip visible at rest (oq-04, meta ink), oq-08 in full ink on hover, oq-12 pressed down, oq-16 selected. The lab window's rail tabs wear it.
- **`ColorPickerPopover inline`** takes the editor colour panel's shape: swatch, eyedropper (where the browser has `EyeDropper`), the `#` hex at six characters and `hexEnd` on top; the mode a full-width Dropdown; the hue strip over the square.
- **`TabsRow` underline tabs take `icon`** before the label, in opaque ink (oq-96 active, oq-48 otherwise: icons take oq, never fg); `filled` chips sit 8px apart.
- **`ColorPickerPopover modes`**: a head row (`title` and a mode Dropdown) and HEX, RGB, HSB, Lab, each channel a gradient strip with its number. Its hex field takes the wrapper's tone (no forced `filled`).
- **`ColorPickerPopover inline`** (the same panel in the page, with a `hexEnd` slot), and **`PaletteHarmonyWheel`** scales its ring, margin and dots with `size`, where a small wheel used to throw on a negative radius.
- **`NavRail variant="site"`: every row is overridable** (NavRailRowProps, kol-website, *"props are good … props make things flexible"*). Label case per rail (`case`), per level (`caseCategory` / `caseGroup` / `casePage`, defaults upper / upper / as-written) and per node (`case`): `as-written`, `upper`, `lower`, `title`, `sentence`, in CSS so the label stays the authored string. `icon` on any node at any depth, through `iconComponent`; `iconSize` per level (`{ category, group, page }`, 16 / 12 / 12) and per node; `alignIcons` (default on) holds one icon column across a level; `collapsedIcons: 'all'` shows an open category's icon pages on the collapsed rail (default `'category'`). Per node: `trailing`, `className`, `title`, `external`. With none passed every rail renders as before (site-hub's rail: same DOM, same pixels).
- **`Stepper` takes its wrapper's tone**, as Input does. It forced `kol-control--filled`, so in a toned rail it drew a second tone beside a Dropdown (BrandLabToolWindow: *"2 different dropdown tones"*). Without a wrapper it is filled, as before.

## 0.316.0: 2026-10-29

- **`TabsRow overflow`** (TabsRowOverflow, kol-website, six underline tabs are 394px, so record wrapped the row itself): `scroll` (default) keeps one line that scrolls sideways, no scrollbar, the clipped edge(s) fading, the active tab kept in view on change and on arrow keys; `wrap` breaks onto a second line. Every look but `stacked`. `useScrollFade(ref, enabled, 'x')` fades sideways.

## 0.315.0: 2026-10-29

- **The board parts and one Quick Look** (DocumentLibraryAndBoardParts, kol-website: *"DASHBOARD NEEDS TO CONSUME DS COMPONENTS"*). `Kanban` (controlled columns and cards, drag within and between columns, ‹ ›, outside drops by a `dataTransfer` key, card/column action slots, stacks on a phone). `SortableGrid` (auto-fill tracks, reorder by a grip, drag or arrow keys). `FlipCard` moves here from kol-hardware and gains `height` (a fixed tile, each face scrolling), `defaultFlipped` and faces as `({ flip }) => node`. `ProgressBar`. `StatusChip cycle` (a click steps to the next option; `placeholder`). `formatAge`. `FileQuickLook`, the dim, the window, ‹ ›, a download: the composition DocumentIndex and record each drew by hand.

## 0.314.0: 2026-10-29

- **`TimeSet`** (TimeSetAndSiteRailFade, kol-website: *"we might just need day? and then we have a full 'time' set?"*): kol-atlas's Timeline, Month, Week views, carried verbatim (`organisms/time/model.js`, `view.js`), and a new **Day**: one day by hour. It shows the phases running that day and its untimed checkpoints in an all-day lane, timed checkpoints (`time: "14:00"`) on their hour, and the Today line at the hour now. One switch, one legend, one model (`timelineModel`), a phase's detail on click; `renderTimeline`, `mountTimeline`, `printTimeline` are exported too. Its styles are kol-theme's.
- **`useScrollFade(ref)`**: the scroll state kol-theme's `.kol-scroll-fade` fades by. It sets `data-fade-top` once a box is scrolled and `data-fade-bottom` while more lies below. The site rail (`NavRail variant="site"`) and the app rail wear it: both edges now fade where the list clips, not only a permanent foot.

## 0.313.1: 2026-10-29

- **A tilted card's edge stays smooth** (TiltCardEdgeBanding, kol-website, the user: *"banding on the type foundry card — didn't we fix this already?"*). kolkrabbi.io fixed this on 2026-08-27, but the fix was lost when the site moved onto the package. `useTilt`'s style now carries `backface-visibility: hidden`, `will-change: transform` and a 1px transparent outline, so the browser anti-aliases the rotated edge and the box keeps its own layer: no stair-stepped edge, no shimmering text. It sits in the hook, so TiltCard, TiltBento's tiles and the shelf's cards all get it; TiltCard's static branch carries it too. Checked mid-tilt on TiltCard and TiltBento.

## 0.313.0: 2026-10-29

- **`VariantsControl` drags, carries a page's facts, and fits a phone** (LayoutsAppPages, kol-website). Drag the button anywhere and it stays there, remembered per app; a double-click puts it back; a drag never opens the panel, a click does. `children` render under the rows, the place for what the current variant is. A row wider than the panel scrolls sideways in its cell, so every option stays one tap away at 390.

## 0.312.0: 2026-10-29

- **`VariantsControl`** (OneVariantsControl, kol-website, user: *"why are they reinventing the wheel? we already have a component for this"*): apps/catalog's `VariantsButton`, shipped as it was. It is the round `slider-01` button pinned top-right at the shell's page pad, with its shadow, opening a `PopoverPanel` of labelled `SegmentedToggle` rows. `axes = [{ key, label, values | options }]`, `value` by key, `onChange(key, value)`, and `style` lets a host whose chrome holds that corner move it. catalog, shell and rails each had a hand copy and now run on it; apps/layouts' invented pill is gone in its favour.

## 0.311.3: 2026-10-29

- **`AsciiCursor` carries kolkrabbi.io's 2026-08-25 fixes** (AsciiCursorFireworkSetStateInRender, kol-website). `Firework` advances its frames on the interval and reports done from an effect guarded by a ref, so there's no `setState` in render on a click burst and the interval no longer restarts while the cursor moves. A right-click spawns the invader without swallowing the browser's context menu. The crosshair reads 0.9 in light and 0.5 in dark, where it was one washed-out 0.5. Walked: four bursts, no warning.

## 0.311.2: 2026-10-29

- **Contexts are made once** (WebsiteFrameContextStillSplit, kol-website): every `createContext` is created on a global key, `globalThis[Symbol.for('@kolkrabbi/<pkg>/<Name>')] ??= createContext(…)`. On Vite 5 a barrel's re-exports carry `?v=` and the package's inner imports do not, so a context module loaded twice and a provider and its hook held two contexts (kolkrabbi.io's `/work`). A second copy now hands back the first one's context. `validate-relative-imports` refuses a bare `createContext(`. No behaviour change.

## 0.311.1: 2026-10-28

- **Relative imports name their file** (WebsiteFrameDuplicateModules, kol-website): every `./x` import now carries its extension. Vite serves raw source by the URL it was imported with, so `./Ctx` and `./Ctx.jsx` were two modules in dev and a provider and its hook held two contexts. `validate-relative-imports` keeps it from coming back. No behaviour change.

## 0.311.0: 2026-10-28

- **TabsRow `dock`** (PhoneNavDock, kol-fxr 2026-10-28): the stacked pill on a desk, shown from md up, hidden below, placed at the content's bottom-left (`--kol-shell-rail-width` + 64, 64 up) instead of centred. kol-shell's `PhoneNav variant="dock"` sets it.

## 0.310.0: 2026-10-28

- **Quick Look sends the sign-in cookie for private files** (ArticleRendererHomeHeroSelection, kol-website: a PDF on private.kolkrabbi.io answered 401 while its image and download worked). `PdfPage`, `PdfDocument` and `KindPreview`'s text fetch send credentials for a REGISTERED origin: `registerCredentialedOrigin(url)` (new export, beside `credentialsFor`). `MediaLibrary` registers its signed-in bucket's `publicBase` itself (kol-media-client marks the private bucket `signedIn`); an app registers its own once at boot. A registry, not every cross-origin URL: a credentialed request to a public CDN answering `Access-Control-Allow-Origin: *` is refused, so the cookie goes only where it is wanted. A `credentials` prop on each overrides per call.

## 0.309.0: 2026-10-28

- **`modal.form(title, fields, { okLabel, cancelLabel })`** (HubAccountRow, kol-fxr 2026-10-28: sign-in asks Email and Password): one field per `{ id, placeholder, type?, autoComplete?, defaultValue? }`, resolving `{ [id]: value }` or `null`. The first field takes the focus; Enter submits.
- **Every DS dialog holds still under the iPhone keyboard** (PromptHoldsWithKeyboard, user: *"does the UI have to move upp to show keyboard?"*): the scrim is sized to the visual viewport, so the dialog rides above the keyboard; a field takes its focus without scrolling the page (`preventScroll`), and the document's scroll is put back when the keyboard closes and when the dialog does.
- **`Avatar size="xs"`**: 20, a rail row's glyph (the Hub's signed-in account row).

## 0.308.0: 2026-10-28

- **The site rail's category row: the title navigates, the rest of the row expands** (user 2026-10-28: *"it should expand anywhere except the title, so press title > get overview, press the row f.e. on right of the title, expand category"*). The 12px chevron was the only disclosure target; now the caret is a button filling the whole row under the link, the chevron at its end, and the link passes the pointer through except on its glyph and title. `discloseOnTitle` keeps its meaning; collapsed, the link takes the whole row again. Needs kol-framework ≥0.60.0 (the split row's box).
- **`NavRail variant="site"` fades its tree at the clip** (*"we also are missing a fade when list clips in navrail"*): the app rail's and the workshop rail's 3rem ramp, with room under the last row so the end of the list reads clear. `fade` (default `true`); `fade={false}` draws it plain.
- **`Logomark` → `VectorLoader`** (plan-2026-10-28-identity 1.6: user: *"Logomark is the loader Im talking about, it just has a terrible name … VectorLoader or AssetLoader?"*). The same component (any SVG by URL, fetched, sanitised, inlined in `currentColor`) named for what it does, so it reads as the loader for a consumer's own file and not as one mark. `src` is the URL prop; `svgUrl` still works. `Logomark` stays an export on the retirements ledger and drops when nobody imports it. The showcase's preview reads the brand's wordmark through kol-icons' new `identity/*` path export. `VectorLoader` over `AssetLoader` because kol-brand's retiring folder loader is already called that.

## 0.307.0: 2026-10-28

- **BREAKING (default flip): the site rail's Kolkrabbi credit is opt-in** (NavRailSiteCreditOptIn, kol-website, user ruling 2026-10-28). `NavRail preset="site"` with no `footer` draws no footer box; the `Kolkrabbi Vinnustofa · <year>` link renders only on `footer="credit"` (through `SiteLayout`'s `sideNav={{ footer: 'credit' }}`). A node still renders as before and `false` stays valid. A site that wants the credit passes the opt-in; one that passed `footer: false` can drop it.

## 0.306.0: 2026-10-28

- **`MediaLibrary` asks the client's session once** (MediaClientOneSignInAndPrivateBucket, kol-website). A client with `session()` (kol-media-client 0.7.0) is asked on mount and its `buckets()` read again when it answers, so the Store dropdown shows a signed-in-only bucket (Private) only when signed in. A client without `session()` is unchanged.

## 0.305.0: 2026-10-27

- **The site rail's title navigates, the chevron expands** (SiteRailTitleNavigatesOnly, kol-branding 2026-10-27, user: *"clicking on title shouldnt also expand, that is what the chevron is for"*). `NavRail preset="site"`: a foldernote's title opens its page and no longer discloses it; **`discloseOnTitle`** brings the old coupling back. Two more behaviours that were hardcoded are now props, so a consumer adjusts in its own repo: **`defaultOpen`** (category ids open on first render; default none) and **`openOnRoute`** (open the route's category on each arrival, adding only; default off). Through `SiteLayout`'s `sideNav`.

## 0.304.0: 2026-10-27

- **The phone pill takes an edge, a fold and a circle** (PhoneNavTopAndFold + TransportPill, kol-fxr 2026-10-27: frame E, user-approved). `TabsRow look="stacked" placement="phone" shape="pill"`: `edge` `bottom` | `top` (16 under the top safe-area inset), `border` (the hairline, default on; off keeps the 1px transparent), `shadow` (for a pill over content), `active` `fill` | `circle` (the lit slot a 44×44 1:1 circle), `foldable` with `folded`, `onFoldChange`, `foldSide` (a sideways swipe past 40px folds the pill into a 28×72 edge tab, a tap restores it; a swipe never presses a slot). A stacked tab's `selected` lights it whatever `value` is. **`TABBAR_PILL_TAB`** is exported (the 56 slot), so a sheet can centre on a slot. Every default is today's pill.

## 0.303.0: 2026-10-27

- **A section's own pages start 2px right of its title** (Round 21, user 2026-10-27: *"that line doesnt align with the page titles"*, *"I would have left it at 2px to the right"*). `NavRail preset="site"`: a page directly under a section sits on the rail's gutter (`--kol-sidenav-pad-x`) + 32 + 2 = 54, against the title's 52; it sat on `--kol-pad-chrome-x`, 56. The indent is inline (`pageStyle`), not a utility, so every consumer gets it. A group's pages are unchanged. Pairs with kol-framework 0.57.0 (the chevron at 16).

## 0.302.0: 2026-10-25

- **The standard header, one inset, the bottom rail over the nav rail** (his second review of `apps/rails`, 2026-10-25). `Rail` draws the header line (title, ×, the hairline under it) for every rail with a header (*"title + close!! then divider!!! thats a fucking standard header!!!"*); `SettingsPanel` no longer draws its own `Divider`; 12 from the title line to the hairline (was 24), 24 under it: the air a section divider gets. **The foot is a band**: a full-width rule outside the scroller, the nav rail's Settings foot as the model (*"scrolling would clip there"*); `SettingsFooter` and `RailFoot` draw no rule of their own. `page` has no scrim (*"H does not include dark overlay, that is only settings"*); `SettingsPanel backdrop` defaults to the role's. **`Rail nav`** + **`RailNav`** (the kit): the collapsed nav rail's 48 icon column inside a rail (md nav buttons, the 20 glyph, lit on the active view, no labels) the bottom rail runs the full width over the nav rail and carries its views as glyphs under it (*"same icon system as collapsed siderail … like a siderail in the bottom rail"*); the beside-the-rail measurement of the same day is retired. **`SettingsSections` rows take `type: 'slider'`**: the DS `Slider` across the value column, the track fluid, the readout the DS `Input` at 3 characters with the rail preset, the label column 80 unless set (`min`, `max`, `step`, `value`, `onChange`, `displayWidth`; the Stage's parameters in H). **`Input preset="rail"`** (*"change padding from 12 to 8 on input here and call it a variant or preset for input on rails"*): the rung's height, 8 at the sides, `.kol-control--rail`; **`Slider readoutPreset`** passes it to the readout chip. **`Rail resizable`'s handle is the DS grab**: the proximity-wake pill of the nav rails (`useGrabEdge`, `.kol-rail-grab`, `--top`, `--bottom` on a horizontal edge), not a full-width wash (*"why does bottom rail not have the same grab system as other rails?"*). `RailNav` draws no edge of its own; a pointer press on the nav rail's grab strip no longer leaves focus on it (a rail closing on its key returned focus there and lit its ring). Needs kol-theme ≥0.190.0.
- **`CanvasStudio` snaps the view on `1–9`** (CanvasStudioSnapPositions, kol-mirror 2026-10-25, monitor's RackViewport keys, reused instead of a fourth copy: *"read monitor and see what shortcuts they have set as convention and reuse those"*). Numpad-laid: 7 8 9 the top, 4 5 6 the middle, 1 2 3 the bottom, each left, centre, right; the content box pans to 48 inside the surface's edge or centred on that axis, never zoomed; skipped while typing, with ⌘/Ctrl, with ⌥ (the Hub's page keys) and while locked. `snapKeys={false}` opts a canvas out; `snapRef` names the box (monitor's rack), else it is everything on the layer. `useCanvasViewport` takes `snapKeys`, `content`, `snapPadding`; `CANVAS_KEYS` lists the row (`snap`, studio); `SNAP_PADDING` exported. `CanvasEditor` is unchanged.
- **`Rail role`, the four rails every tool has** (RailRoles, user 2026-10-25: *"they keep making variations old and new and I want to standardize rails … patch rail P, per page settings H, regular settings [,] … then we have the bottom rail on monitor stage and rack"*). `role="patch" | "page" | "settings" | "bottom"` sets the side, the width, the scrim and the key from `RAIL_ROLES` (exported); an explicit prop still wins. `page` is **the settings rail's shell** (*"why is H same as labs siderail and not the same as settings?"*): `SettingsPanel variant="rail" role="page"` is the page's settings rail. **No role draws an edge** (*"border off, but ship with opt in if they want"*); `edge` stays the opt-in. **The bottom rail starts at the shell's nav rail** (*"bottom rail goes over navrail"*): the role measures `.kol-shell-rail` and follows it, hidden on `\`, absent on a phone or in an app with no shell, it runs from 0. **The phone rule**, below 768: `patch` turns into a bottom rail at 70dvh, `settings` and `page` fill the screen, `bottom` stands at 50dvh. **`useRailKey(role, onToggle, enabled)`** binds the role's bare key (P; H; ,; E, never with a modifier, never while typing). The panel carries `data-rail-role` and takes `style`. **Rails stack**: one scroll lock counted across every open rail, so closing them in any order leaves the page scrolling. A bottom or top rail no longer sets `w-full`: left and right 0 give the width. Needs kol-theme ≥0.190.0. The reference is `apps/rails`: the nav rail, the Hub's settings rail on `,`, and P, H, E on every page.

## 0.301.0: 2026-10-24

- **The rail kit, and rails by tier** (RailKit, kol-monitor 2026-10-24, user: *"the patch rail design sucks. wrong width wrong layout … FXR uses a system of components to structure their rails … if we can have some reference source of truth"*). The parts a Rail's content is built from, fxr's inspector anatomy: `RailHeader` (the title line), `RailTabs` (segmented, across the rail), `RailSection` (= `LabeledControlSection`) and `RailRow` (= `SettingsRow`, the same components under the kit's names), `RailHint`, `RailActions` (stacked, or `row`), `RailFoot` (the pinned foot with its own tabs). **`Rail variant="app" | "site"`** is the tier: the side rail's width when none is given and its padding, kol-theme's `--kol-rail-w-*`, `--kol-pad-rail-*` (app 320, site 380, the overlay inset); **`Rail footer`** is a foot pinned under the scrolling body. **`SettingsPanel tier`** (default `app`) reads the same tokens (its 380 is the site tier's now, an app's settings rail is as wide as its other rails (the app number is on open questions round 18)) its header is `RailHeader` and its footer rides `Rail footer`, pinned. The reference is `apps/rails`: every part on its own, then the settings rail, an inspector like fxr's, a list rail like monitor's patch table and the bottom rail, in both tiers. Needs kol-theme ≥0.189.0.
- **The whole card turns, on a key, hover opt-in** (AppCardWholeFlip, kol-monitor 2026-10-24: *"it doesnt truly flip the card, there is still the background that remains"*, *"make the cards flip on a shortcut and disable the hover"*, *"hover flips card? default off"*). `backReveal="flip-card"` is a 3D turner AROUND the card root: plate, text, controls and the card's own ground are the front face, the back a full face on the card's surface (surface-secondary, the card's radius); nothing stays behind. **`flipped`** (controlled) turns a card; **`backHover`** (default off) opts the hover and keyboard-focus reveal in, **breaking for 0.299.0's hover**: a card with `back` no longer turns on hover unless `backHover` is passed. 450ms ease, both faces backface-hidden, never a timed visibility. Needs kol-theme ≥0.189.0 (the selectors moved off `.kol-card`).

## 0.300.0: 2026-10-24

- **`Table` columns take `wrap: true`** (TableWrapTextCell, kol-studio 2026-10-24: a roster's Notes column cut at the edge, the table 1384 wide in a 918 wrapper). A wrapping column draws `kol-table-cell-text kol-table-cell-text--wrap` (kol-theme): the body cell's face and size, wrapping inside a 12–32rem measure. A column naming its own `className` keeps it. Needs kol-theme ≥0.188.0.

## 0.299.0: 2026-10-24

- **`SettingsPanel backdrop`** (SettingsPanelBackdrop, kol-monitor 2026-10-24: *"should use the setup rail uses for settings"*, *"dont narrow, rather cover … we dont want to interrupt the rack layout. just like bottom shelf does"*). The rail variant forwards `backdrop` to its `Rail` (default `true`, so the app Settings tier's scrim stays: olina's 2026-09-03 ruling); `false` is the Rail's own no-scrim setup, the panel alone, no scroll lock, no focus trap, so a page-level rail on the template opens over a live page and its keys keep working. `mode` (`over`, `push`) forwards the same way. Monitor's hand-carried `PageRail` retires on it. The overlay variant is untouched.
- **The File Rail's Files section** (FileRailImages, kol-monitor 2026-10-24: *"it should show images associated with file … literally the files that you could click and view with quicklook (like media) and you can remove them and upload new … You would rather click/select which file or files go to thumbnail"*). An `app` card or row with `images` `[{ id, src, label? }]` gets a FILES section in its rail between the fields and Details: square thumbnails two across, a click opening them in `MediaInspector`; in edit mode × on each and an Upload tile (the DS picker), both writing the whole list back (`onImages(next)` (the rail names a new image's id and keeps drafts, as it does for tags and the note), and the cover PICKED, not uploaded) Cover and Back on each caption (`onCover(src)`, `onBack(src)`, the picked image's src, `null` when that image is removed; the marks read the card's own `media` and `back`). With `images` the Cover row's Upload image goes; without, the rail is as it was. **The pencil leads the foot row** beside download, duplicate and delete (*"the edit icon should move to the bottom row next to download duplicate and trash icons"*); the header keeps only the ×. Storage is the consumer's.
- **`ContentCard back` + `backReveal`** (AppCardBackCover, kol-monitor 2026-10-24, *"both on one card: the output in front and the rack revealed on hover"*). A second cover, passed as `media` is (a src is cover-cropped at `--kol-media-focus`), revealed on hover and on keyboard focus, never on `selected`, which the print `flip` rides. Three treatments for the user's pick on open questions round 17: `flip-image` (default, the media turns on the print flip's 0.4s turn with a real back face, the plate and the corner controls hold still), `flip-card` (the whole card turns, the back fills it bare), `hover` (the back cuts in, no motion). Reduced motion makes both flips the cut; touch keeps the front. Absent `back`, nothing moves. Not named `reveal`: that is the canvas card's overlay node. Needs kol-theme ≥0.187.0.

## 0.298.0: 2026-10-24

- **The foldernote** (user 2026-10-24, site-hub: *"make a prop so you can choose if you want to make the category a clickable page. this is how its set in kol-branding"*). `NavRail variant="site"`: a category with `to` AND `pages` is a page of its own. Its row opens the page and discloses the pages under it, the caret alone toggles the disclosure, lit by its route or any page beneath. No `to` = the disclosure button it was.
- **Group headers uppercase, one ink** (the another-creation reference: *"look at uppercase sections"*, *"just keep them same opacity"*): a `{ label, children }` group's label wears `uppercase` and the subtle ink and never lights; rows under a group sit 2px further in so the dot's edge lands on the label's first letter.
- **One tree in both states**: `RouteLeaf` is hoisted out of the component (declared inside, it was a new type every render and every row's DOM was rebuilt on each toggle, disclosure or route) and the Tooltip wraps a row expanded too, disabled; the collapsed chevron's box lives in the CSS, not a display utility.
- **`expandOnSelect` defaults to `false`** (user: *"dont auto expand rail when you click an icon when its collapsed"*, reversing the 2026-08-09 brand ruling): a press on the collapsed rail does its job and the rail stays collapsed.
- **The rail's x geometry is the chrome inset**: the row and header gutter, the group and page indents, the dot's left read `--kol-pad-chrome-x` (20 on a phone, 24 from 768) instead of a literal 1.5rem.
- **`useDragResize`: a press from collapsed lands on the rung** (user: *"clicking the rail when collapsed should go to that default"*): the stylesheet's width for the viewport, never a remembered drag width; the override is cleared.
- **`PageControls`**: new molecule: a page's own controls in one sticky strip, `toggles` (Tag chips), `views` (SegmentedToggle), `count`, `jump` (TabsRow chips), `legend` (dot + name), every page the same order. Not content filters.
- **`ContentCard variant="article"` no longer zooms its media on hover** (user: *"an annoying habit of using article contentcard with a stupid zoom on hover"*); `zoom` stays an opt-in prop, the hero rung is hero's own.

## 0.297.0: 2026-10-24

- **The file rail shows Date and Size, and its pencil is the rows' size** (user 2026-10-24: *"why is date and size not included in file info?"*, *"why is edit 32px icon when others are 26px??"*). `AppItemMenuProvider`'s rail opens Details with the card's own Date and Size (the same strings the card prints); the header's pencil is `IconFrame sm` (26), the box the × beside it has.
- **Upload image: the cover is settable from the rail** (user: *"same with upload image?"*). A file that passes `onCover(src)` gets a Cover row in edit mode: Upload image opens the DS picker (`utilities/imageToDataUrl`, the longer side fitted to 640, webp) and hands the data URL to `onCover`; `ContentCard` / `ContentRow` carry `onCover` to the rail. HubHome's `onCover(file, src)` is the contract's name for it (kol-shell 0.78.0).
- **Insert on the one card** (`onInsert`): StudioCreate's parts are the same card as the Library's, every field and icon, so Insert moved off the plate: on a card it is the cover's other corner in the download's box (a part carries no mark); on a row it sits before the plate. `ContentCard` / `ContentRow` carry `onInsert` to the `app` item.

## 0.296.0: 2026-10-23

- **Typed settings rows** (user 2026-10-24, on FXR's rail drawing its own sunken dropdown beside the reference's: *"we are literally avoiding this custom per repo shit"*). `SettingsSections` draws a row's CONTROL from data, `{ type: 'choice', options, value, onChange }` is a `SettingsChoice` filling the value column, `{ type: 'switch', on, onChange, disabled?, disabledHint? }` a `SettingsSwitch`, in the surface's tone, never the consumer's; `render` stays for a control the DS has no word for (the Hub's rail refuses it). **`SettingsFooter resetDisabled`**: the reset stays in its place, dimmed and inert, so every rail has the one footer whether or not the app has preferences yet. **The rail's expanded rows are a group** (*"should the expanded list not be a little tighter? … I dont see that its a contained group"*): `NavRail` draws them inside `.kol-rail-group`, the rows on the sm rung (26) with the same 20 glyph and type, on a 4px gap, against the top level's 32 rows on 8.

- **The hubs against the template** (user 2026-10-24, his review of FXR, Mirror and Monitor beside studio-hub). **`SettingsSections` draws a string `value` itself** (`kol-mono-12 text-body`, on the baseline) so a consumer handing rows as data never picks a text class (*"YOU ARE USING A HELPER text for paragraphs … THIS SHOULDNT BE POSSIBLE if you were using a preset"*); a section takes a **`note`** (a sentence or two under the eyebrow, mono-12 in the meta ink, before the rows), and `rows` may be empty. **The file rail's read mode right-aligns every value** (the name, the tag chips, the note) on the value column's edge (*"why is tags in the middle"*); edit mode fills as before. **The `app` card's mark wears the download's box**: `.kol-media-control`, 32 square, the 20 glyph at its rest scale, in the cover's other corner (*"why would the indicator of chrome in the cards not be the same size as the other icon frame"*; it was an IconFrame sm, 26). **The `app` card's date, size never break** (*"the layout of the card CAN NOT CHANGE on resolution available, the field can not line break"*): the group is one line at every width, the `app` grid's floor (kol-shell 0.77.0) is what makes it fit; the `file` card keeps 0.295.0's wrap.

- **The rail has presets** (user 2026-10-24: *"the rail, do you make a preset for this? like catalog has preset?"*): `NavRail preset`, `app` the studio rail (sections enter and expand, the pill on the phone, Media, Sign in, Settings at the foot), `site` the brand rail (`variant="site"` still reads as it), `workshop` the workshop rail (kol-workshop's ShellSidebar, registered through `registerRailPreset`); `RAIL_PRESETS` is the table AppShell reads the phone shape from. **One rule for sections** (*"EFFECTS in LABS is supposed to COLLAPSE, thats the last step"*): a section whose rows hold sections ENTERS and EXITS on Back; a section whose rows are leaves EXPANDS and COLLAPSES in place, Chrome enters, Labs enters, Effects expands. **The words** are those four: `sections="expand"` replaces `"fold"` (still read), and fold leaves the comments and the docs; TabsRow's phone bar `collapsed` / `onExpand` replace `fold` / `onFoldClose`. **A file's `mark`** on the `app` card: `{ icon, label, of? }`, draws it in the cover's other corner (FXR's chrome: Editor, Labs, Randomiser, Morph) and a row in the rail's details.

- **His phone review, round 4 (2026-10-23).** `TabsRow` `shape="pill"`: the phone bar rounded, centred, floated `TABBAR_PILL_INSET` (16px) off the edge, 28px glyphs, the active tab a filled pill (iOS Files beside the full-width bar); **`collapsed`**, while a sheet is open the bar collapses into one round × at its right end (the pill shrinks to a 56 circle where More was, the bar shows the × in More's slot), `onExpand` expands it; `tabbarPillWidth(count)` for whatever aligns to the pill. **`SectionText` / `PageHeader` `actionsPlacement="head"`**: the actions on the title's row whatever the body, centred on it (the Hub's masthead button). **The file rail opens in read mode** (name, tag chips, note and details as text, one row each, no section label over a lone row of the same name) and **the pencil on its header** (`SettingsPanel headerActions`, an `IconFrame nav` as Create's rename) opens edit mode; **a file carries a `note`** (`onNote(text)`, a `Textarea` in the rail; `useAppItem` passes `note` / `onNote` through). **`CanvasStudio fit`**: on open the zoom puts the content's height in the surface and ⌘0 returns to that fit (`useCanvasViewport rest`). **The picker reads as the media app**: its title in the display voice (a modal card, outside the shell's masthead) and the listing opening at the title root with the buckets as rows (`MediaLibraryBrowse startAtRoot`). **On a phone the picker has no foot:** a tap selects, the row's menu leads with **Insert** (`MediaLibraryBrowse onInsert` / `canInsert`), and the × on the title row (`onHeaderClose`) is the way out; the desktop card keeps Cancel and Use. The phone card's body scrolls: the stack hugs its rows and expects the page to scroll, and inside the clipping card nothing did, so rows past the fold were unreachable.

- **The phone tab bar is icons alone** (user 2026-10-23), 24px, the label kept as each tab's accessible name. **`MediaLibrary`'s browse surfaces default their tiles and counts:** with no `thumbnailFor` an image file shows itself (the client's URL, lazy), with no `folderMeta` a folder counts the files under it in the loaded listing: the picker on a phone reads as kol-website's media app. A consumer's own still wins.

- **`NavRail`'s sub rows are full rows** (user 2026-10-23, against fxr's labs rail of 2026-10-22). Folded, a section's rows draw at L1 size and ink (20px glyph, `kol-helper-12`, oq-96), each level shifted 38px so the child's glyph starts on the parent's label column; a folded row may fold again. Under `sections="enter"` every section enters at any depth and the entered list is full rows. The 12px-glyph, oq-64, indented L2 row is retired.

- **The settings rail's close and footer icons step their ink**: oq-80 at rest, oq-96 on hover, no wash (`.kol-ink-step`, kol-theme 0.184.0; user 2026-10-23).

- **`CloseButton` takes `hover` and `frame`** (user 2026-10-23). `hover={false}` keeps the box and padding and drops the wash; `frame={false}` is the glyph alone, no box or padding. Both default on, nothing changes; `states` is kept as `hover`'s alias. The settings rail's × (and so the file rail's) passes `hover={false}`.

- **The settings rail's footer controls are all bare.** Reset (and the file rail's download, duplicate, delete) wore a filled `IconFrame` beside the bare theme toggle every app passes; both are `nav` now (bare, full ink, as the toggle): one look, never mixed (user 2026-10-23).

- **Fixed:** `SettingsChoice` hands its `ariaLabel` to the Dropdown (it passed `aria-label`, which Dropdown never read). The file rail's Delete confirm names the file as renamed inside the rail.

- **The canvas family: one engine, two surfaces** (plan-2026-10-23, user ruling). **New: `CanvasStudio`**, the infinite dotted surface kol-monitor's rack and kol-mirror's desk each carried a copy of: the dot grid (1px `--kol-fg-12` on a 36px cell, scaled by the zoom and offset by the pan), Space+drag, middle-drag and ⌘-drag pan, scroll pans, ⌘ wheel and pinch zoom at the pointer, ⌘0, ⌘= and ⌘− , `G` grid, `L` lock, `F` fps; two fingers pan and pinch, one finger pans empty surface. It is the background only: `children` ride the pan-zoom layer, `overlay` sits in screen space; `gridRef` paints the grid on a bigger box, `view` / `onViewChange` make the view the consumer's to persist. **New: `useCanvasViewport`** (hooks/canvasViewport.js) and **`CANVAS_KEYS`**, the one key table, the editor's `PanZoomViewport` runs on the hook now, unchanged for the editor (its real-terms clamps, rulers, guides and `kol:zoom-*` events stay). **Ruled: ⌘ is the canvas's modifier; ⌥ is the Hub's page keys**, no ⌥ on any canvas.
- **`Canvas` is `CanvasEditor`**: same component, same props; `Canvas`, `PanZoomViewport` and `PanViewport` are aliases on the retirement ledger (one default under two names; the two viewports deprecated in place, a consumer composing its own stage uses `CanvasEditor panEnabled`). `useFps` is re-exported from the hook under its old name.

- **The `app` card and row show title, date and size, nothing else** (user ruling 2026-10-23, reversing 0.292.0's `meta` line: *"that '6 layers 4:5' is ILLEGAL and layout BREAKING … I did not design for it"*). A card with the line and one without put date and size on different baselines. `app` aliases to `file` in `ContentText`; a `meta` passed to an app card is not drawn. A file's counts and dimensions are `details`, shown in the rail below.
- **New: the file's info rail** (his ruling 2026-10-23: *"a settings/info … siderail … edit tags there, along with much more metadata"*). The cog on an app card or row opens a `Rail` on the right (no scrim) holding the name (editable, through `verbs.rename`), the tags as chips (`tags`, `onTags(tags)`), a details list (`details` `[{ label, value }]`) and the verbs as buttons: Download, Duplicate, Delete (confirms). `AppItemMenuProvider` holds it beside the one menu; right-click keeps the menu. `toCard` may return `tags`, `details`, `onTags`; none reach the card's text.

- **The S sheet opens expanded** (user 2026-10-23: *"you should see the shortcuts expanded, not choose navigate or help, so expand all should be collapse all, with expanded the default"*). `CommandOverlay mode="shortcuts"` opens every section; the footer reads Collapse all and folds them in one press. Until now only the page's own sections opened.
- **The file rail is the settings drawer** (studio-hub review 2, § 2.1, user: *"why is there border on the siderail? … rethink this entire siderail based on settings rail"*). The cog on an `app` card or row opens `SettingsPanel variant="rail" title="File"` (380, the scrim, no edge, the header row with its ×) over `SettingsSections divided` (Name (an `Input` through `verbs.rename`), Tags (chips with ×, the add-a-tag `Input`, through `onTags`), Details (one row per `{ label, value }`)) with download, duplicate and delete as icon buttons in a `SettingsFooter` foot; Delete confirms. It was a bare `Rail` with no scrim (hence the border) and its own labels and buttons. `AppItemMenuProvider` moves to `organisms/` (a molecule never imports an organism); the export name is unchanged.
- **`NavRail sections="enter"` recurses** (studio-hub review 2, § 4.1, user: *"labs had it correct yesterday size and text, just didnt have the enter exit collapse expand correct"*). `entered` is a path stack: inside an entered level a row with `sub` whose rows carry `sub` enters (chevron-right, Back climbs one level, the mark still goes home); a row whose rows carry none folds in place as the L2 rows (RailTwoLevelSections, untouched). It entered one level only, so a second level drew as L2.
- **A `LabeledControl inline` label never wraps** (studio-hub review 2, § 6.2, *"setting page is using helper for sentences that line break, that is illegal"*): the label span is `whitespace-nowrap truncate`, so a long label ends in an ellipsis. Every `SettingsRow` label inherits it: the helper law (01-foundations/03-typography.md:29) by construction.
- **The phone bar wears the rail's row** (studio-hub review 2, § 7.1). `TabsRow look="stacked" placement="phone"` labels are `kol-helper-12 uppercase`, oq-64 at rest and oq-96 on the route, with the 20px glyph: `RAIL_ROW` in `hooks/railRow.js`, the one constant `NavRail` reads too, so neither retypes it. An inline stacked row is unchanged.
- **No `kol-helper-*` on a sentence** (studio-hub review 2, § 7.5: the new `validate:helper-text` gate). `CurveEditor`'s fork note and `MediaLibrary`'s empty line wear `kol-mono-*`.

## 0.295.1: 2026-10-23

- The `app` card's no-preview placeholder inks its icon `text-oq-24`, not `text-fg-24`: icons take the opaque ladder (`validate:icon-ink`).

## 0.295.0: 2026-10-23

- **A file's date and size never break inside a value** (AppCardDateSizeWrap, kol-mirror, kol-fxr). On the `file` and `app` card and row, `date` and `size` are `whitespace-nowrap`, and their group wraps: when the pair does not fit beside the plate, the size drops to the next line whole. At ~170px columns `2026-10-23` and `1.7 KB` read whole: they had broken as `2026-10-` / `23` and `1.7` / `KB`.

## 0.294.0: 2026-10-23

- **The `app` card's download no longer opens the card** (AppCardDownloadClickBubbles, kol-monitor). The cover's download control stops its click, as the plate's controls do; a card that opens on click (monitor's Home → the rack) stays put. The row has no download control.

## 0.293.0: 2026-10-23

- **A clickable `app` card or row takes no hover fill** (AppCardNoHoverFill, kol-fxr). Its default `secondary` tone had brought the tone's hover step; `app` now keeps `file`'s ruling, no background change on hover, cursor pointer stays. The rest ground is unchanged; consumers pass nothing.

## 0.292.0: 2026-10-23

- **The `app` card and row draw `meta`** (AppCardMeta, kol-monitor). A line under the title: a module's `6HP 3U: Control`, a patch's `12 modules, 9 connections`, in `kol-mono-12 text-meta`, truncated; `date`, `size` stay on the line below. Without `meta` the card is unchanged. `file` is untouched.

## 0.291.0: 2026-10-23

- **`variant="app"` on `ContentCard` and `ContentRow`** (CatalogAppVariant, kol-fxr). kol-fxr's approved saved-file card as a variant: the `file` card and row with the parts slotted from raw writes, `verbs` (`{ rename?, duplicate?, remove? }`), `download`, `menuItems`. Download on the cover, a cog over a trash stacked in the plate, Rename, Duplicate, Delete on the cog and on right-click; Rename prompts, Delete confirms (`useModal`). A verb not passed is not drawn. `date` takes ms (→ ISO day), `size` bytes (→ `formatSize`), `media` a src (none → the image placeholder); `tone` defaults `secondary`. `file` is untouched.
- **New: `AppItemMenuProvider`**: the one menu a page's `app` items open. kol-shell's `CatalogPage` mounts it; without one an `app` card draws download and trash only.

## 0.290.0: 2026-10-22

- **A long title truncates left of the actions** (FileCardTitleClearsActions, kol-fxr). `ContentCard`'s plate measures its absolute actions and reserves their width (+ one pad) on the text side, so the title's ellipsis ends before the cog instead of under it. `ContentRow`'s text section takes `min-w-0`, so its title shrinks beside the actions column instead of pushing it. Showcase: a long-title file card, and the row's `long title` state.

## 0.289.0: 2026-10-22

- **New: `MediaGalleryModes`** (kol-branding). One media set the viewer switches between carousel (`GalleryCarousel`), grid, waterfall (`MediaTileGallery`) on a `SegmentedToggle`; any item opens the one `MediaViewer`, paged across the set. `modes`, `mode` / `defaultMode` / `onModeChange`, `cols`, `title`.
- **`MediaTileGallery layout="waterfall"`**: CSS columns, each item at its own aspect, no crop; `cols` from sm up, two below. **`onOpen`** on it and on `GalleryCarousel`: a host that owns the viewer takes the click and the gallery draws none of its own.
- **New: `TextFold`** (kol-branding). Long text clamps to `lines` (2, 3, 4, 6) below md with a More / Less ghost Button, shown only when the text is cut; md and up reads whole. `moreLabel`, `lessLabel` as authored.
- **`ColorRamp` at phone width** (ColorRampNarrowCaptions, kol-branding). Below sm a long ramp wraps to five a row, and captions truncate inside their column: a 10-step ramp at 390 no longer scrolls the page sideways.

## 0.288.0: 2026-10-22

- **Menu rows sit at 8px side padding** (MenuRowSidePadding, kol-fxr). `MenuDropdownItem` rows at `sm`, `md`, `lg` were `px-3` (12); now `px-2`: every `MenuItem` dropdown and `ContextMenu`.
- **`ContentCard` and `ContentRow` take `tone`** (ContentCardRowTone, kol-fxr). The rest ground and its hover step come from one `kol-tone-*` bundle, so they move together; `bg` still wins the rest fill. Unset → the variant's own ground. Showcase: two toned file cards, and the row's `tone` state.

## 0.287.0: 2026-10-22

- **The file row is the file card, sideways.** `ContentRow variant="file"` is a contained tile: the card's fg-02 ground, rounded and clipped, a 72 thumb flush at the row's full height (no radius of its own), and one padded text section (12) holding the copy and the actions. The actions column spans the section's height; title on the top pad, date, size on the bottom one. Was a bare ruled line with a 48 thumb and a divider.
- **The file card has no hover fill.** `HOVER.file` was oq-04.

## 0.286.0: 2026-10-22

- **The file card's title is heading-05 (20px)**, the row's: was heading-04 (24px).

## 0.285.0: 2026-10-22

- **`SectionText` carries the header levels** (user: *"rename PageHeader to something that describes section text elements and ship together"*). `level` page, app, section, content fills the role defaults; explicit props still win. `media` renders above the eyebrow with a level. `SECTION_TEXT_LEVELS` exported.
- **New level `content`** (DevSectionHeader, kol-fxr): a section of a page's content, `kol-eyebrow`, h3 heading-04, body-01 fg-64 at 64ch, 16px to its body.
- **Deprecated: `PageHeader`, `PAGE_HEADER_ROLES`** → `SectionText level`, `SECTION_TEXT_LEVELS`. Same props, same render; on the retirement ledger.
- **A float opened inside a float stacks above it.** `PopoverPanel` sets `--kol-float-depth` for its children, so a Dropdown inside a popover panel no longer opens under it (needs kol-theme ≥0.180.0; older themes render as before).

## 0.284.0: 2026-10-22

- **A catalog card with no cover keeps its text at the foot.** `ContentCard` `variant="catalog"` with `media={false}` dropped the media box and the plate rose to the top of an empty A4 frame; the plate now sits on the frame's bottom edge. Other variants unchanged.

## 0.283.0: 2026-10-22

- **One nav rail: `NavRail` lives here** (the one nav rail, user ruling). Moved from kol-shell with `Logomark` and `RailSlotProvider` / `useRailSlot`; kol-shell re-exports all three. `variant` app (default, the flat 48px rail), site (the grouped site sidebar that was kol-framework's `SideNav`, carried class-for-class, router-free: `currentPath` + `onNavigate(event, to)`, `hrefFor`, `themeToggle` as a render function).
- **Folder notes.** A section item with `to` opens that page from its icon and label; the chevron alone folds or enters. Without `to`, unchanged.
- **Label-only sub rows align** with their section's label instead of sitting under the icon column.
- **The rail's open width** reads `--kol-shell-rail-open` (kol-theme ≥0.179.0), not kol-framework's `--kol-sidenav-w`.
- **The media picker has no X and no border** (2026-10-21): Escape, the backdrop and Cancel close it; `pt-5`.

## 0.282.0: 2026-10-20

- **An expanding `SearchInput` keeps its query when you click away** (the icon catalog lost its filter on every tile click, user: "does not select it, but clears it from selection which is so annoying"). A click outside closes the field only while it is empty; with a query in it the results below are what you are clicking. Escape and the clear still close it.

## 0.281.0: 2026-10-19

- **`prompt` masks a password** (ModalPromptPassword, kol-atlas). `prompt(title, '', { type: 'password' })` renders the field `type="password"` with `autoComplete="current-password"`; `placeholder` rides in the same options. The native no-provider fallback cannot mask.
- **OK is the bright button.** `tone="inverted"`, since tone-is-the-ground-axis `primary` is the dark ground, so OK drew like Cancel and nothing showed what Enter does. Prompt, confirm and alert.
- **The dialog owns the keyboard.** Opens focused (prompt → field, confirm/alert → OK), Tab and Shift+Tab cycle inside it, Enter on a focused button presses that button. `role="dialog"` / `"alertdialog"`, `aria-modal`, labelled by its title.

## 0.280.0: 2026-10-19

- **`ActionButton`'s tooltip anchors to the control** (ActionButtonTooltipAnchor, kol-atlas). `Tooltip asChild`, so a positioned control, CodeBlock's copy button (`kol-frame-control`), no longer shows its tip at the empty wrapper span ~950px away.
- **Quick Look fits SVGs to the window, and a click fills the width** (QuickLookFit, kol-atlas). `MediaInspector`'s image body keeps the 640 box only for an SVG under 640 wide (or with no size); a larger one fits like a raster. Clicking the image toggles fit ↔ fill width (the body scrolls); paging opens the next file in fit. Needs kol-theme ≥0.178.0.

## 0.279.0: 2026-10-18

- **`PageHeader level="app"` is page's display at 46 / 60** (PageHeaderAppLevelDisplay, final: the user's numbers). Title `kol-sans-display-01 text-[46px] md:text-[60px]` instead of 0.278.0's display-02, no new style; lede `.kol-header-lede-app` unchanged. `PAGE_HEADER_ROLES.app` follows. Needs kol-theme ≥0.177.0 and the consumer's `@source` on kol-component.

## 0.278.0: 2026-10-18

- **`PageHeader level="app"` is display, between page and section** (PageHeaderAppLevelDisplay, kol-monitor, user: *"did I ask for mono?!?! OR DID I SAY MAKE THE TEXT SMALLER AS IN THE HEIGHT, SO THAT IT IS BETWEEN SECTION AND PAGE"*). 0.277.0 made it mono; now `kol-sans-display-02` over `.kol-header-lede-app` (19/26 Light), `PAGE_HEADER_ROLES.app` to match. Needs kol-theme ≥0.177.0.

## 0.277.0: 2026-10-18

- **`PageHeader level="app"`** (PageHeaderAppLevel, kol-monitor, user: *"that display is fine for Section Hero like in brand but not for EVERYTHING ELSE that uses the mono"*). A third level: the retired mono masthead as a level, h1 `kol-mono-heading-03` over a `kol-mono-14` lede at oq-64. `page` (display-01) stays the hero; kol-shell 0.72.0's app pages default to `app`. **New export `PAGE_HEADER_ROLES`**: `{ page | app | section: { title, lede } }`, for a page that draws its own title (monitor's Create inputs).

## 0.276.0: 2026-10-18

- **`PageHeader` is the one header** (Round 11 made the default, user: *"did we not update any of the apps that use it?"*). 0.267.0 shipped the approved look behind `register="site"` + `size="xl"` and kept the old defaults, so no app moved. Now `level` page | section is the only choice: page = h1 display-01 over `.kol-header-lede`, section = h2 display-03 over `.kol-header-lede-section`. `size`, `voice`, `register`, `masthead` (and an `AppShell masthead`) are accepted and ignored, so every caller (CatalogPage, the Hub's Home and Settings, AppStudio, monitor's own pages) renders it on the bump with no edit. `titleClass` stays the seam. Needs kol-theme ≥0.175.0.
- **`Divider variant="vertical" height="fill"`** (DividerHeightFill, kol-monitor). The rule stretches to the row (`self-stretch`, no fixed height): eurorack panels' full-height group rules; `className` padding insets it. Numeric `height` (default 16, centred) unchanged.

## 0.267.0: 2026-10-18

- **One header, two levels** (Round 11, approved 2026-10-18). `PageHeader` takes `level="page" | "section"` (a section header is an h2 one step down), `media` (a logo above the eyebrow, only when passed), `description` (the subtitle's other name) and `size="xl"` (display-01). In `register="site"` the description is `.kol-header-lede` (page) or `.kol-header-lede-section`: Light, opened tracking, 72% ink; it was body-01 Regular at 64%, which read heavy, small and tight. The app register is unchanged. Needs kol-theme ≥0.175.0.

## 0.266.0: 2026-10-17

- **New: `CommandOverlay`** (CommandOverlayModes, kol-monitor). The ⌘K overlay with `mode`: `search` (default), `go`, `add`, `shortcuts`. In `shortcuts` it draws the keymap: every section at once, this page's first, the rest muted under Elsewhere; typing filters, Enter runs. **Arrows:** ↑↓ rows, → or Enter opens a category, ← goes back: ← / → only while the field is empty. `ShellSearchOverlay` is now its alias (ledger).
- **New: `Rail`** (RailOverlay, kol-monitor, user ruling: *"rail and overlay"*). A surface docked to any edge: left, right, **top**, bottom; `mode="over"` (scrim, focus trap, Escape, as before) or **`mode="push"`** (in the layout, collapses to nothing); **`resizable`** from the edge facing the page (`minSize`, `maxSize`, `onResize`). `ShellDrawer` is its alias (ledger). SettingsPanel and RecordManager ride it.
- **`useDragResize` on any edge**: `side` `top`, `bottom` resize on Y into `--<token>-h`.
- **`TabsRow look`** (TabsStackedLayout, kol-monitor, user: *"wouldnt it just be mobile variant? it seems like a normal tab system"*). One tab component: `underline` (default), `chip`, `text`, `stacked` (icon over label, usable inline anywhere), and `placement="phone"` for the bottom bar below md. `TabChips` and `MobileTabBar` are aliases (ledger); their DOM is unchanged. `TABBAR_H` now exports from TabsRow too.

## 0.265.0: 2026-10-17

- **New: `IconPlate` + `KeylineGuide`** (CompareGridDevTab, kol-monitor). A glyph's specimen plate where the box IS the size: ground (light / dark, a specimen ground the theme never touches), the 24-unit keyline guide and the glyph in one square, so a 20 plate is 20px and the guide is the glyph's own grid. `size="fill"` takes the parent's width. The icon gallery, the open-questions rounds and `CompareGrid` all draw on it.
- **New: `CompareGrid`** (CompareGridDevTab, kol-monitor, user: *"why are we inventing the wheel for this every time … the way you diff local vs DS is very confusing, its ill labeled, hard to read"*). Two versions of many things side by side: A beside B on `IconPlate`s, each side named by the consumer, the 16px real size beside each name, the item's name and a state chip under the pair. The toolbar is controls: size 24, 48, 96, 128, ground, guide, a filter by the consumer's own states with counts. A missing side is an empty plate carrying its `candidate`. A side is a node or `({ size, ground, guide }) => node`.
- **New: `ShellSearchOverlay onBack` / `backLabel`** (CommandOverlayModes, kol-monitor). A drill-in's way back: the field row leads with a back arrow (the DS tooltip names where it goes), and Backspace on an empty field calls it, instead of an "← All" row that scrolls away. Focus stays in the field.
- **New: page-aware shortcuts** (CommandOverlayModes, user: *"im in dev, how can I cable lock here?"*). A shortcut section takes `routes: ['/rack']`; `ShortcutsOverlay currentPath` shows the sections that work here first and the rest muted under ELSEWHERE. `shortcutInScope(section, path)` is the same test for binding the keys, so the sheet and the bindings come from one source.

## 0.264.0: 2026-10-17

- **New: `ColorPickerPopover`** (ColorPickerPopover, kol-monitor, the estate's only click-a-colour-in picker was monitor's local react-colorful atom). A swatch (`size` xs 16, sm 24) that opens a popover: saturation square, hue strip, opacity strip, hex. Every drag emits uppercase hex, 8 digits only under 100% opacity; the hex field emits at 6 or 8 digits. Right-aligned under the swatch via `usePopover`, flips up near the bottom; Esc and an outside press close it, Enter opens it from the keyboard; ⌥-click resets to `defaultValue`. None (`transparent` / empty) is the slashed swatch in `--ui-error`. A token or `currentColor` paints live and is resolved once on open, no theme observer. Built on `SpectrumControls`, no new dependency. An organism: it composes one.
- **New: `AlphaStrip`** in the `SpectrumControls` family, HueStrip's twin for opacity, the colour ramped over a checker.
- **New: `hexToHsva`, `hsvaToHex`** in the colour math, the picker's model; round-trips 6- and 8-digit hex.

## 0.263.0: 2026-10-16

- **Fixed: the media library header row centres on the wordmark** (MediaPickerHeaderCentred, kol-monitor, supersedes 0.262.0's × fix). `LibraryHeader` was `items-baseline`, which set the controls' 12px text on the display title's baseline, so the whole control row (bucket dropdown, lock, trash, gear, ×) hung below the wordmark. Now `items-center`, and the × drops its `self-end`. Measured at 1440 in the picker: wordmark cap middle 139.1, gear and × 140.5, dropdown 141. The full-page library header moves the same way.

## 0.262.0: 2026-10-16

- **New: `ShellSearchOverlay` rows take `disabled`** (ShellSearchDisabledRow, kol-monitor, ⌘K Add module on a full rack). A disabled row is drawn at the disabled opacity with a not-allowed cursor, ↑↓ step over it, hover does not activate it, and click or Enter never reach `onSelect`. The top-row highlight starts on the first enabled row. `disabledHint` replaces the row's `hint` with the reason. Rows without it are unchanged.
- **New: `OptionRow disabled`**: the row state the overlay uses: disabled opacity, no hover fill, not-allowed. The caller keeps it out of its keyboard order.
- **Fixed: `MenuItem size="xs"` trigger wears the rung's type** (MenuItemXsTriggerType, kol-monitor). The trigger took its height from `size` but hardcoded `kol-helper-12 px-3`, so xs set 12px tracked type in a 22px box. `TRIGGER_BY_SIZE`: xs → `kol-mono-8 px-2`, the face its rows and `Button size="xs"` already wear; sm, md, lg unchanged.
- **New: `Tooltip disabled`** (HardwareNativeTitle, kol-monitor): stays mounted, never opens. For a trigger whose tooltip must go quiet without its element remounting under the pointer (a patch jack mid-drag).
- **Fixed: the media picker's × sits on the control row** (MediaPickerCloseOnControlRow, kol-monitor, user: *"CLOSE X BUTTON IS IN THE WRONG PLACE"*). `LibraryHeader`'s row is baseline-aligned, so `self-center` centred the × on the display wordmark, 10px above the gear. `self-end`: centre 151.5 against the gear's 151 at 1440. The `modal` variant's × is the overlay's and did not move.

## 0.261.0: 2026-10-15

- **Fixed: the media picker's × is the card's, and its title has ink** (media-picker-close-and-title, kol-mirror, user: *"you ever seen a close out button before??"*). The × left the control cluster: it sits alone at the far end of the title's row, the Display Settings drawer's shape (`MediaLibraryBrowse onHeaderClose`). The header title takes `text-fg-96`: portalled into a body with no colour it inherited black on the dark card.
- **New: `IconToggle`** (IconToggle, kol-mirror, user: *"why is everything in brackets icon AND TEXT? … we want to minimise noise"*). An icon-only toggle: the icon is the control, the state is its ink (`oq-32` off, `oq-64` off-hover, `oq-96` on, `oq-12` disabled), the name is the DS tooltip. `tone="danger"` puts the on ink on `--ui-error`; `iconOn` swaps the glyph with the state; `label` is required. Square on the size ladder, xs 22, sm 26, md 32 (the ticket's 24 is not a rung). The interactive twin of `IconFrame`, on its own `.kol-icon-toggle` classes. Needs kol-theme ≥0.174.0.
- **Fixed: `MediaLibrary variant="modal"` grid tiles are `picker`'s** (MediaLibraryModalTilesBroken, kol-mirror). The grid wore `ContentCard` default: a heading-04 filename and an actions column on top of the size. It now renders `MediaTile`, preview over name, as `picker`'s grid does: click opens the lightbox (Use, Copy URL), double-click or Enter uses the file. List view unchanged.

## 0.260.0: 2026-10-14

- **Fixed: the `structure/diagram-*` clearspace graphics are Kolkrabbi's** (ClearspaceGraphicsAreAnotherCreations, kol-website, user: "Logomark, wordmark and both lockups render Another Creation"). The twelve `diagram-{grid,x,logo}-{logomark,wordmark,lockup-hori,lockup-vert}` layers carried a client's marks and its signature glyph. Now: `logo` is the mark from `@kolkrabbi/kol-brand`, verbatim; `x` is the clearspace unit (the logomark, ghosted, filling each corner square) per kol-brand's rule that clearspace equals the logomark height on all sides; `grid` is the frame, the margin lines and the four unit squares. All three layers of a variant share one viewBox, and the grid strokes are `currentColor`, not white. Names unchanged.

## 0.259.0: 2026-10-14

- **New: `PanZoomViewport` touch** (ViewportTouchGestures, kol-fxr, user: "in mobile I still cant pinch zoom move with 2 fingers. and I think one tap should start stop transport play/pause"). Two fingers pinch-zoom at their midpoint and the midpoint's travel pans, in one gesture, inside the real clamps; while they are down the transform layer takes no pointer events, as with Space held. One finger stays the consumer's, except a tap (up within 350 ms and 12 px, no second finger) fires `onSpaceTap`. The container carries `touch-action: none`. Mouse, trackpad and keys are unchanged.

## 0.258.0: 2026-10-13

- **New: `PanZoomViewport` view commands** (CanvasViewCommands, kol-fxr, user: "wait command 1 2 3 4 are not bound?"). Two window events beside `kol:zoom-at`: **`kol:zoom-fit`** `{ to }` (`'frame'` (default) is ⌘0's opening view, `'width'` fills the viewport with the frame's width centred vertically, `{ x, y, w, h }` in frame px fills it with that rect, 24px around it, centred; **`kol:zoom-to`** `{ scale }`) a real scale (1 = 100%) about the viewport centre.
- **Changed: zoom clamps are in real terms**: 2%–3200% of one screen px per frame px, was 0.1–8× of the fitted frame (a 1080 frame fitted at ~0.58 capped at ~464% real, so 800% was out of reach). ⌘0 / ⌘= / ⌘- and the wheel are otherwise unchanged.

## 0.257.0: 2026-10-13

- **Fixed: `MediaLibrary` and the media pages build URLs on `storageKey`** (MediaLibraryUrlOnStorageKey, kol-website). The API lists `key` (the path) and `storageKey` (where the bytes live), and a rename or move changes only the path, so `mediaUrl(path)` 404'd for a renamed file or a new upload (`f/<id>.<ext>`). Both `mediaUrl` wrappers (the provider's and the pages') now resolve a path to its row's `storageKey`, which covers every site: thumbs, previews, posters, Copy URL, picks. The picker's Use builds on the row. `downloadUrl` stays on the path. Without `storageKey` nothing changes.

## 0.256.0: 2026-10-13

Three asks from kol-fxr's editor head, walked against Affinity: all additive; every default renders as before except the ruler.

- **New: `MenuItem offset`** (MenuItemOffset): the panel's gap under the trigger, default 4. Negative values overlap, so a trigger inside a taller bar can land the panel's top border on the bar's line.
- **New: `ToolPalette orientation="vertical"`** (ToolPaletteVertical): a one-button-wide strip: `flex-col`, scrolls on y, hairline dividers across the strip, and every fold opens `right-start`. **New `SplitToolButton placement`** (default `bottom-start`) carries it.
- **Changed: `CanvasRuler` is graduated** (CanvasRulerGraduated): no band: the bar is transparent with its inner-edge hairline, three tick ranks (major at `niceStep`, medium at half, minor at a tenth; 18, 9, 4px, `fg-48` / `fg-24`), sans 10 labels beside the major tick, `px` in the corner square, and a 1px `fg-64` line on each ruler that follows the container's pointer. Guides still drag off both rulers; `niceStep` / `ticksFor` keep their exports.

## 0.255.0: 2026-10-13

- **Fixed: `SelectionOverlay`'s size label clears the rotate handle** (SelectionOverlayLabelClearsRotateHandle, kol-fxr). 0.253.0 hung the upright label under the rotated bounds, which is where the rotate handle lands when the box points down: at 180° the handle sat on the label's `×`. When the handle's centre falls in the label's column below the box, the label hangs 6px under the handle instead. Other angles are unchanged.

## 0.254.0: 2026-10-13

- **Fixed: `BackgroundVideo` starts HLS at the rendition the player can show** (BackgroundVideoStartsAtLowestRendition, kol-website, user: "why is this video so low res? … its super long lag till you get good res?"). A bare `new Hls()` started at the manifest's first rendition (360p on every bucket master). The new exported `HLS_DEFAULTS` are `startLevel: -1`, `testBandwidth: false`, `abrEwmaDefaultEstimate: 8_000_000` and `capLevelToPlayerSize: true`. Measured on the B2 hero master: a 1280×720 element now plays 720p from the first fragment (it was 360p first), and a 446×250 tile stays at 360p. **New `hlsConfig`** is spread over the defaults; it is read when `src` attaches. `SectionHero`'s media carousel and `TiltBento` get the fix through `BackgroundVideo`.

## 0.253.0: 2026-10-13

Two asks from kol-fxr's editor toolbar and canvas.

- **Changed: `SplitToolButton disabled` disarms the action, not the fold** (SplitToolButtonFoldAlwaysOpens, user: "even if nothing is applicable shouldn't it still show what's available"). The trigger is dimmed and its click arms nothing, but the fold still opens. New `variants[].disabled` greys a row (never hidden); its click does nothing and the fold stays open. Rows are `flex`, so the panel hugs its longest row instead of spanning the canvas (the 0.252.0 menu-row fix, applied here). ⚠️ A disabled trigger is no longer a `disabled` button: it takes focus and opens.
- **Changed: `SelectionOverlay`'s `W × H` label stays upright** (SelectionOverlayLabelUpright, user: "the size here glued to the side is so small it can't be read"). It sits outside the rotated chrome, centred 6px under the rotated box's bounds at any angle, at 12px (was 10). `showLabel`, `labelFormatter` and `accentColor` are unchanged.

## 0.252.0: 2026-10-13

Four asks from kol-fxr's editor menu bar and Morph step picker: all additive; every default renders as before.

- **New: `MenuDropdownNest flyout`** (MenuDropdownNestFlyout): the submenu opens beside its row, the way a desktop menu bar does: hover opens, leaving closes, a click toggles (touch), → / ← from the keyboard. The panel is a DOM child of the row, so a leaf click still closes the whole menu and an outside press still dismisses it. One measure on open keeps it on screen (lifted above the window's foot, flipped left at the right edge). Flyouts nest to any depth; `scroll` caps a leaf list at 60vh. `disabled` on both modes. The accordion stays the default.
- **Fixed: `MenuDropdownItem` and the nest row are `flex`, not `inline-flex`** (MenuDropdownItemBlockRow): as bare children of a content-sized (`w-max`) panel, five rows measured as one line (≈795px). The panel now hugs its longest label; `w-full` still fills a fixed one.
- **New: `Dropdown ariaLabel`** (DropdownAriaLabel): names what the dropdown chooses. The trigger reads "label, value" ("Color view, Hue"), so the value is still announced. Same name as `SegmentedToggle`'s.
- **Changed: `ShellSearchOverlay` keeps open for `action` and `keepOpen` rows** (ShellSearchOverlayActionKeepsOpen): the row contract always said an `action` row keeps the modal open; `select()` closed after every pick. Such a row now reaches `onSelect` and `onClose` is not called; the overlay never runs the closure itself, so a shell that already runs it in `onSelect` (workshop's tag rows) does not run it twice. New `keepOpen` row flag for a drill-in. The highlight returns to the top row when the rows change, keyed on row ids, not array identity. ⚠️ A consumer whose `action` rows relied on the close now stays open: call `onClose` from `onSelect` to keep the old behaviour.

## 0.251.0: 2026-10-10

- **Fixed: `MediaLibrary variant="picker"`'s close sits on the header row** (kol-fxr, MediaPickerCloseOnTheHeaderRow, user: "x close is in a weird place"). The overlay's corner X floated ~100px above the header; it now rides `headerTrailing` after the gear, its right edge on the footer's. A consumer's own `headerTrailing` still renders, before it.

## 0.250.0: 2026-10-09

- **Fixed:** `MediaLibrary`'s title root drew the row-size slider on a phone, where `rowSize` reaches nothing (the phone browser is the stack). It is desk-only now; the grid's tile slider stays. kol-website, from the user's iPhone.

## 0.249.0: 2026-10-09

- **New: `MediaLibrary variant="picker"`**: the browse surface (columns, rows, grid, bucket dropdown, search) inside the modal card, read-only, with a Use footer for the selected file. Same props as `modal` (`open`, `client`, `accept`, `onClose`, `onSelect`); its settings are held, never saved. `modal` keeps its own grid | list listing. It was apps/media's picker A, user: "why is this even a choice? it should be a variant option".

## 0.248.0: 2026-10-09

- **New: `useModal().confirm(title, { options })`**: `options: [{ id, label, hint?, defaultValue? }]` draws `ToggleCheckbox` rows between the title and the buttons and resolves `{ ok, values }` (on cancel too, so a consumer can remember the toggles). Without `options`, confirm still resolves a boolean. The native fallback returns the defaults.

## 0.247.0: 2026-10-09

- **Changed: `ContentRow variant="catalog"` carries a thumb**: the full 36 rung, square, when it is given `media`. A catalog row without `media` still has none (no MISSING plate). User: "catalog should change its default".

## 0.241.0: 2026-10-08

- **New: the modal library switches buckets** (`MediaLibrary variant="modal"`, 2026-10-07). A client with `buckets()` gets a Store dropdown in the modal's header, as the browse page has; switching lists that bucket from its root. It listed the client's default bucket only, which is why design-editor kept a 301-line picker of its own with a Store dropdown: that picker is retired and the editor's three library doors (the footer, the layer inspector, labs' source card) open this modal.
- **Fixed: `MediaLibrary variant="modal"` (and `library`) threw on open**: `q is not defined` in `MediaLibraryProvider`: the kol-search swap (0.23x, 2026-09-29) removed the search string's local and left the paging key and the stats reading it. Nothing opened this variant between then and now.
- **Fixed: the modal library is an overlay, not a surface**: it painted `FullscreenOverlay`'s opaque surface over the page it was opened from (user, 2026-10-07, on labs: "its not overlay, its complete full screen"); it passes `scrim` now, the 48 % tint.
- **New: the modal library has a phone layout.** At 390 it kept its 64rem ask and ran off the right edge. Under 768 it is a full-height sheet: no overlay lane, no border, tiles two across, and the store and sort controls sit in a row above the list instead of the header, which cannot hold them beside the title, the search and GRID, LIST. The theme's `kol-components-organisms.css` carries the cut.
- **Fixed: the file context menu mounts on a read-only bucket** (`MediaLibraryBrowse`, `MediaLibraryExplorer`; kol-website's media on B2, 2026-10-08: "I cant right click to get context modal … cant download assets"). It mounted only when the bucket was writable, and Copy URL and Download sat inside it, so a read-only bucket lost two read verbs with the write verbs. Every bucket gets the menu now; the write verbs fold away when `fileActions` is absent.
- **Changed: `MediaTileGallery` collapses to two across below `sm`**: `cols` was an inline `gridTemplateColumns` at every width (four 75px tiles at 390). The count is `--kol-media-tiles-cols` on `.kol-media-tiles` now, and kol-theme's one phone rule overrides it. Decided on the recommendation, for review.
- **Fixed: `MediaViewer` showed a blank stage.** Its root was `w-full` inside FullscreenOverlay's content-hugging sheet, in an overlay grid whose track is sized by its content: nothing bounded it, embla laid every slide side by side (3888px at 1440) and the first image sat 1.6k off the left edge. The stage is the viewport minus the overlay's lane now. Found opening `apps/media/viewer`, the first route to open the viewer under a gate.
- **Fixed: `MediaViewer` reads as "an image and nothing else"**: it painted FullscreenOverlay's opaque light surface, so its inverse ink (the caption, the paging chips at md+) drew light on light. It passes `scrim` now, like the modal. On a phone, where the chips are off and a swipe pages, a `3 / 6` under the image says there is more (decided on the recommendation, for review).
- **Changed: the files wall folds its views and sort into one `···` below `md`** (`MediaLibraryLibrary`; apps/media/library at 390 stacked the FILES row, the three view icons and NAME, DATE, SIZE, KIND over the list). The browse page's fold, item 15: the two pages fold the same way. Decided on the recommendation, for review.
- **Changed: the modal library wears the wall's row**: the view pair as icons on the row's trailing slot, the sort as the row below at `md+`, one `···` below `md`. It wore GRID, LIST as text and four sort cells in the header: one header for the family, page or modal. Decided on the recommendation, for review.
- **New: `accept` takes a function** `(object) => boolean` beside a kind or a list of kinds, a vector-only picker wants `.svg`, which is `image` by kind.

## 0.240.0: 2026-10-06

- **Fixed: `SectionSplit ratio="auto"` media is shown whole** (section-split-content-media-and-ruled-gutter, kol-website). From 901px the frame was the rung minus the padding with `overflow-hidden`, so a content card (kolkrabbi.io `/studio`'s ProfileCard, 621px) showed as a 104px strip at 1440. Auto media takes the column's width and its own height; a ratio keeps the bounded rule (5/4 on `height="80"` at 1600×950: 630×504, as before).
- **Changed: `SectionSplit` pads inside its cap with `--kol-pad-section-x`**: `.kol-page`'s measure, instead of `px-5/8/14` outside it, so its text starts where the bands around it do: 108 at 1920, 48 at 1440 and 1024, 20 at 390. `fill` unchanged.
- **Fixed: `ColumnBrowser autoFocus` does not scroll the page** (explorer-autofocus-scrolls-the-fixed-page, kol-website): `focus({ preventScroll: true })`. Inside `PageShell mode="fixed"` the focus scrolled the page 102px and the header opened off-screen.
- **Fixed: a tooltip does not open on a tap.** `Tooltip` opens on hover, and touch has no hover, a tap read as one that never ends, so the tooltip opened and stayed over the next control (found on labs' phone sheet, 2026-10-05: "Transport" over `Save to file`, a rail row's name hanging off the nav drawer). `usePopover`'s hover is mouse-only now; `Tooltip` is its one hover consumer. A keyboard still opens it through focus, a mouse as before. **On a touch screen a tooltip no longer shows at all**: say so if a page leaned on tap-to-read.

## 0.239.1: 2026-10-05

- **Fixed: `ContentFilters`, a chip that is not offered does not filter.** The active set outlives a change of `filterGroups`, so on a page whose views swap the groups (a Library of Variants, Effects, Expressions) a chip picked in one view kept filtering the next, where no item carries its key: an empty list under "(1) filter active" with no chip to untick. Only chips the current groups offer apply (plus `customFilterKeys`); the stored set is untouched, so the chip is still on when its view comes back. A page whose groups never change behaves as before.
- **Fixed: a catalog row is one line.** `ContentRow variant="catalog"` (and `print`) is a fixed 36px rung, but neither slot truncated: a long `detail` took its full width and the title wrapped under it, so one row stood two or three lines tall in a list of single-line rows. The title now keeps its width and the detail takes what is left and truncates (`ContentText`'s new `lead` line: a `between` the other way round). A row whose detail already fitted renders as it did.

## 0.239.0: 2026-10-02

- **Fixed: `SectionSplit`'s frame keeps its `ratio` beside the text** (section-split-frame-ratio-holds-at-desktop, kol-website). From 901px the frame carried the column's width AND the rung's height, so `aspect-ratio` had nothing to decide: a `5/4` frame rendered 2.22 at 1600 and cropped its image. The width is `auto` again there: the rung sets the height, the ratio the width, the column caps it (the 2026-08-27 rule on the prop). **Visible:** a bounded frame beside text can stand narrower than its column: take a taller rung for bigger media. Below 901px unchanged.
- **New: `Button variant="tab"`**: the tab chip as a Button state: quiet text at rest, a soft filled chip while `pressed`. Needs kol-theme ≥0.165.0.
- **Changed: `TabChips` is on the control size ramp.** Each chip is a `Button variant="tab"`; new `size` prop (default `sm`, 26px: it was a bare 24px button beside 26px controls). Needs kol-theme ≥0.165.0: on an older theme the chips paint as plain buttons.

## 0.238.0: 2026-10-02

- **Fixed: `Dropdown`, the open list takes the zoom of its trigger.** The list is portalled, so inside a zoomed surface (kol-monitor's rack at 80%) it kept its full-size type in a panel pinned to the trigger's shrunken width, and the names were cut off. It now measures the trigger's drawn-over-laid-out width and zooms the list to match.
- **`Dropdown`: the hairline under the trigger is drawn for every tone.** It was keyed on `variant="primary" | "grey"`, so a dropdown toned by `tone=` had none and an outline one lost its divider (the panel covers the trigger's bottom border). ⚠ visual: outline, ghost and `tone=`-only dropdowns gain the line when open.
- **`Dropdown`: the list is the trigger's, continued.** Rows wear the trigger's face at every size (they were `kol-helper-12` at sm, md, lg, wider than the trigger's, so the longest value was cut off in its own row) and sit on the trigger's text edge (they were 4px in at xs, sm, lg). `MenuDropdownItem` takes `rowClass` for it; a menu's rows are unchanged. ⚠ visual: dropdown rows at md and lg are larger type (14, 16).
- **`Dropdown`: a row is its trigger's height.** Rows were 32px at sm, md, lg and 20 at xs; they are on the control ramp now (22, 26, 32, 40, `--kol-ctl-*`). ⚠ visual: lists are tighter at sm, taller at lg, 2px a row taller at xs.
- **`Dropdown stayOpen`**: an outside click does not close the list (the trigger and Esc still do). `usePopover`'s `dismiss` takes floating-ui's options object for it.
- **`Dropdown` in a hardware panel**: a list portalled out of a `.kol-hw-panel` carries the marker, so it skips the touch rung its trigger skips (needs the kol-theme and kol-hardware of this release).
- **`Input` in a hardware panel**: the field keeps its desk height on touch (`pointer-coarse:not-[.kol-hw-panel_*]:h-[22px]`); the type still goes to 16px there, so iOS does not zoom.
- **`@kolkrabbi/kol-component/atoms/RotaryDial`** resolves again: the export map points the old subpath at `molecules/Knob.jsx` (the barrel aliased the name; a subpath has no alias unless the map carries one). Drops with the `RotaryDial` name.
- **`ShellSearchOverlay selectLabel`**: the footer's Enter line while a row is highlighted (default `Go to page`, unchanged). A search modal whose rows are not pages says what Enter does: the rack's module search passes `Add module`.

## 0.237.0: 2026-10-02

- **New:** `MediaPlayer` (molecule): `variant="video" | "audio"`, and `frame` to draw inside `QuickLookFrame`; absent, it plays inline. The media, `PlaybackBar` and `usePlayback` as one player.
- **Deprecated:** `VideoSheet`, `AudioSheet`, `AudioPreview`, `AudioPlayer` are aliases of `MediaPlayer` (ledger). `AudioPreview` and `AudioPlayer` now draw the `PlaybackBar` instead of their own transport and the browser's strip. `AudioTile`, `VideoTile`, `formatLength` are unchanged exports, from `PlayTile.jsx`.
- **New:** `Slider direction="vertical"` (the standard track, upright at `height`), `Slider variant="scrub"` (the media scrubber) and an `aria-label` pass-through. `PlaybackBar`'s scrubber and volume, the media pages' row-size and tile-size sliders and `QuadrantSync`'s fade take the Slider track.
- **Renamed:** `RotaryDial` is `Knob`: `variant="dial"` (default), `"panel"`. `RotaryDial` is the alias (ledger).
- **Fixed:** `Kbd`'s icon follows the cap: 10 in `sm`, 12 in `md`.

**The question round** (2026-10-01: the review's open calls, ruled and built). Needs kol-theme with `.bg-surface-sunken` only if you use that class.

- **New: `MultiSelect`**: several pick-one settings in one dropdown: closed it is the Dropdown's trigger reading every current value, open it is a popover with a column per setting (`groups [{ id, label, options }]`, `value { [id]: value }`, `onChange(id, value)`). First cut.
- **`Dropdown`**: an option `{ heading: 'Variant' }` draws a row that names the list; never a choice.
- **⚠ `Button` `variant`: six values deprecated**: `primary · secondary · outline · ghost · grey · control` are tones under a second name. Pass `tone` (`secondary` → `tone="inverted"`, `control` → `tone="ghost"`). They still render exactly as before and warn once in dev; `variant` keeps `accent · danger · nav`. On the retirement ledger (§ Props).
- **`Slider variant="panel"`**: the rack slider, kol-hardware's `Fader` merged in: a drawn 2px track, `direction="vertical"`, `height`, and `onHold` (a 500ms touch hold).
- **`RotaryDial variant="panel"`**: the rack knob, kol-hardware's `Knob` merged in: `size` `sm · md · lg · xl`, `labelPlacement`, `bipolar`, `labelMinWidth`, `onHold`.
- **`LabeledControl variant="panel"`**: the panel label, kol-hardware's `PanelLabel` merged in: `labelPosition` `top · bottom · left · right`, `labelClass`, `gap`.
- **`armLongPress`** exported: moved here from kol-hardware with the controls that arm it.
- **Renamed: `HlsVideo` → `BackgroundVideo`**, and it is a utility now, not an atom (it has no UI). `HlsVideo` is the alias.
- **Tier moves** (source folders only: imports from the package root are unchanged): `ActionButton`, `ColorSwatch`, `RotaryDial` atoms → molecules.

## 0.236.0: 2026-10-01

- **New: `TabChips`**: tabs as a row of chips: the active tab a filled chip, the rest quiet text (`tabs [{ id, label }]`, `value`, `onChange`, `ariaLabel`). The tab idiom for inside a toolbar, beside `TabsRow` (underline) and `SegmentedToggle` (joined). It was the showcase's local `DocTabs`, promoted as it was.

## 0.235.0: 2026-10-01

**Review round two** (plan-2026-10-01-showcase-review-round-2). Needs kol-theme ≥ 0.162.0 for the table and badge rules.

- **⚠ `ShellSearchOverlay`**: Enter opens the highlighted row from the first keystroke (it used to commit the query unless you had arrowed); ⌘/Ctrl+Enter still opens every hit, and the footer's results line is now a button that does the same. With no rows Enter commits as before.
- **`Table` `lastRule`**: `simple` only: the rule under the last row. **Off by default**, ⚠ visual: a simple table no longer draws a line under its last row.
- **`useDragResize` `variant: 'line'`**: the whole edge lights on hover and drag, a double-click toggles the rail and a click does nothing. `'pill'` (default) is unchanged.

## 0.234.0: 2026-10-01

- **Deprecated: `DropdownTagFilter`** → `SettingsMulti`, the many-of-N on the standard `Dropdown`. It drew its own pill with hardcoded radii (20/22/24) and one look; nothing renders it. On the retirement ledger.

- **`Tag color`**: a palette hue (blue, teal, green, yellow, red, orange, purple, what kol-markdown's `getTagColor` returns); sets `--kol-tag-hue` and `.kol-tag--hue`, keeping hover and active. Status stays `Badge`'s. Needs kol-theme ≥ 0.161.0.

## 0.233.0: 2026-09-30

**The browser's items read as one set** (needs kol-theme ≥ 0.160.0 for `.kol-item-name`).

- **One item type in every view**: `ColumnBrowser`'s rows, the media rows view and the grid's names all take `kol-item-name` (mono 12/16). The size slider scales the row and the glyph only. ⚠ Visual: the columns were mono-14 in 0.232.0.
- **Selected is the tone's pressed fill**: `OptionRow selected` and the media rows view paint `--kol-tone-pressed-bg/fg` (white in dark, the grid name's pair outside a tone); the glyph takes the row's ink. The folders on the way to the pick are the trail, oq-08. Hover still paints nothing in the browser (`OptionRow hover={false}`). ⚠ **Under evaluation**: the white row may become the grid's form (grey row, white pill on the name only).
- **`OptionRow`**: `hint` sits beside the label on its baseline, right-aligned (one line; the palette's paths); `type` overrides the ramp's type class; `hover`; `ROW_FILL` exported. `fill` is gone (0.232.0, one day old).
- `FieldRow`: the picked option is marked by its check only, as before 0.232.0.

## 0.232.0: 2026-09-30

**One row, on the control ramp.**

- **New `OptionRow` molecule**: the row you move through: `size` on the control ramp (xs, sm, md, lg → 22, 26, 32, 40; height, pad, type and glyph step together), `active` (tone fill, full ink), `selected` (oq-08), `trail` (oq-04), `muted`, slots `icon` / `leading` / `label` / `hint` / `trailing`, `as`. Hover takes the active fill; `fill={false}` leaves the fills to the caller. `ROW_HEIGHT` / `ROW_TYPE` exported for rows with their own anatomy. `ShellSearchOverlay`'s rows, `ColumnBrowser`'s desktop rows and `FieldRow`'s options now render it.
- **`ColumnBrowser` `rowSize`** (default `md`). ⚠ Visual: desktop rows were 42px of mono-12 on the Table's padding; they are 32px of mono-14 now, matching the search field. The phone's four-zone row is unchanged.
- **`MediaLibrary`: the tree views scale.** A row-size slider beside the count line steps the columns and the rows view along the ramp (`settings.rowSize`); the grid keeps its tile slider.
- **`MediaLibrary`: the filter bar filters the whole bucket.** Opened below the root it filtered only the current folder, so the columns lost every sibling path (`logos`, `original`, `projects` at `brand/og/`) with no filter set.
- **`MediaLibrary`: a typed query is a results list.** While the filter bar holds a query the columns and rows show every hit flat, each named by its path; clearing it brings the tree back.
- **`ShellSearchOverlay`: `onOpenResults` (⌘/Ctrl+Enter) and `resultsLabel`.** Enter keeps its meaning; ⌘Enter hands the query to the consumer's results surface, and the footer says so. Media wires it to the filter bar, and says "Go to file" for Enter.
- **`MediaLibrary`: `searchSuggestions`.** The palette opens on favourites, smart folders and the bucket's top-level folders; an array replaces them, a function receives them. A row with `run` calls it.
- **`ContentFilters`: controlled search** (`searchValue` / `onSearchChange`); absent, the text stays private as before.

## 0.231.0: 2026-09-30

**The search palette, aimed at shadcn's.**

- **`ShellSearchOverlay`**: an inset filled field on the md control's size, `kol-tone-grey` on the field and the list so the active row is the field's own grey, results under group headings, rows on the field's geometry, a fixed-height body, a footer that always says what Enter does. New `suggestions` prop: rows shown while the query is empty (Enter goes to the first). Rows take an optional `icon`.
- **New `Kbd` atom**: one key cap (`↵`, `⌘K`, `Esc`), sizes `sm` / `md`, an `icon` prop. Replaces the two hand-rolled `<kbd>` chips.
- **`SearchInput`**: `bare` now sits on the size ladder (`kol-control-{size}`) instead of a hand-set `px-4 py-3`; its glyph is `oq-48`; a leading `⌘` in `shortcutHint` draws the `command` glyph.

## 0.230.0: 2026-09-30

**The names audit** (plan-2026-09-29-phase-log-and-showcase-review: the names audit + W3–W6).

- **Placement**: `CloseButton` → `atoms/` (a Button wearing an IconFrame), `ContextMenu` → `molecules/`, `PathNodeOverlay`, `CropOverlay`, `SelectionOverlay`, `CurveOverlay` → `utilities/` (they paint only onto a target). The barrel is unchanged: every import keeps working.
- **⚠ Behaviour: a portalled panel hides when its trigger is out of view.** `usePopover` adds floating-ui's `hide` middleware (`referenceHidden`) and returns `floatingStyles` with `visibility: hidden` while the trigger is clipped: an open menu no longer paints over a sticky header or floats at the page's foot when its trigger scrolls away. Every Dropdown, MenuItem, ContextMenu and Tooltip takes it.
- Comments: one spelling, `color`.

## 0.229.0: 2026-09-29

- **Search is the KOL engine everywhere** (apps review). `MediaLibrary`'s four hand-rolled `.includes(q)` filters and `ContentFilters`' substring match now run on `@kolkrabbi/kol-search` (new dependency) through `utilities/mediaSearch.js` (`filterMedia`, `rankMedia`) and `utilities/searchItems.js` (`filterItems`): several words AND, `-word`, `"phrases"`, `tag:x` / `#x`, `kind:image`. A single word still finds everything the substring found.
- **One app, one masthead**: `utilities/masthead.js`: `MastheadContext`, `useMasthead`, `MASTHEADS`, `mastheadTitleClass`. Inside a Shell (`AppShell masthead`) `PageHeader` takes the app's voice over its own `voice` / `size`; `display` is the display voice, uppercase as a role, no subtitle. `PageHeader masthead` for a page with no Shell. Outside a Shell nothing changes. Media's own title reads it too.
- `Button`: an **unknown variant** stamps nothing (inherits the tone, else primary) and warns in dev; it rendered `kol-btn-secondary`, the inverted fill. `variant="secondary"` dropped at `Modal` (cancel), `ErrorBoundary`, `MediaLibrary` (Copy URL), `MediaLibraryPages` (Edit), `DocumentEditor` (Save).
- `SettingsMulti`: passes `variant` through like `SettingsChoice` (was hard-coded `primary`: the one lighter dropdown on a sunken settings page).
- `MenuItem`: `size` (xs, sm, md, lg → 22, 26, 32, 40); `md` is the old fixed `h-8`.
- `SearchInput`: the expanding square is on the ladder (`{ xs: 22, sm: 26, md: 32, lg: 40 }`, was `sm: 28 · lg: 36`).
- `ShortcutsOverlay`: capped to the window's width; `LabeledControl labelWidth="auto"` stacks below `sm` (label, then the value), a phone showed the sheet's middle third and labels as "C".
- `MediaLibrary` (explorer): `phoneTabs` off in the apps (kept, documented); `onKinds` puts **File formats** in the phone `···` menu; **Count line** display setting (`countLine`: auto, on, off, auto = off on a phone or touch device); `onOpenSettings` hands the gear to the host instead of opening the drawer; the phone `···` trigger is `sm`.
- `DocumentEditor`: `savedAt={null}` = never saved: the status says "Not saved yet", not "Saved"; a `Textarea` of `md` + `kol-mono-12` → `sm`.
- **The touch rung** (ruling D5, with kol-theme 0.156.0): `MenuItem`'s trigger and `SearchInput`'s square read `--kol-ctl-*`; `Input` and `SearchInput` pin their field `pointer-coarse:h-[22px]`, the Tailwind height out-ranked the theme's coarse rule, so a phone got 16px text in a 16px line in a 26px box.

## 0.228.0: 2026-09-28

- **`ShortcutsOverlay` lives here now** (moved from kol-shell, which re-exports it): the keymap
  sheet the workshop shell and every app open on `S`, one component instead of a second `?` sheet.
- **`ShellSearchOverlay`: `enterLabel`**: when set, the panel's last line says what Enter does
  (`↵ All results for “q”`), so Enter is never a surprise. Rows may carry `highlights`
  (`[start, end]` ranges from an engine) and every hit is underlined, not just the first slice of
  the raw query; resting rows read at 80 (were 64).
- **Frontmatter comes from `@kolkrabbi/kol-markdown`** (new dependency). `parseFrontmatter`,
  `splitFrontmatter` and `joinFrontmatter` are still exported from here, same behaviour:
  `utilities/frontmatter.js` moved into the engine tier, where kol-workshop's byte-identical copy
  of `parseFrontmatter` now lives too.

## 0.227.0: 2026-09-27

**The editor inspector rebuild** (plan-2026-09-27-editor-inspector-rebuild).

- **`InspectorSection pane`**: the Affinity panel shape: a titled header strip (`actions` on its row),
  a padded body, full-width rules between panes. Mount panes in a container with no horizontal
  padding. The default and `divided` shapes are unchanged.
- **`SegmentedToggle` names its glyph cells.** A cell whose `label` is not a string shows its
  `ariaLabel` as a KOL `Tooltip` (`asChild`, so no wrapper moves the strip); a new `tooltip` field
  overrides the text. Icon-only strips stop being mute everywhere.
- **`Input slotRight`**: an interactive trailing node inside the shell (a combo field's chevron),
  the mirror of `slotLeft`. Not aria-hidden.
- **`ToolPalette`** carries `kol-tool-palette` (kol-theme 0.154.0 draws its states); the
  `SplitToolButton` fold menu's border is `oq-08` (was `fg-08`, the stroke law).

## 0.226.0: 2026-09-27

**Editor DS sync (the design editor back on KOL, same day):**

- `MenuItem` / `MenuDropdownItem` / `MenuDropdownNest`: the KOL focus ring (`.kol-menu-btn`), not the
  browser's blue one; dividers on `oq-08`.
- `KeyframeEditor`: `t` may be a function read at the click (a clock that runs without re-rendering).
- `InspectorSection`: `actions`, controls on the label's row.
- `CanvasFrame` / `Canvas`: no `guideColor` → theme ink (`oq-24` border, `fg-64` label) instead of a
  hard-coded light border that vanished on a light page; ruler stroke `oq-16`.
- `XYPad`, `TimelineDock`: strokes on `oq` (the stroke law).
- Icon-only wrappers inked `fg` → `oq` (FieldRow, SearchInput, Stepper, TabsRow, MediaLibraryPages,
  RecordManager): caught by the icon-ink gate's new I3.

- `SectionText` / `PageHeader`: **inline actions with no subtitle sit on the title's row**, on the
  right edge, wrapping under the title on a narrow screen. The docstring always promised this; the
  code stacked the cluster under the headline. This is the tool frame's masthead (the title, its
  controls on the right).

## 0.225.0: 2026-09-27

**The Hub and the media tool, one tool in two frames.**

- `MediaLibraryExplorer`: `keys` (B F R C G N, K → `onKinds`) and `phoneTabs`, so every app showing the tool answers to the same keys; `columnHeight: 'fill'` (measured); `mediaSettingsSections` exported, one settings system for the browse drawer, a Hub page and a Hub drawer.
- `Tooltip`: `asChild`, an empty label passes through, ambient tone (panel ground), border oq-08, no shadow; the native-`title` sweep (gate `validate-native-title`).
- `Dropdown`: `{ divider: true }` options.
- `SectionText`: the inline actions row stretches, so every PageHeader cluster sits on the right edge.
- `SettingsChoice`: variant unset, inherits a tone wrapper.

## 0.224.0: 2026-09-26

**The media D1 plan, v2**: one user, drafts in the browser, the database for what must outlive a
device. The contract is at the head of `MediaLibraryPages.jsx`; every verb optional.

- **`DocumentEditor`: NEW** (organism). Write a text file: open one or make a NEW one (name + type:
  md, txt, json, yaml, csv). A markdown file's frontmatter becomes a fields form (title,
  description, date, tags suggested, any key allowed; the name carries the title until it is
  edited), the body a `Textarea`; Write / Split / Preview through `KindPreview`; Attach inserts a
  file from an `assets` list at the caret; an SVG edits as text beside its picture. ⌘S saves,
  Revert drops the draft. The concept is kol-olina's brand notes page.
- **Drafts are browser memory**: `utilities/localDrafts` (`readDraft`, `writeDraft`,
  `clearDraft`, `listDrafts`, `moveDrafts`, `DRAFTS_EVENT`). **BREAKING for a client that
  implemented `saveDraft` (0.223.0)**: it is no longer called, and listings no longer need
  `hasDraft`, the page reads drafts itself, restores one newer than the file, and moves it with a
  rename or move.
- **`splitFrontmatter` / `joinFrontmatter`**: the round-trip pair the fields form edits through.
- **The media page**: the editor replaces 0.223.0's textarea (Edit in the pane, the menu and Quick
  Look; New document… in the menu; 1 MB cap); **favourites** (`setFavourite`) with a star in the
  pane and the menu and a Favourites filter; **folder tags and favourites** (`folderInfo`, loaded
  beside the listing; `setTags` takes a folder path); **tag suggestions** from the bucket's own
  tags; a markdown file's frontmatter tags merge into its tags on save; **smart folders**
  (`smartFolders`, `saveSmartFolder`, `deleteSmartFolder`) as chips above the body, a chip showing
  its matches flat; an **event log** (`logEvent`: opened, edited, created) for a consumer's
  Recents; `smartFolder` prop to open on one; the bucket hook's `reload()`.

## 0.223.0: 2026-09-25

**What a database beside the bucket adds** (the media D1 pass). Optional client verbs; a client
without one hides that feature. The contract is written at the head of `MediaLibraryPages.jsx`.

- **Tags.** Listed objects carry `tags`; `client.setTags(key, tags, bucket)` writes them. Chips with
  remove and an add field in the preview pane (every view), "Tags…" and "Add tags to N…" in the
  right-click menu, a Tags group in the filter bar, a Tags column under Fields.
- **Editing text files.** `readText`, `writeText`, `saveDraft`. Edit in the preview pane and in
  Quick Look's header (`MediaInspector` `onEdit`) for markdown, json, yaml, text, code. A pause
  writes a draft, ⌘S or Save writes the file, Revert drops the draft; the pane marks a file with
  an unsaved draft.
- **Personalisation.** An uncontrolled page whose client has `loadSettings(bucket)` /
  `saveSettings(bucket, settings | null)` loads and saves its view settings there. A `settings`
  prop still wins.
- **`ColumnBrowser`** takes `renderDetails(file)`: rows under the preview column's facts. The root
  key handler now ignores keys typed in a field inside it.

- **A file dropped onto a file no longer renames it.** `ColumnBrowser`'s rows and the media rows
  view's folder rows called `onDrop` without `canDrop`, and the enclosing column allowed the drag,
  so a drop on a file row moved the dragged file INTO the file's key. A row that cannot take a drop
  now lets it bubble: dropped on a file, it lands in that file's folder (Finder's behaviour);
  dropped on a file in its own folder, nothing happens.

## 0.222.0: 2026-09-25

- **`ToolPalette`: NEW** (organism; kol-fxr `editor-panels-the-held-specs` A3). The editor's tool
  bar as one row of `items`: `tool` (arms, lit while `activeId`), `action` (one-shot), `split` (a
  `SplitToolButton` fold) and `divider`. A fold with `action: true` runs its variants, the trigger
  re-running the last-picked one (Boolean); an `action: true` variant inside a tool fold is a
  one-shot row (Text → Kinetic type). Armed tool, actions and disabled rules are the consumer's.
- **`SplitToolButton`** gains `onTrigger(id)` (replaces the arm: a fold of actions), `disabled`,
  `iconComponent` (Button's seam) and a per-variant `onSelect()`. Without `lastPicked` the trigger
  now remembers the last row picked from its menu (it showed `variants[0]` again). An action fold
  sets no `aria-pressed`.

## 0.221.0: 2026-09-25

- **`ColumnBrowser` takes a controlled `picked`** (a key or an object; absent = internal, as
  before). Given, the browser opens on that file's level with its row selected, previewed and the
  keyboard cursor on it. `MediaLibraryPages` feeds it `pickedFile`, so a file picked in rows or grid
  survives the switch to columns (kol-client-olina `column-view-drops-the-picked-file`).
- **The media preview pane shows wide and tall images whole.** `ImageFrame` keeps its preset-ratio
  snap, but an SVG, or an image past the ladder's ends (wider than 16:9, taller than 9:16), is drawn
  `object-contain` instead of cropped by `object-cover`. Photos near a preset render as before
  (kol-client-olina `column-preview-crops-wide-images`).
- **BREAKING: `FoundryCTA` is gone.** It was a deprecated alias of `SectionCta variant="centered"`
  since 2026-08-26; 30 days on, nothing in the estate imports it (retirements R3). Use
  `<SectionCta variant="centered" … />`. Source quarantined to `_tmp/2026-09-25-foundry-cta/`.

## 0.216.0: 2026-09-21

The media product, proved by use in `apps/media` before publishing (the apps tier).

- **`ContextMenu` + `useContextMenu`: NEW.** A right-click menu anchored at the pointer.
  `onContextMenu` appeared nowhere in this package before, which is why no file verb had a
  surface to be invoked from. Built on `usePopover` via `refs.setPositionReference`: a
  virtual element passed to `elements.reference` is rejected by floating-ui, because that slot
  also feeds the interaction hooks and they call `getAttribute` on it.
- **`MediaLibraryExplorer` / `variant="explorer"`: NEW.** Browse and the file wall as two
  views of ONE surface, one mounted at a time behind a switch in the header: one wordmark, one
  count, one listing. `browse` / `library` / `modal` / `page` are untouched.
- **`fileActions` on `MediaLibraryBrowse`**: `{ createFolder, createFile, rename, move, remove }`,
  each optional. Whatever is supplied becomes a context-menu entry; a read-only bucket gets no
  menu. Right-click on rows, columns and blank space; drag a row onto a folder, or into a
  whole column, to move it; ⌘/⇧-click multi-select, with the menu acting on the set.
- **Row view shows the same tree as the columns.** It rendered folders derived from file keys
  and dropped files entirely, so an empty folder was invisible and no file was ever listed.
  Both views share one level function now; rows expand inline and take the column height.
- **`ColumnBrowser`** takes `onRowContextMenu` and `dragFor`. Paths coming out of a
  multi-bucket browser are virtual (`<title>/<bucket>/…`) and are un-rooted before any verb.
  The literal "empty" label on an empty column is gone.
- **One previewer.** The wall's `renderThumb` falls through to `KindPreview`, the same call the
  column preview makes: markdown, code, json, yaml, audio and video preview in grid and list.
- **Slots:** `banner` (under the header: the upload drop zone), `headerTrailing` (after the
  icons), `onHome` (the wordmark becomes a home button).
- Header gear, read-only lock and the Flat chip use the DS `Tooltip`, not a `title` attribute.

## 0.215.0: 2026-09-04

- **`formatDate` reaches `MediaLibraryLibrary` too** (`FormatDateSkipsTheLibraryPage`,
  kol-r2b2). It landed on `MediaLibraryBrowse` only, so a consumer passing ONE
  props object to both got `19.6.2026` on the Browse tab and `2026-06-19` on the
  Files tab: two formats for one field, one tap apart. The desktop stack always
  had the mismatch; the new tab pill just moved the halves close enough to see
  it. Both pages default it, so an unpassed prop cannot diverge either.
- **The sweep rule, widened.** This is the FOURTH defect of one shape:
  `settingsFooter` documented on `SettingsPanel` and hardcoded past by the page,
  `thumbnailFor`/`folderMeta` shipped on `ColumnBrowser` and never forwarded,
  now a seam on one page and not its sibling. The rule written at the signature
  covered component→page and not **page→sibling page**. These two pages are ONE
  SURFACE SPLIT IN TWO and a consumer hands the same object to both, so a prop
  naming how a SHARED FIELD renders is added to both in the same edit. Props
  about a concept only one page has stay put: `thumbnailFor`, `folderMeta` and
  `stackView` are folder and stack concepts and are correctly absent from the
  wall. A check now diffs the two signatures and names every legitimate
  one-page-only prop, so the next divergence is a decision rather than a
  surprise.

## 0.214.0: 2026-09-04

- **The tab bar's spacer goes AFTER the list** (`TabBarSpacerAboveTheList`,
  kol-r2b2, measured at 390). `MobileTabBar` is `fixed`, so where it sits in the
  tree is irrelevant, but the SPACER is in normal flow, so its position is
  everything. Rendered before the list in `MediaLibraryBrowse` it failed twice
  at once: a 56px hole punched into the gap under the pinned search, and the
  last row still running 99px under the bar. The comment above the block named
  the exact failure it was meant to prevent and the block sat in the wrong place
  anyway. `MediaLibraryLibrary`'s copy was already correctly placed after its
  `ContentFilters`. The check asserts the ORDER, since presence passes on the
  broken version.
- **`FullscreenOverlay initialFocus`**: a ref naming where focus lands on open.
  The sheet takes it by default, which is right for a browser and wrong for a
  sheet opened to be TYPED IN: a child's `autoFocus` cannot win, because child
  effects run before the parent's and this one moves focus afterwards, so the
  field focuses and is immediately robbed with nothing in either file looking
  wrong (kol-fxr measured it, Save As routed into the files dialog correctly
  and focus sat on `.kol-overlay-sheet`). The ref may point at the control or at
  a WRAPPER around it; the first focusable descendant is taken, so a caller does
  not have to know whether a DS atom forwards a ref. An empty ref falls back to
  the sheet.

## 0.213.0: 2026-09-04

`ColumnBrowserMobileViews` items 15 + 16: the last two, unblocked by kol-r2b2's
390 measurement of 0.211.0. User-ruled off the wireframe 2026-09-03.

- **`MobileTabBar`: the floating bottom tab pill** (item 16). Both references
  end the same way: neither iOS Files nor Dropbox stacks two full-height
  surfaces on a phone, each floats a pill and gives every surface a tab. It is
  what answers the question `ColumnBrowserStackMode` left open: the library
  wall does NOT stay stacked under the browser. **What a tab MEANS is the
  consumer's**: the component ships the shape, the float, the states and the
  breakpoint, and takes a list. Deciding that a media library has exactly three
  surfaces called Browse, Files and Kinds is the guess that makes an organism
  un-reusable. `TABBAR_H` is published so a list does not hardcode the room it
  owes. `MediaLibraryBrowse` and `MediaLibraryLibrary` both take
  `tabs`/`activeTab`/`onTabChange`; no tabs, no bar, and both pages are exactly
  what they were. Above `md` nothing renders: the 2026-08-26 one-view ruling
  stands.
- **Pinned search and a `···` below `md`** (item 15) on `MediaLibraryBrowse`.
  Item 7 of the previous ticket hid the desktop control cluster and put nothing
  in its place, so SORT was unreachable on a phone. Search sits above the list
  rather than inside the `ContentFilters` wall, because the wall is a different
  SURFACE, a tab away, so a control living in it cannot be reached from the
  thing you are searching. It filters the KEY SPACE, so the tree still
  navigates and no flat results view had to be minted. The `···` carries the
  stack view (List / Icons) and the sort keys, and tapping the active key flips
  the direction, as both references do.
- **`sortObjects`: name is the tiebreak in every mode.** Equal sizes, or a
  bucket whose objects carry no `uploaded`, otherwise reshuffle between renders
  for no reason the user caused. The tiebreak is deliberately not reversed by
  `sortDir`: descending by size still reads A before B inside a tie.
- **`MenuItem caret`**: the trigger drew `label ▾` unconditionally, which is
  right for a named menu and wrong for an ICON trigger: a caret beside `···`
  reads as a second glyph, and neither reference draws one.

## 0.212.0: 2026-09-04

- **`ContentFilters initialFilters`**: chips active on the first paint, as
  `["<groupKey>:<value>"]`. A consumer that opens onto one chip (the editor's new
  files dialog opens on `preset`) had no way to say so: the set started empty and
  the first paint showed everything. INITIAL, not controlled: the filters are
  the component's own state everywhere else, and a half-controlled set would be
  two sources of truth.

## 0.211.0: 2026-09-04

`StackModeChromeAndAncestors` (kol-r2b2, measured at 390 × 844 on the deployed
build). All four items.

- **The stack list renders the CURRENT LEVEL only.** It walked from the root
  down the open path, so every ancestor rendered as a row, at a bucket root,
  two rows and 120px of an 844px viewport restating the breadcrumb sitting
  directly above them, with rows indented to 56px because depth counted from the
  root. The spec held two rules that fight ("ancestors are reached by back" and
  "capped at three levels of indent") and kol-r2b2 corrected it against their own
  wireframe. The fix is that NAVIGATING and EXPANDING had been fused into
  `prefix` and come apart: the ROW opens a folder and re-bases the list, the
  CHEVRON expands it where it stands from local state, which is what item 11
  always said the two tap targets were for. Depth now restarts at the current
  level, so rows sit at 16px.
- **No frame below `md`.** On desktop the browser is a PANE with edges sitting in
  a page; in stack mode it IS the page's content. Border and radius dropped;
  the 358 width is the consumer's page padding and is untouched.
- **The zone-2 glyph fills its box.** It sat at 20 in a 44 box while a file's
  thumbnail filled its 44, so the icon column read ragged. One `ZONE_BOX`
  constant sizes both now. Not a glyph-ladder break: SOLO pairs 12/16/20/24 with
  the CONTROL squares 22/26/32/40, and this is a media slot a glyph stands in
  for, not a control square. (The ticket reported the glyph at 12px: that
  measurement caught the disclosure chevron, which is 12. The rail was still
  ragged at 20.)
- **`LibraryHeader` gives at 390.** The title was `white-space: normal` in a box
  the fixed `w-48` dropdown had squeezed to 48px, so `KOL-R2B2` wrapped
  MID-TOKEN into two 36px lines. The dropdown's 192px was the real cost: it
  keeps that width from `md` up and shrinks below it, and the title truncates
  rather than wrapping. `headerActions` is documented as holding about ONE
  consumer icon at this width, with the swap-below-`md` pattern named.

## 0.210.0: 2026-09-04

- **`media={false}`: no cover, as against a missing one**
  (content-card-needs-no-cover, kol-client-olina). `ContentMedia` turns absent
  children into a dashed MISSING placeholder on purpose: a card whose image
  failed must not collapse into a text blob. That is the wrong answer for a
  markdown note in a database row, which has no picture and never will: their
  `/notes` page drew a wall of dashed frames with nothing misconfigured. Only
  the consumer knows whether a cover is owed, so it is declared. `false` rather
  than a new prop: it is React's own idiom for "render nothing", and
  `media={false}` until now rendered an EMPTY framed box, a state nobody wants.
  `media={null}` and an omitted `media` keep the placeholder, so no existing
  consumer moves. On `ContentRow` it means no thumb: `thumb={0}` already did
  that, but a SIZE was answering a question about MEANING, and a consumer
  should not say the same thing two ways on the card and the row.
- **`KindPreview` takes `text` + `kind`**: content in hand, no fetch. A D1 row
  has no file behind it, so `urlOf` has nothing to pull, but the render path is
  the one this component already owns and a second previewer in the estate is
  what the lobby exists to prevent. **Shape ruled by kol-r2b2**, whose component
  this is: `text` sits BESIDE `o` (that object's shape is what `kindOf`,
  `posterFor` and the variant grouping read (prose inside it would make it mean
  two things), and `kind` ships WITH it rather than after, because
  classification reads the extension off the key and a keyless row lands on
  `other`) the right content rendered as the wrong thing, worse than the
  placeholder it replaces. A URL caller is untouched.
- **`ContentText` warns on an unknown slot** (dev only, once per prop). A typo
  in a slot name rendered an empty card silently (no build, lint or console
  signal) and cost a consumer an hour. The warning names the whole vocabulary,
  since "summary is not a slot" does not tell you `body` is.
- **`ColumnBrowser`: `thumbnailFor` / `folderMeta` receive the path VERBATIM**
  (doc only, kol-r2b2). A consumer mounting a virtual root above real storage
  gets its own prefix back and must strip it before looking anything up.

## 0.209.0: 2026-09-04

- **`ColumnBrowser` stack mode: the children go under the PARENT** (D1,
  ColumnBrowserStackMode, kol-r2b2). Inline expand was ruled and the row list
  was built by a flat loop over the open path, which appends each level after
  the whole level above it, so an open folder's children surfaced below its
  last sibling and, in the reported tree, below an unrelated root FILE. Every
  row was present and every `depth` indent was right, so it read as an indent
  bug; the walk is now recursive and the subtree is contiguous. Lifted to
  `stackRows(objects, openPath, partition)` so the order is checkable: a
  structural assertion passes on the broken version, an adjacency one does not.
- **`formatDate`: a new seam** (D2, same ticket). Stack rows printed
  `2026-06-19T02:00:14.629Z`, the raw `uploaded` string. Defaults to ISO
  date-only and is a prop for the same reason `formatSize` is one. The preview
  column's inline date formatting now routes through it too.
- **`MediaLibraryBrowse` forwards `thumbnailFor`, `folderMeta`, `stackView` and
  `formatDate`** (ColumnBrowserMobileViews items 10 + 13). Both mobile seams
  shipped in 0.207.0 and were unreachable: the page's signature ended before
  them, so folders showed no meta and files no thumbnail on the deployed build
  while the props gate stayed green. Second time this shape bit, `SettingsPanel`
  documented a `footer` slot this file hardcoded past, so the rule is written
  at the signature: a prop added to `ColumnBrowser` is added here in the same
  edit unless the page holds a real opinion about it.

## 0.180.0: 2026-09-03

- **`SegmentedToggle tone`** (theme 0.139.0): the one control ControlToneSunken
  skipped. Through `toneClass` like the rest, so a `kol-tone-sunken` wrapper
  reaches it; unset inherits.

## 0.179.0: 2026-09-03

- **`Modal` wears `.kol-overlay-scrim`** (overlay-scrim-outliers sweep). The
  docs had called it a wearer since 2026-08-01; the source drew a raw
  `rgba(0,0,0,0.5)`. Same sweep, one line each so they are not found again:
  `OverlayGlassPanel` blurs on purpose (a panel, not a scrim), `SelectionOverlay`'s
  `rgba` is a label chip on a canvas, `TiltBento`'s is a tile's hover veil.

## 0.178.0: 2026-09-03

- **`slide`: a fifth content kind** (slide-variant-and-shelf-preset,
  kol-client-olina; user-ruled: *"why don't we make a new variant for slides,
  they are genuinely different with 16:9 layout and those exposed
  properties?"*). A deck is a 1920×1080 stage. `ContentCard variant="slide"`:
  file's stack, `16 / 9`, the plate on `surface-primary` at rest AND hover.
  `ContentRow variant="slide"`: file's row with the thumb filling the rung's
  height and taking its width from the ratio, 48 × 85, the whole frame, not
  the 48 square that cropped a deck to a sliver. Text is
  `title · date · size · meta` (the slide count). Every value read off olina's /slide-deck.
- **`formatSize` is exported**: it lived inside `MediaLibraryPages` and two
  consumers had restated it byte for byte.

## 0.177.0: 2026-09-03

- `tone` takes `inverted` (theme 0.138.0); `secondary` now means the page
  surface. `inverse` still maps to `sunken`.

## 0.176.0: 2026-09-03

- **`tone` has six values and `default` means inherit** (tone-is-the-ground-axis,
  kol-client-olina; theme 0.134.0 carries the bundles). `toneClass` maps
  `primary`, `secondary`, `outline`, `ghost`, `grey`, `sunken` (`inverse`
  aliased) to `kol-tone-*`; `default` stamps nothing, so a control inherits the
  nearest `kol-tone-*` wrapper's tone: a `default` that aliased `primary` on
  the element would have blocked the inheritance ask 3 exists for. **Button,
  Dropdown, Input, SearchInput and IconFrame no longer stamp a variant class
  when none is passed**: the theme's fallback renders exactly the old default
  (primary; IconFrame's secondary), and a toned wrapper now reaches them.
  `ViewToggle`'s well reads the tone instead of carrying `bg-surface-secondary`,
  and its inactive text chip is `.kol-control--plain`.
- **Dropdown copies the trigger's tone onto its portalled panel**: the panel
  renders at `body`, outside any wrapper's cascade, so on open the trigger's
  resolved `--kol-tone-*` are written to the panel as inline style. This is
  what makes an ambient outline dropdown paint the page's ground and not
  `surface-primary`.

## 0.175.0: 2026-09-03

- **`SectionText` is a BASE, and `PageHeader` is built from it** (user ruling
  2026-09-03: *"sectionText could be seen as THE BASE and we could use it in many
  different ways, such as pageheader … much like ContentText is used in
  ContentCards, but not directly"*). 0.174.0 put the two components in one
  package; this makes them one implementation. `PageHeader` hand-rolled its own
  eyebrow / title / sub-line, the same block `SectionText` already drew for
  seven section organisms, so the duplication the move was filed against
  survived one level down. It is now a thin composition.
  **`SectionText` gains two seams** for it: `actionsPlacement="inline"` puts the
  cluster on the BODY's first baseline in one flex row (the only way to reach
  that baseline rather than the headline's), contributing no height via a
  zero-height centred box; and `style` reaches the root, which `slotStyle` could
  not, for a composition that owns its own rhythm.
  Verified in a render: the block measures **102px with and without an actions
  cluster**, the no-height ruling that made this risky is intact, with the
  margin, the title role, the eyebrow voice and both registers unchanged.

## 0.174.0: 2026-09-03

- **`PageHeader` moves here from `kol-shell`, and gains `register`**
  (page-header-one-masthead, kol-client-olina; user: *"these are serving the same
  purpose, why aren't they the same component different variants?"*). The page
  masthead was built two ways: `PageHeader` on app pages, a hand-assembled
  `SectionText` on kolkrabbi.io's `/prints` and `/work`, the latter carrying a
  comment about reproducing the former "in its wrapper verbatim". The cause was
  the package: `kol-shell` is the app-shell tier, so a SITE with no shell could
  not take the masthead without installing the whole package for one header. The
  rest of that page's stack (`ContentFilters`, `ContentCollection`,
  `ContentCard`, `SectionText`) was already here, so this reunites it.
  **`register`** is the one prop, and the registers differ in the sub-line only:
  `app` (default, `kol-mono-14`, no existing page moves) and `site`
  (`kol-sans-body-01`, what `/prints` builds by hand). Title roles, sizes and the
  actions baseline are shared, which is what made this one component and not two.
  **Breaks ARCHITECTURE §3 deliberately, on the user's ruling**: §3 is corrected
  in place, and it also wrongly claimed `ContentFilters` for kol-shell, which has
  never been true.

## 0.173.0: 2026-09-03

- **`SectionSplit textAlign`** (section-split-fill-text-align, kol-client-olina;
  user: *"same placement but just aligned to left … can the text align left and
  everything else kinda stays as is?"*). `align` places the block, `textAlign`
  rags the type inside it. `fill` hardcoded `align="center"` on its `SectionText`
  plus `justify-center` on the actions and meta rows, so a consumer reached in
  with `innerClassName="[&_.kol-section-text]:items-start …"`.
  **Forwarded in BOTH forms, not just `fill`**: a prop that silently does
  nothing in the default form is a seam wired to nothing. Unset, each form keeps
  exactly what it did: `fill` centres, bounded follows `align`. Verified in a
  render: `fill` with `textAlign="start"` leaves the block at 365×160 @ x138,
  byte-identical to the default, and moves only the headline (233 → 138).

## 0.172.0: 2026-09-03

- **`SectionSplit fill`: the media fills its half** (section-split-fill-variant,
  kol-client-olina). `SectionSplitMediaBounded` (2026-08-27) binds the media
  frame to the height rung minus the padding and caps its width at the ratio:
  the right rule for a card with media, the wrong one for a half. `fill` releases
  it: the media column drops the ratio, the bounded height, the radius and the
  section padding and covers its half edge to edge, with the text centred beside
  it; below 901px the media stacks on top at `min-h-[50vh]`. `align` still picks
  the side. This is the layout `SectionHero variant="split"` draws, without the
  hero's overlay / glass panel / carousel machinery or its name: a consumer had
  hand-authored a second copy of it because putting a hero under an About section
  was not acceptable. Verified in a render: at 1200 the media is exactly half
  (600×750, flush at x=0, no ratio, no radius); at 390 it is full width, on top,
  and at least half the viewport tall. The bounded form is byte-identical.

## 0.171.0: 2026-09-03

- **`CloseButton`: the X is a component now** (user: *"why are you making
  individual changes, this is a button component yes or no"*). It was: yes, and
  that was the fault. "Close" was four props retyped at five call sites, so they
  drifted into three sizes and two variants: `ShellDrawer` at `md` plus a
  hand-rolled `<button>` with an 18px icon for its start-side close, `TabsRow` a
  hand-rolled `<button>` with a 12px icon and its own hover, and workshop's
  `ShellLayout` still shipping `variant="outline" quiet`, the boxed treatment the
  2026-09-01 one-idiom ruling retired. The ruling was written down and then
  re-typed wrong three times. All five now render `CloseButton`.
  **`states={false}`** swaps the Button base for `IconFrame` (user: *"sometimes
  you dont want states"*), identical drawing, no hover, no press, no focus wash,
  which is the distinction IconFrame exists for. Verified in a render: both bases
  give 22/26/32/40 boxes with 12/16/20/24 glyphs, transparent at rest.
  Lives in `utilities/`: an X alone on a canvas means nothing, and it is the one
  folder a utility, a molecule and a package shell can all import.

## 0.170.0: 2026-09-03

- **The close X sits on the row's rung, one idiom, one size** (user, on the
  settings drawer: *"does this button follow the size ladder?"*). It did not.
  `ShellDrawer`'s close was pinned `md` (32) while every control in the panel
  under it (switches, dropdowns, the reset frame) is `sm` (26), so the one
  control that is not a setting was the largest thing on the surface.
  `ShellDrawer` takes **`closeSize`**, defaulting to `sm`; `FullscreenOverlay`'s
  close (the media lightbox X) takes `sm` too, because it took Button's `md`
  default and two sizes for one idiom is what the single-close-idiom ruling
  exists to stop. Pairs with 0.168.0, which removed the `iconSize={14}` that had
  the glyph floating in an oversized box.

## 0.169.0: 2026-09-03

- **One bucket gets no bucket level** (one-bucket-consumer, kol-client-olina).
  `MediaLibraryBrowse`'s virtual root was unconditional: column 0 the app title,
  column 1 one row per bucket, column 2 the folders, so a single-bucket
  consumer crossed two levels that each named the only thing they could name.
  With `buckets.length <= 1` the virtual root collapses to the empty string,
  which makes every `slice(VROOT.length)` a no-op and leaves column 0 as the
  bucket's own folders; `onPrefix` skips the segment split. Verified in a real
  render: one bucket draws 1 column (`brand`, `projects`), three still draw 3.
  Multi-bucket browse is byte-identical.

## 0.168.0: 2026-09-03

- **The settings drawer gets its scrim back** (settings-drawer-has-no-surface,
  kol-client-olina). `SettingsPanel` passed `backdrop={false}`, so the settings
  drawer was the one drawer in the system with no dimming. The panel paints
  `bg-surface-primary`, the same token as the page, so the scrim was the only
  thing separating them: with it off the drawer was invisible on a dark page and
  the controls floated in the right third of the screen. One prop removed; it now
  takes the same 48 % scrim every other drawer takes. No surface token changed.

## 0.167.0: 2026-09-03

- **`useGrabEdge` takes an axis and its own tuning.** `axis: 'x'|'y'` says which
  way the pill travels (the proximity test is always the other one), and
  `near`/`sleep`/`travel`/`stick`/`range` are all options so a whole constant set
  spreads in with nothing silently dropped. `NavRail` is unchanged: every
  default is `GRAB`.

- **`GRAB_COLUMN`** (`utilities/motion.js`): the ColumnBrowser handles' own
  feel, ruled in kol-r2b2 and not the rail's: a 2.8s chase on a 30px retarget
  and no bipolar band, so the pill tracks the pointer down the edge instead of
  landing and holding. `near`/`sleep` stay shared.

- **`ShellDrawer`'s close is a normal icon button** (user: *"it should just be
  like a normal button with a close icon, its not new?"*). It carried
  `iconSize={14}`, kept in 2026-08-01 to preserve the glyph size the hand-rolled
  button before it happened to have, so a 32px box sat around a glyph six under
  its size's own. No override: the size sets both.

## 0.166.0: 2026-09-02

- **`useGrabEdge` takes an `axis`** (BrowsePageRulingsAndSeams, kol-r2b2
  2026-09-02; pairs with kol-theme 0.131.0). A rail has one vertical edge;
  `ColumnBrowser` has a vertical handle per column and a horizontal one along
  its foot, and the user ruled they wear the same gesture, so the hook grew an
  axis rather than the estate growing a second implementation. `axis` is which
  way the pill TRAVELS and the proximity test is always the other one:
  `'y'` (default, unchanged for `NavRail`) wakes on x and writes
  `--kol-rail-grab-y`; `'x'` wakes on y and writes the new `--kol-rail-grab-x`.
  `ColumnBrowser`'s `ResizeHandle` is the second consumer: note its handles are
  named for what they RESIZE, so the `x` handle passes `axis: 'y'`.

## 0.165.0: 2026-09-02

- **`settingsFooter`: the seam that ends a MutationObserver**
  (BrowsePageRulingsAndSeams, kol-r2b2 2026-09-02). `SettingsPanel` takes a
  `footer` slot and documents it, but `MediaLibraryPages` hardcoded
  `footer={<SettingsFooter onReset />}`, so a consumer wanting one more control
  in that footer had no way in. kol-r2b2's workaround was a `MutationObserver`
  on `document.body` watching for `[aria-label="Reset to defaults"]` and a
  `createPortal` into that element's parent: a copy string in a
  `querySelector`, watching the whole document, to place one button.
  `MediaLibraryBrowse` and `MediaLibraryLibrary` now take `settingsFooter`,
  forwarded through `MediaSettings` to `SettingsFooter`'s new **`children`**
  slot: the node rides the SAME row, before reset, and reset survives. The row
  gained `gap-2` (user 2026-08-28): `flex justify-end` with no gap is right
  for one control and wrong for two; the chip and the reset icon touched.

- **The ColumnBrowser row stops drawing its own divider** (same ticket; pairs
  with kol-theme 0.130.0). `Row` no longer emits `border-b last:border-b-0
  only:border-b` or its inline `borderColor`: the row is a rounded pill on a
  4px inset now, and a hairline under a rounded fill draws the box the pill is
  not. The shape lives in the theme with the fill rather than as utilities
  racing it (ARCHITECTURE §5). This supersedes the `only:` hairline half of
  ColumnBrowserChromeCorrections (2026-08-28), by the same repo's later ruling;
  every column still keeps its right edge, which is the half that stands.

## 0.164.0: 2026-09-02

- **`ContentFilters trailingActions` have the narrow rung too** (found holding
  the showcase to the full-consumption law: brand's icons gallery, now THE
  showcase icons page, puts its ground + guide cluster in this slot, and at 390
  the 223px cluster scrolled `main` sideways). `trailingPlacement`, `auto`
  (default) rides the header from `md` and takes its own line under the
  divider below it: full width, wrapping; `header` / `below` pin it. The same rung
  `viewPlacement` (0.163.0) and LIST / GRID have. Desktop unchanged.
- **The open search takes the row below `md`.** `SearchInput expanding`'s
  200px pill beside the title at 390 scrolled `main` sideways; while searching
  the title and its divider step aside and the glyph group grows to the row,
  so the pill fits and the title returns on close. Desktop unchanged.

## 0.163.0: 2026-09-02

- **`ContentFilters`' view strip has a narrow rung** (ContentFiltersViewStripOverflow,
  kol-mirror 2026-09-02). RECENT / SAVED, and mirror's five Library views, sat
  in the header row at every width with nothing that wrapped, scrolled or
  re-placed it: five views at 390 were 440px in a 390px page, two off-screen
  and unreachable. `viewPlacement`: `auto` (default) rides the header from
  `md` and takes its OWN line under the divider below it, full width and
  wrapping; `header` always the header; `below` always its own line. The same
  family and rung LIST / GRID already had. Two views at desktop render exactly
  as before.

## 0.162.0: 2026-09-02

- **`ContentCard actions` sit bottom-right on the catalog card again**
  (ContentCardActionsInsetShorthand, kol-monitor 2026-09-02; user: *"very bad
  placement"*). The inset read the plate's pad as one value for `top` /
  `bottom` / `right`, and `catalog`'s pad is the two-value shorthand `sm md`:
  invalid for a single side, so all three dropped and the slot landed at its
  static position, under the copy at the left. The inset now splits the pad:
  block from the first value, inline from the second (or the same one). Every
  single-value variant renders exactly as before.

## 0.161.0: 2026-09-02

- **`Stepper layout="inline"`: `‹ value ›` on one line** (StepperInlineVariant,
  kol-monitor 2026-09-02; the other half of the rack Selector's collapse onto
  Stepper, user on the A/B: *"wasn't it laid out horizontal? ‹ 00 ›"*). The
  chevrons flank the value as left/right hit targets, the value is centred in
  a 3ch floor so the row does not jitter as it steps, and there is no
  `.kol-control` field chrome: inline text on the panel. Value `fg-64`,
  chevrons `fg-40`, type from the size ladder, casing the caller's. Works for
  `options` and the number range alike; `onChange` unchanged. Default
  `stacked` renders exactly as before.

## 0.160.0: 2026-09-01

- **`size="xs"` on the rest of the ladder** (user ruling 2026-09-01, one
  ladder, every family): `Textarea`, `SearchInput`, `SegmentedToggle`,
  `ToggleSwitch`, `Badge`, `Tag`, `IconFrame` (glyph 12 through the SOLO
  ladder). Pairs with kol-theme 0.127.0. Defaults unchanged.
- **The dropdown list follows the trigger's rung** (DropdownXsList,
  kol-monitor 2026-09-01). At `xs` the open list kept `sm` rows,
  `kol-helper-12` in a 32px pitch, inside a panel fused to an 8px-type
  trigger, so the options truncated. `MenuDropdownItem` takes `size` and
  `Dropdown` passes its own: at xs the rows are `kol-helper-8` in a 20px pitch
  with the `INDICATOR.xs` check, and the panel's max-height reads the 20px
  row. The panel stays the trigger's exact width, the 2026-08-09 one-piece
  ruling, because with rows on the rung there is nothing left to truncate.

## 0.159.0: 2026-09-01

- **`size="xs"` on `Input`, `Dropdown`, `Stepper`, `Button`** (ControlsXsRung,
  kol-monitor 2026-09-01): `kol-mono-8` in the theme's 22px xs shell; the
  glyph ladders gain xs (SOLO 12, ADJACENT 10, INDICATOR 8), Stepper's chevron
  6, Input's height pin `h-3`. Defaults unchanged; Dropdown stays sm.
- **`Input onCommit`**: `(trimmed) => void` on blur / Enter, Escape restores:
  the field keeps a local draft seeded from `value`; `onChange` still fires
  live if given. The rack commits a module name or a scope expression, not
  every keystroke.
- **`Stepper options`**: step through a list instead of a number range: the
  field is read-only, the chevrons wrap at both ends, and `onChange` reports
  the option in the number path's event shape, `{ target: { value } }`. The
  rack's ‹ value › Selector as a variant of Stepper on the ladder (user:
  *"selector could be a variant of ours if we make it follow the size
  ladder"*).

## 0.158.0: 2026-09-01

- **Card tags read as chips again** (CardTagsNoVisibleFill, kol-website
  2026-09-01; user, twice: *"but the tags are without background? why?"*).
  `ContentText` drew every tag as `tertiary` (surface-primary fill, no border
)which is invisible on every card that sits on surface-primary, i.e. all of
  them; the variant was minted for the filled `/work` row and the fill was
  never the point there. `ContentText` takes `tagVariant` (default `primary`,
  the soft ink wash), and `ContentCard` / `ContentRow` derive it from the BOX:
  a solid surface fill (`--kol-surface-*`) keeps `tertiary`, the row it was
  ruled for, and everything else takes `primary`. Both expose `tagVariant` to
  override.
- **The newsletter form is on `ButtonGroup`'s gap ladder**
  (NewsletterFormGapOffLadder, kol-website 2026-09-01; user: *"the gap between
  input and button in newsletter should be the same as button group"*). Was
  `gap-4 sm:gap-3`: inverted against the group's `gap-2 sm:gap-4` in both
  directions; now the same pair. The form's `pt-6` went too: the section text
  already spaces its children by `gap-6`, so the form sat 48 under the body
  where every other section's actions sit 24.

## 0.157.0: 2026-09-01

- **`SectionNewsletter submitVariant`** (SectionNewsletterSubmitVariant,
  kol-website 2026-09-01; user: *"subscribe below input should be white
  there"*). The submit was a hardcoded `primary`, the page's second surface,
  so on an inverse band (`/stack`'s `bg-fg-absolute-16`, dark in both themes)
  it was a dark block on a dark band and read as disabled. A prop, default
  `primary` so nothing moves; the consumer on the dark band passes
  `secondary`, the ink-on-page inversion that already exists. Landed the way
  `controlSize` did, not as a background read: the organism does not know
  which backgrounds are dark.

## 0.156.0: 2026-09-01

- **The expanded `ContentCard`'s 50/50 split stacks below `md`**
  (ContentCardExpandedSplitStacks, kol-mirror 2026-09-01). Side by side at 390
  a 350px expanded card gave each half 174px and the prose 126, and one
  module's specs ran 1177px tall. Below `md` the halves stack: media on top at
  its own ratio (the variant's, `3/2` if it has none), `expandedContent` full
  width under it; from `md` the row is exactly as before. The 50% basis is a
  `md:flex-[0_0_50%]` class now, not an inline style: an inline flex-basis
  has no breakpoint. The unexpanded card, the `MISSING` placeholder and
  `AssetPlaceholder` are untouched. No `media={false}`: the stack is the fix
  that helps every consumer; the placeholder policy for an absent image stays
  the catalog's.

## 0.155.0: 2026-09-01

- **`ProfileCard`'s shelf gets its seams** (user ruling 2026-09-01: *"is it
  dark in light mode? are there light/dark or color variants on the shelf?
  variant on toggle? variant on logo? padding?"*), each on a mechanism the DS
  already has. `shelfTheme` (`inverse`, `light`, `dark`) is the section
  family's `theme` stamp on the shelf: every token inside follows, the logo's
  ink through `currentColor`, and `inverse` tracks the toggle. `shelfBackground`
  is the section `background` prop: a named surface or a raw token; with a
  theme stamped the default paint is that theme's `primary`, without one it
  stays `inverse` with inverse ink, exactly as 0.154 shipped. `controlVariant`
  passes straight to the disclosure's `IconFrame`. `pad` (`sm`, `md`, `lg`)
  is `ContentCard`'s: one step on `--kol-pad-card-*`, overriding the size
  ramp's padding. The logo stays a slot. Nothing moves for a call that passes
  none of them.

## 0.154.1: 2026-09-01

- **`ProfileCard`'s `logo` slot sizes a wrapped svg.** The slot sized `[&>svg]`
  only, so a brand `Asset` (which wraps its svg) rendered unsized and the site
  had to re-add `[&>svg]:h-full [&>svg]:w-auto` on the node it passed. The slot
  now sizes whatever it is handed (`[&>*]:h-full [&_svg]:h-full [&_svg]:w-auto`
)so `logo={<Asset name="kol-lockup-vert" />}` is the whole call.

## 0.154.0: 2026-09-01

- **`ProfileCard`: the digital namecard, promoted from kol-website's `/studio`**
  (ProfileCard, kol-website 2026-09-01; carried class-for-class). A square photo
  with a disclosure on it and a `bg-surface-inverse` shelf: logo slot, name,
  mailto, a rack of socials, under it (vertical, the card grows) or beside it
  (horizontal, the card holds its square and the photo crops, the 2026-08-27
  ruling). **The shelf sizes to its content**: the source's fixed `h-*` box
  clipped every vertical size's rack on a phone (lg needed 204 inside 176, sm
  140 inside 96); the open state now animates `grid-template-rows: 0fr → 1fr`
  and the browser measures. Horizontal is `grid-template-columns: 0 → 224px`,
  one number where the source carried three. **Scale and width are separate**:
  `size` (xl, lg, md, sm) drives the ramp and caps the width, the card is
  `w-full` inside it, so a caller's `w-full` no longer fights a second width
  utility. **The disclosure is a button, not `ToggleSwitch`** (ruling applied,
  not minted: `aria-expanded` + `aria-controls`, `plus` closed / `minus` open;
  over media it is `IconFrame secondary radius="full"` (the bare `nav` glyph
  was measured invisible on the photo) page ink on a dark picture), on a
  surface the bare `nav` idiom is the same ruling with no frame. `variant="lg-h"` aliases `size="lg"
  orientation="horizontal"`; `open` / `defaultOpen` / `onOpenChange` is the
  controlled seam the source lacked. Brand content is the consumer's: `logo`
  is a slot, `name` / `email` / `socials` are props with no defaults.

## 0.153.0: 2026-09-01

- **`ShellDrawer side="bottom"`: the phone's sheet** (ShellDrawerBottomSide,
  kol-mirror 2026-09-01; kol-monitor's mobile plan asked the same question).
  Full viewport width, slides up from `+100%` on Y, takes `height` where the
  sides take `width`, and pads its foot by `env(safe-area-inset-bottom)` so the
  last row clears the home bar. Everything the sides already do comes with it:
  portal, scrim-as-button, Escape, body-scroll lock, focus trap and return, the
  reduced-motion gate. **One detent**: open or closed. A collapsed bar that
  grows on tap is a second height the consumer owns (mirror's 56px → 68dvh):
  the sheet does not carry it, and says so in its docstring rather than
  half-build it. No drag-to-dismiss (not asked; a tap is the proven gesture).
  Sides unchanged.

## 0.152.0: 2026-09-01

- **FullscreenOverlay's close X is the bare `nav` glyph**: one close idiom for
  the estate (user ruling): the boxed `outline` treatment was a second design
  one tap away from the drawer trigger's bare glyph. Positioned on the sheet's
  content edge by kol-theme 0.120.0. (FullscreenOverlayCloseIdiom, kol-chess)

## 0.151.0: 2026-09-01

- **`LabeledControl inline` takes `labelWidth="auto"`**: flips which cell
  yields: the label flexes and truncates, the control hugs its content (and
  clips at the column edge rather than painting over a neighbour). The fixed
  default serves a settings page's aligned label column; `auto` is for a row
  living in a column narrower than the label default. `SettingsRow` forwards
  it. (SettingsShortcutsComboOverflow, kol-monitor)

## 0.150.1: 2026-09-01

- **Fixes 0.150.0, which did not build for ANY barrel consumer.** The
  `useGrabEdge` move to `src/hooks/` kept its relative `./motion.js` import
  while `motion.js` stayed in `utilities/`: the barrel re-exports the broken
  file, so every app on the barrel failed resolution at build. One line:
  `../utilities/motion.js`. 0.150.0 is deprecated on the registry. Caught by
  kol-monitor before any other consumer bumped. (ComponentUseGrabEdgeSubpath
  follow-up)

## 0.150.0: 2026-09-01

- **An array-valued ContentText slot never renders as concatenated text.** React
  writes an array of strings as adjacent text nodes and CSS folds contiguous text
  into ONE anonymous flex item, so `tags={['vcap','plugin',…]}` rendered as
  `vcappluginchrome…` in system sans, first thing under the thumbnail. Strings in
  the `tags` slot now render as the tertiary `Tag` chip (pre-built elements pass
  through untouched); any other slot's array (`meta={[date, readingTime]}`) gets
  one span per item on a flex seam. (ContentTextTagsSlotRendersRawArray, kol-website)
- **The overlay scrim is a `<button>`, not a div**: in ShellSearchOverlay AND
  ShellDrawer, the same line in both. iOS Safari does not bubble tap-clicks from
  non-interactive elements, so the div's `onClick` never fired on a phone and the
  only way out of search was the close control the user did not find. The button
  also ends the other half: an interactive target carrying `aria-hidden`.
  (OverlayScrimTapDismiss, kol-website)
- **SearchInput's `bare` plan wears the `kol-control--bare` marker**, so the
  theme's coarse-pointer 16px floor reaches the overlay palette's field. Sweep of
  text-entry inputs outside both shells found one more site: QuadrantSync's two
  number inputs (desktop inspector, left as is, noted). (OverlaySearchFieldZoomsIOS,
  kol-website; needs kol-theme 0.117.0)
- **ContentFilters' two desktop-constant gaps get mobile rungs.** Title seam:
  `gap-3 md:gap-6` + `pr-2 md:pr-4`, same frame-air balance the
  ContentFiltersTitleGap ruling wanted (12+8 both sides), half the spend; it was
  40px of a 390px viewport on one divider. Facet columns: `gap-8 md:gap-16` on
  both rows, 64px between CATEGORY and YEAR left two columns ~160px each.
  (ContentFiltersMobileGaps, kol-website)
- **The showcase row is a FIXED 168 rung below the md container** (`heightSm`,
  `.kol-row--fixed-sm`): the floor above it, unchanged. Content grew the row
  62px past its floor on a phone and the 136px thumb stranded at the top; the
  user's ruling is the constraint: the row's height is a function of the image,
  content fits inside it. 168 is the floor's own number, so this is a change of
  KIND, not value; tags go single-row below md so the cut lands on the chips.
  `minHeight` still overrides. (ContentRowShowcaseImageDrivenHeight, kol-website;
  needs kol-theme 0.117.0)
- **SectionNewsletter joins the family's `py-16 md:py-24` rung**: the flat
  `py-24` left 96px of empty band under the Subscribe button at 390, a fifth of
  the card; SectionFaq and SectionSplit already carried 16/24. Desktop unmoved.
  (SectionNewsletterMobileFoot, kol-website)
- **The split's bounded-frame height stops at the stack.** `rung − 2×py` is a
  two-column ruling; below 901px the text sits ABOVE the media and the same calc
  handed the frame the rung's arithmetic leftover, 117px at a 700-tall phone,
  and `overflow-hidden` clipped a 350px card to a letterbox strip, reported as a
  ProfileCard crop. Stacked: `w-full` + ratio, width decides, media never clips.
  ≥901px nothing moves. (SectionSplitVisualHeightRemainder, kol-website)
- **`useGrabEdge` moved to `src/hooks/`**, where a hook lives and where the
  `./hooks/*` wildcard already resolves `.js`: the deep path is
  `@kolkrabbi/kol-component/hooks/useGrabEdge` now. It sat in `utilities/` where
  the wildcard resolves `.jsx` only, so the documented deep import threw
  ERR_MODULE_NOT_FOUND. Barrel import unchanged; no consumer imported the old
  deep path (it never worked). (ComponentUseGrabEdgeSubpath, kol-monitor)

## 0.149.0: 2026-09-01

- **A content grid can no longer demand a column wider than its container.**
  `min` and `listMin` emit `minmax(min(<value>, 100%), 1fr)`; a bare fixed track
  demanded its width whatever the container was, so a 352px minimum in a 302px
  column made the nearest `overflow-x` ancestor scroll sideways while the page
  itself never overflowed, which is why it was reported as a broken gutter.
  Identical above the breakpoint, collapses to the container below it.
  (ContentGridMinColumnWidth, kol-website)
- **`fullBleed` belongs to the section family now.** One literal in
  `sectionBleed.js`, used by `SectionHero`, `SectionSplit`, `SectionNewsletter`
  and added to `SectionCards`, `SectionCta`, `SectionFaq`. Any of them can be a
  filled surface, and a filled surface inside `.kol-page` has its colour clipped
  by the gutter on mobile: a filled-section problem, reported once per organism
  until the prop was shared. Viewport-relative, so unlike `.kol-full-bleed` it
  does not over-bleed in a parent with no gutter. Default `false` everywhere:
  nothing renders differently until it is passed. (SectionFamilyFullBleed,
  kol-website)
- **`useInViewAttention`: the card set's in-view attention state, shared.**
  Every card expressed attention as `:hover`, and a touch device cannot hold
  hover on an anchor that navigates on tap, so the whole hover vocabulary was
  dead on a phone. `TiltBento` solved it for one component in 0.145.0; the
  second could not have it, so a consumer was carrying the same observer to do
  the same job. Now exported, TiltBento uses it, and `SectionCardItem` stamps
  `data-attention`: added to the SAME theme rule the hover uses, so the two
  resolve to one treatment rather than parallel sets that drift.
  `coarseReveal="static"` opts out on both. Fine pointers never change.
  (CardSetInViewAttention, kol-website)

## 0.148.0: 2026-08-31

- **`ContentCollection cols` is a CEILING now, not a command**, and takes a floor.
  It emitted `grid-cols-N` and took N columns whatever they measured, which is how
  a WIDER screen came to clip MORE text: a roster ran 1 column at 350 on a phone
  and 2 columns at 324 at 768. The rungs publish `--kol-wall-cols` and one static
  template turns it into "at most N, and never narrower than the floor":
  `repeat(auto-fill, minmax(min(100%, max(floor, (100% - (N-1)·gap)/N)), 1fr))`.
  All CSS: no measurement, no observer, and it works inside the container query
  the wall already establishes.
- **`minCol` defaults to `min` (320px)** so the count path and the fluid path share
  one ruled minimum, and raising `min` raises both. NOT the 360 the filer's
  measurements argue for: that number is about a ROW two truncated lines tall and
  this floor governs every kind, so 360 would be a new estate-wide law made from
  one page's evidence. 320 is the width this DS already ruled and lived with. A
  wall whose content needs more says so: `minCol="360px"`.
- ⚠️ **This does change existing renders**, but only walls that were drawing
  tracks under 320px, which the DS's own `min` default already calls too narrow.
  (ContentCollectionMinColumnWidth, kol-chess)

## 0.147.0: 2026-08-31

- **`ButtonGroup`'s gap is responsive**: `gap-2` stacked, `sm:gap-4` as a row. One
  fixed 16 was doing two different jobs, horizontal separation between two
  side-by-side buttons and vertical separation between two full-width stacked
  ones, and those do not want the same number. Nothing moves at `sm` and up.
  (ButtonGroupResponsiveGap, kol-website)
- **`SectionCardItem zoom`** (and `feature.zoom` through `SectionCards`) publishes
  `--kol-card-feature-zoom`. The hover amount belongs to the ARTWORK, not the
  component: 1.03 reads correctly on a dense photographic visual and is invisible
  on sparse line-art, and one set can hold both. 1.03 stays the default.
  (CardFeatureZoomScale, kol-website)
- **`SectionNewsletter fullBleed`**: the FILL breaks the page gutter while the
  content keeps it. The card is a filled surface inside `.kol-page`, so the gutter
  clipped its background and left strips of page down both sides of the colour;
  fill and content padding are the same box, so a consumer could not bleed one
  without dragging the other out. The breakout literal is `SectionHero`'s,
  character for character: two organisms in one family must not invent two ways
  to leave a gutter. (SectionNewsletterFullBleed, kol-website)

## 0.146.0: 2026-08-31

- **`ContentRow variant="roster"`**: the pickable row: a filled tile
  (`surface-secondary`, hover `fg-04`), no border and no divider, 8px padding, a
  40px square `fg-04` thumb, 8px gap, and two truncated lines
  (`kol-mono-14`/`fg-96` over `kol-mono-12`/`fg-48`).
- **The row height is FIXED at 56 and the content fills it.** Every other row in
  the family follows its content, which on a grid of pick-targets reads as
  broken: the filer measured 34 → 40 → 50 → 58 across four passes, and one long
  meta line was enough to push a tile out of line with its neighbours. New
  `kol-row--fixed` + `--kol-row-h`; `minHeight` still overrides the number, what
  it cannot do is let the copy move it.
- `file` was the nearest part and a different object: a bare ruled line with a
  48px thumb, a divider and no hover by the 2026-08-29 ruling. Right for a file
  listing, wrong for things you choose between.
- Written as literals in every name-keyed map (BOX, STYLES, ORDER, FILL,
  GAPS) rather than derived from `showcase`: a spread cannot reach those maps,
  and a derive that misses one is the trap `showcaseCanvas` fell into twice.
- Row only. No `ContentCard` counterpart: kol-chess did not want one, and a
  variant nobody asked for is a shape to keep in step for nothing.
  (ContentRowRosterVariant, kol-chess)

## 0.145.0: 2026-08-31

- **`SectionCardItem`'s media box can no longer resolve to zero height.** It was
  `flex-1` (`flex: 1 1 0%`, basis ZERO) so with no ratio its height was donated
  entirely by the parent, and where no ancestor supplied one the card silently
  dropped to title + subtitle: no broken image, no failed request. Now
  `flex-auto` plus a `3/2` default, which is the geometry those cards already
  rendered at. (CardFeatureVisualCollapses, kol-website)
- **`SectionSplit`'s media fills its column.** `w-auto` derived the width from
  the image's aspect against whatever height the box got, so on a SHORT viewport
  it resolved narrower than the column and centred: media visibly inset while
  the copy stayed at the gutter. It is viewport HEIGHT that decides, which is why
  844-tall tests passed and real phones at 660–720 failed.
  (SectionSplitVisualWidth, kol-website)
- **`SectionNewsletter` gains `controlSize`**, forwarded to both the email Input
  and the submit Button, default `md`: the pair was hardcoded with no seam, so
  a page setting `size="lg"` everywhere else could not match it.
  (SectionNewsletterControlSize, kol-website)
- **`SectionNewsletter` gets an inset floor and a shorter default rung.** Desktop's
  80px inset is the leftover of the inner measure, so it scaled to ZERO rather
  than down and the field ran edge to edge at 390; `px-5` is a floor the band
  owns and desktop does not move. `height` defaults 60 → **40**: at rung 60 the
  band reserved 422px around 308px of content on an 844-tall phone. The family
  ladder is untouched: pass `height="60"` to keep the old air.
  (SectionNewsletterMobileMeasure, kol-website)
- **`TiltBento` reveals the CENTRED card on a coarse pointer** instead of opening
  every card at once. An IntersectionObserver on the viewport's middle band means
  one card open at a time, what hover gives a mouse, with the rest at
  title-only. `coarseReveal="static"` restores the old behaviour for a wall of
  small tiles. The fine-pointer path does not move.
  (TiltBentoCoarseRevealInView, kol-website)

## 0.144.0: 2026-08-31

- **BREAKING: `MediaBrowser` is gone.** It was a deprecated alias of
  `MediaLibrary variant="page"`, kept since 2026-08-01 so consumers could
  switch on their own time. Thirty days passed, the retirements gate found
  nobody importing it anywhere in the estate, and the row is now deleted from
  `04-retirements.md`. Swap the import for `MediaLibrary variant="page"`;
  `MediaPicker` is untouched.

## 0.130.0: 2026-08-29

- **`QuadrantSync`: dev chrome for agreeing on WHICH element is being
  discussed before anyone edits it.** Born from a real failure: ten messages to
  move one button, none of them wrong about CSS, all of them about different
  elements. Name a node with `data-handle` on a div that already exists, grid it
  in fractional cells, and read one sync line, `StageModuleGroup @ 1440w, e8 →
  h7`, that both sides restate before any code changes. The grid lands on the
  node the **user** named and is never redirected to a child or a parent; the
  owner is reported, never substituted, because a grab-handle that moves a whole
  group lives at group level. A cell is a fraction of the named element, so a
  coordinate survives a reflow where a pixel offset does not; divisions are set
  per axis and `square` is one-shot, since recomputing on every reflow would
  silently change what a coordinate means. Reports the owner's layout mode and
  what it makes reachable rather than implying a diff that cannot work, and
  flags `@kolkrabbi/*` ownership at selection time. Dev-only by default
  (`enabled` is false when `NODE_ENV === 'production'`).

## 0.68.1: 2026-08-26

**CodeBlock wraps: as the code surface law always said it did.**
`06-code-surface.md` rules the Block `pre-wrap + overflow-x: auto`, and three
declarations agreed (`.kol-codeblock`, `customStyle`, `wrapLongLines`) (but
oneDark's `code[class*="language-"]` carries `whiteSpace: 'pre'`, and
react-syntax-highlighter spreads the theme's code style AFTER its own
`wrapLongLines` value, so the `<code>` computed `pre` and every long line
scrolled inside the frame instead (measured on `/stack/vcap` at 393: block
359 wide, content 465–759) CodeBlockMobileOverflow, kol-website 2026-08-25).
The override now states `pre-wrap` where it is decided. Visible on desktop
too: a line longer than the block wraps instead of scrolling, the ruled
behaviour, not a new one. Each line is also stamped `.kol-codeblock-line` so
kol-theme 0.50.2 can reserve the copy control's lane on the first line of a
chipless block.

## 0.68.0: 2026-08-15

**Every card and row on one ink ladder, one hover rule, one zoom rule.**

The ladder: three roles, and exactly one `emphasis` per block:

| role       | what it is                                        |
| ---------- | ------------------------------------------------- |
| `emphasis` | THE THING YOU CAME FOR: one per block, never two |
| `body`     | what identifies it: the title, the type          |
| `meta`     | metadata: the year, the count, the file size     |

Roles, never raw `fg-*` opacities or `oq-*` rungs: a role is the only thing
that survives a theme flip and a consumer's own palette.

Fixed by measuring all 12 ramps rather than reading them:

- **`print` had NO emphasis at all**: nothing in the block led. Its row also
  disagreed with `catalog` about its own type while rendering AS catalog.
- **`article` had three `body` fields competing**: the kicker and the read
  time are metadata, not a second body voice.
- **`typeface` had TWO full inks in both forms**: the specimen AND the name.
  The specimen is what you came to look at, so the name steps down.
- **The `work` drawer** stepped its own ladder on the inverse surface.

State:

- **The article ROW had no hover of any kind**: the only row in the family you
  could point at and get nothing back. It has no surface, so it takes the
  lightest step there is.
- **Rows zoom their thumbs** where the thumb IS the subject (article, work),
  never on a 48px file chip or a between-header with no media.
- `article` and `work` CARDS take no surface hover deliberately: article's
  media frame steps its border, and work's entire hover is the drawer rising.
- **Row thumbs fill the row's height**, width pinned to `--kol-row-thumb`.
  Pinning the width is what stops the runaway: an earlier cut freed it and let
  `aspect-ratio` fall back to the image's intrinsic size.

Verified in the browser across 6 rows and 18 cards: 0 without a state,
0 with more than one emphasis.

## 0.67.0: 2026-08-15

- **`ContentMedia` gains `fillHeight`**: size from the height, width follows
  the ratio. Every ROW wants this: a thumb sized off the row's own height keeps
  the row's rhythm.
- **`ContentRow` thumbs stretch**, for every variant (user ruling 2026-08-15).
- **A trailing `stack` left-aligns.** A column reads DOWN, so its labels need
  one left edge; right-aligned, `Client` / `Collection` / `Typeface` gave the
  column a ragged edge on the side the eye scans.

## 0.66.0: 2026-08-15

- **`Divider` vertical is CENTRED and sized to what it separates.** It
  hardcoded `self-stretch` ahead of `className`, so it always filled the flex
  line: a row whose height comes from 32px icon buttons gave a rule taller
  than the 18px type beside it, and any `self-*` a call site passed lost to the
  hardcoded one. Now `self-center` with an explicit `height` (16, overridable).
  Measured: 16px rule in a 32px row, 8/8, offset 0.
- `ContentFilters` strip rest returns to `oq-48` (hover `oq-64`): `oq-64` read
  as too present for an unselected item. The count moves with it.
- The title is `kol-helper-14` uppercase: it is part of the header STRIP, and
  helper is the single-line ramp that strip runs on. Ramp and casing stay
  separate props so a consumer with wrapping titles can take `kol-mono-14`
  without losing the casing.

## 0.65.0: 2026-08-15

- **`SearchInput`'s glyph waits for the collapse.** It remounted the instant
  `isOpen` flipped, putting a search icon inside a 200px pill that was still
  shrinking around it: the one frame of the animation that looks like a bug.
  It now lands at 520ms, just under the 600ms width transition, so it arrives
  with the pill rather than riding it down. Opening still hides it immediately:
  the field should take the space at once.
- **`ContentFilters`' title is `kol-mono-14`, uppercase.** Mono because the
  title is a NAME that can run long, and `kol-helper-*` is line-height-1 chrome
  carrying 500 weight and 0.06em tracking it should not inherit. Uppercase
  because it is still part of the header strip. Two knobs, set independently,
  which is why they are two props.

## 0.64.0: 2026-08-15

- **`ContentFilters`' glyph pair is 16-in-32**: the house's quiet-control
  pairing, which `.kol-copy-btn` had already settled: an 8px pad around a `sm`
  16px glyph gives a 32 box. A 20 glyph fills a 32 square far harder, which is
  why that row read too intense. The square stays `md`; only the glyph steps
  down, via `iconSize`.

**The rule this run established:** the square and the glyph are SEPARATE
decisions. They were welded to one `size` prop, so matching any shipped surface
required a wrong number somewhere: `/work` is 36/16, the filter row is 32/16,
the media control is 32/20. None of those is a ladder rung pair, and all three
are correct.

## 0.63.0: 2026-08-15

- **The count joins the strip it sits on**: `kol-helper-12 text-oq-48`, the
  same rung and rest ink as LIST/GRID. It wore `text-fg-64`: a translucent
  value on neither the active nor the rest rung, reading as a third state that
  means nothing. It is static information, so it takes rest.
- 24px between the count and the strip, was 16, at 16 they read as one run of
  text rather than a label beside a control.
- **The title goes back to SENTENCE CASE**, reversing the uppercase pass. The
  strips are chrome and wear caps; the title is a NAME, and names keep their
  own casing. The difference is the point.
- `SearchInput`'s trigger hover border softens `oq-16` → `oq-08`.

## 0.62.0: 2026-08-15

**`SearchInput` gains `iconSize` and `fieldHeight`: and both exist because the
DS could not otherwise reproduce a design it already ships.**

`/work`'s chrome (`WorkViewToggle`) is **36px boxes with 20px glyphs**
throughout: the toggle is `h-9`, the sliding pill is `h-9`, the close button is
`w-9 h-9`, every option icon is 20. That is not a rung pair the SOLO ladder can
express: `lg` is a 36 square but a **24** glyph.

- **`iconSize`**: px override for the glyph only, the square never moves with
  it. The same seam `IconFrame` has carried since the 2026-07-28 law.
- **`fieldHeight`**: the open field's height, defaulting to the square.
  `/work`'s pill is `h-9` open AND closed; 0.61.0 derived it as `square - 4`,
  which served `ContentFilters` (a field beside two bare glyphs read chunky at
  the full square) and silently made the `/work` pill 4px shorter than the
  toggle beside it. Deriving one surface's ruling into a shared default is how
  that happens.
- `ContentFilters` asks for `fieldHeight={28}` explicitly.

## 0.61.0: 2026-08-15

**`ContentFilters` header + `SearchInput`, ruled live.**

- **The count sits BESIDE LIST/GRID**, not stacked above it: one strip of
  chrome reading left to right.
- **`SearchInput`'s open field is a rung shorter than its trigger.** The square
  is the click target and it is invisible at rest, so the pill never had to
  inherit its height; at 32 it read as a chunky input beside two bare glyphs.
- **Escape and click-away close it.** Neither was wired: a field you can only
  close by emptying it and blurring is a trap. The listeners exist only while
  it is open.

- **The title matches RECENT/SAVED**: same rung, same casing, same tracking.
  It sits at the other end of the same row; a different treatment read as two
  unrelated things rather than one strip of chrome.
- **The rest ink was TOO DARK.** `fg-32` is a third of the ink and read as
  DISABLED rather than unselected: the same complaint `IconFrame`'s `nav`
  variant already settled. Rest is the ghost rung `oq-48`, active `oq-96`, both
  on the opaque tier.
- **The filter toggle never paints a container.** It was swapping to `primary`
  while the panel was open, putting a filled box in a row that has none and
  saying the same thing the open panel already says. `nav` always.
- **`SearchInput` drops its glyph once open.** The caret is the affordance;
  the magnifier was spending the widest part of the pill restating what the
  blinking cursor says, and pushing the query off its own left edge.

## 0.60.0: 2026-08-15

**`SearchInput` ran two type systems and two glyph systems inside one
component.** The chromed path typed on `kol-mono-*` while the expanding path
typed on `kol-helper-*`; the chromed path drew a FLAT 14px glyph at every size
(`{ sm: 14, md: 14 }`, a size table that does not size) while the expanding
path read the SOLO ladder. The same component rendered two different fields
depending on which branch you hit.

- **One type system**: the mono ramp. A search field holds a query that can
  wrap, and `kol-helper-*` is line-height-1 chrome.
- **Both glyph ladders, correctly split**: this component genuinely has both
  cases and they are the exact split `glyphLadders.js` exists for. **SOLO**
  (16/20/24) for the collapsed `expanding` trigger, a glyph alone in a pinned
  square. **ADJACENT** (14/16/18) for the leading glyph inside an open field,
  sitting in the input's line box beside the query. The old flat 14 was the
  ADJACENT sm rung frozen for both sizes: right ladder, no size.
- **The square follows `size`**: sm 28, md 32, lg 36. It hardcoded 36 (lg),
  so an expanding search sat beside a `kol-btn-md` filter at two different
  sizes.
- Ink moves to the opaque tier and the collapsed pill is bare: the fill
  belongs to the field, not the trigger.

Cuts in use after this: navbar (`ShellHeader`) md chromed, toolbar
(`RecordManager`) sm chromed at `w-56`, overlay (`ShellSearchOverlay`) bare,
`ContentFilters` expanding md.

## 0.59.0: 2026-08-15

**Header-row audit: every finding, not one at a time.**

- **Icons come off the translucent tier.** `SearchInput`'s glyph was
  `text-fg-80`; a translucent stroke stacks alpha where it self-overlaps, so
  the glyph muddied at its own joins while the opaque glyph beside it stayed
  clean. Icons take `oq-*` (user ruling 2026-08-15). Its hover border moves too.
- **The filter toggle is an `IconFrame`, not a `kol-btn` with its chrome
  cancelled inline.** It wore `kol-btn-md kol-btn-icon` and then removed the
  background, border and colour by inline style: the whole button paid for and
  thrown away, leaving the control with NO states while the search beside it
  had hover. It now rests at `nav` (oq-64) and goes `primary` while the panel
  is open, so the toggle finally shows that it is on.
- **`SearchInput`'s square follows the ladder and follows `size`.** It
  hardcoded 36, the LG square, so an expanding search sat beside a
  `kol-btn-md` filter at two different sizes. sm 28, md 32, lg 36, glyph
  moving with it.
- **One vertical rhythm** for the block: 12 header→divider, 12 divider→strip,
  24 strip→content. It was four independent literals (`mb-4`, `mb-4`, `pb-4`,
  `mt-8`) that spaced the divider equally from both sides, so it read as a
  free-floating line instead of the header's own baseline.

## 0.58.0: 2026-08-15

- **`SearchInput expanding` is BARE at rest.** The fill belongs to the field,
  not the trigger: `bg-fg-04` was unconditional, so a collapsed search rendered
  as a filled circle beside a bare filter glyph and the pair read as two
  different kinds of control. The fill now arrives with the field.
- Its glyph goes 16 → 20: a 36px trigger is the `md` square and takes the
  solo ladder's md rung, the same correction the header glyphs got.

## 0.57.1: 2026-08-15

- **LIST/GRID is visible again with filters closed.** 0.57.0 moved the strip
  below the divider into a row gated on `isExpanded`, so the only way to change
  the view was to open filters first: a state nobody would guess at. The row
  now renders whenever it has anything to show; the groups and the count stay
  tied to the panel, the strip does not.

## 0.57.0: 2026-08-15

**`ContentFilters` stops hand-rolling a search field.**

- The header search is now `SearchInput expanding`: the DS component, FULLY
  ROUND, the same pill the nav shelf serves. The organism had its own
  `rounded-sm` box with its own width animation, its own `<input>`, its own
  Escape and blur handling and its own focus ref: a second search field the DS
  could not see, in a different shape from every other surface. Open state stays
  in the organism because the filter row reads it; `SearchInput` takes it
  controlled.
- **`layoutPlacement`**: the two arrangements kol-monitor and kol-website each
  settled on, made interchangeable. `'below'` (default) puts RECENT/SAVED in the
  header and LIST/GRID under the divider beside the count, which is monitor's
  shape; `'header'` rides LIST/GRID in the header row instead. "N of N" is under
  the divider in both: it reports what the filters did, so it lives with them.

## 0.56.0: 2026-08-15

- **`ContentFilters` filter groups take `stack`.** A group either STACKS its
  values in its own narrow column or WRAPS them across the room it is given:
  both shapes are live on kol-website's `/work`, where a short closed set like
  Type reads as a column you scan down while ~45 tags must wrap or run off the
  page. One shape for both meant the short group ate a full row it did not
  need. Wrapping groups now take `flex-1`; the chip gap tightens 4 → 2.

## 0.55.0: 2026-08-15

**`ContentFilters` header row.**

- **The count and LIST/GRID move ABOVE the divider**, into the header row.
  This reverses the earlier "one row below the divider" cut, and settles the
  defect that cut was fighting for good: a strip cannot be pushed down the page
  by an expanding filter group if it is not in the same row as one. Below the
  divider now holds the filter GROUPS and nothing else.
- **"N of N" renders only while the filter panel is open.** Unfiltered it
  always read "12 of 12", a number that has never told anyone anything; it
  earns its place the moment a filter can change it.
- **Both header glyphs go from 16px to 20px**: they were on the `sm` rung
  inside `md` 32px boxes, which is the exact hand-transcription
  `hooks/glyphLadders.js` exists to stop. They read `glyphSize('md', true)` now
  instead of a literal.

## 0.54.0: 2026-08-15

- `ContentCollection` reads `--kol-gap-wall-grid` / `--kol-gap-wall-list`
  (kol-theme 0.47.0) instead of carrying 24 and 8 as JS literals. Passing a
  number still wins, for a consumer that genuinely differs from the house.

## 0.53.0: 2026-08-15

- **`ContentCollection`'s track minimum is PX, not rem** (user ruling
  2026-08-15). Default `min` 20rem → **320px**. A track width is a LAYOUT
  measure, not type: rem ties it to the root font-size, so a user bumping their
  browser text size silently re-counts the columns of every wall in the estate.

## 0.52.0: 2026-08-15

- **`ContentMedia` gains `zoom`**: hover-zoom on the artwork, on by default
  for the image-led variants (`print`, `article`, `work`) and off where the
  media is a diagram or a 48px thumb chip. `ContentRow` now carries `group` so
  a row's thumb can take it too.
- `ContentRow`'s divider moves to `.kol-row--divided` (kol-theme 0.46.0):
  it was being overridden by the row's own border-color shorthand and
  rendering white.

## 0.51.0: 2026-08-15

- `SearchInput` and `ContentFilters`' search box move onto kol-theme's
  `.kol-expand` / `.kol-expand-content` instead of hand-writing the same
  transition inline. No inline easing left in either.

## 0.50.0: 2026-08-15

- **`ContentCollection`'s list form is ONE full-width column.** 0.48.0 made it a
  multi-column wall of rows on the reading that "layout always wraps in a grid";
  the grid part was right and the rest was not. A list is one entry per line:
  kol-website's `/work` listing is exactly that, and so is every listing anyone
  has built. kol-monitor's `repeat(4, 1fr)` is a dense file-browser cut, now
  opt-in via `listMin` rather than the default.

## 0.49.0: 2026-08-15

- **`ContentCollection` gap defaults PER FORM**: grid 24, list 8, the values
  every shipped consumer re-typed as a ternary at its own call site. A single
  default meant that ternary survived the migration, which is half the
  duplication the component exists to remove. Pass `gap` only to differ.

## 0.48.0: 2026-08-15

**`ContentCollection`: both forms are grids, and neither forces a count.**

- `list` is no longer a flex column. It is the SAME wall with wider tracks
  (`listMin`, 30rem default), which is what every shipped consumer already
  did (`repeat(4, 1fr)` list / `repeat(6, 1fr)` grid). User call: _"layout
  always wraps the items in a grid, at least 99% of the time"_.
- `min` defaults to **20rem**, the card-wall law's minimum
  (`01-foundations/05-layout-systems.md`), up from an invented 12rem.
- The count still derives from the wall's own width via `auto-fill` +
  `minmax()`, never a fixed track count: _"the shell rails eat width that
  viewport breakpoints can't see, so a forced count compresses every card"_
  (user call 2026-08-09). The shipped `repeat(6, 1fr)` is that disease.

## 0.47.1: 2026-08-15

- `ContentText` drops the `['line', …]` render kind. `default.row` was its only
  caller and moved to a group when the date went below the title; its fixed
  96/80px trailing columns had already been dropped in favour of hugging
  content, so the branch rendered nothing anyone asked for.

## 0.47.0: 2026-08-15

**The five remaining card variants, ruled live and built.** `default` closed in
the previous wave; `catalog`, `print`, `article`, `work`, `typeface` were
reviewed against the SHIPPED components and the live pages they render on.

- **`ContentMedia`**: `fit` (cover | natural | compact, GridCard's previewFit
  under the family's name) and THREE separate edge treatments, because the
  shipped components use three: `frame` (tint + border, article's card media),
  `border` (border only, WorkListItem's thumb), `bg` (tint only, ListingCard's
  row thumb), plus `ring` (inset hairline OVER the artwork, print). They were
  one prop, which painted a tint on two components that never had one.
- **`ContentText`**: a `tags` slot, a `clamp` prop on the body, and a
  RECURSIVE renderer: an entry inside a line may itself be an entry, so
  `['stack', 'detail', 'date']` sits inside a `between`. typeface's row needed a
  two-line trailing column, which a flat slot list cannot express: it had been
  collapsing `classification` and `year` into one slot and losing a value.
  In a `between`, the leading part flexes and the trailing one hugs.
- **`ContentCard`**: a `drawer` layout for `work`: image-only at rest, an
  opaque inverse plate revealed on hover, absolute so it never reflows a shelf,
  and permanently visible where there is no hover. `typeface` takes a fixed
  500px height rather than a ratio: a ratio re-crops a specimen at every
  column width.
- **THE ROOT FOLLOWS THE AFFORDANCE, family-wide**: `href` renders a real
  `<a>` with `onNavigate` as the SPA seam; `onClick` alone keeps the semantic
  element but gains `role="button"`, `tabIndex` and Enter/Space. Every shipped
  variant was a click handler on a div: unfocusable, absent from a screen
  reader's link list, dead to middle-click.
- **Hover is a real state**: per-variant steps published as
  `--kol-content-hover-bg` / `--kol-content-hover-border`. Rest colours moved
  from inline styles onto custom properties, because an inline `background` or
  `borderColor` outranks any class and the hover rules could never win. No card
  or row hover had ever fired.
- **Responsive row/plate steps** via `--kol-row-*-md` / `--kol-plate-pad-md`,
  swapped by one media query at the ruled `md` rung.
- `work`'s row is `justify-between` and `self-stretch`, so its big line sits on
  the floor level with the thumb: `h-full` cannot do this against a box that
  carries only `min-height`.

## 0.46.0: 2026-08-15

**The content-card system**: six components, built to the live-review rulings
(`docs/documentation/03-components/06-content-card-system.md` §3).

- **`ContentText`**: the ruled type ramp per variant (`default`, `catalog`,
  `print`, `article`, `work`, `typeface`) and form (card/row). Title is the
  only slot that steps between forms, size only, one family; every slot's
  class is a prop seam (TG-font consumers swap the class, defaults render the
  ruled values).
- **`ContentMedia`**: the media slot; ratio is the only knob, no children →
  `AssetPlaceholder` at the same ratio.
- **`ContentCard` / `ContentRow`**: the two forms, one box each. Card padding
  steps by `size` via the new `--kol-pad-card-*` tokens; row Y padding is a
  prop (was hardcoded in MediaRow).
- **`ContentItem`**: the `layout === 'list' ? row : card` switch the estate
  hand-wrote nine times, as one prop.
- **`ContentCollection`**: the grid/list container; owns the enter stagger on
  the house curve. Form switch re-mounts (no FLIP yet).

Needs `kol-theme` ≥ 0.43.0 (`--kol-pad-card-*`, `--kol-ease-house`,
`.kol-sans-display-03`, `.kol-collection-item`). Not published with this entry.

**Also in this version: the kol-fxr ticket batch** (separate work riding the
same unpublished bump):

- **`Section` gains `divided`**: the between-siblings hairline every inspector
  consumer was retyping locally. The rule lives on the adjacent pair, so the
  first section in a stack never carries a stray top border and no consumer
  needs `:not(:first-child)`. Filed as `InspectorSectionRhythm`; kol-fxr's
  `.kol-params-section` hook class dies on adopt.

  The ticket's second ask, a `density` prop, was **not** built: the consumer's
  local override is `gap: 0.5rem`, which is exactly Section's shipped `gap-2`,
  a no-op, so there is no second density to name until a real one appears.

- **`usePlaceholders()` + `<EmptyState gated>`**: one app-wide switch for
  placeholder / empty-state prose, defaulting **off**. Filed as
  `GatedEmptyState`, whose ruling is that the app should not narrate itself at
  a user who already knows what a surface does.

  The suppression is CSS (`.kol-placeholder`, kol-theme ≥ 0.43.0), not a render
  branch, so it covers a consumer's **own** prose the moment they add the
  class, not only `EmptyState`. `gated` is opt-in rather than the default
  because flipping it would silently blank every surface already shipping an
  `EmptyState`.

  The DS owns the preference and its persistence; **the consumer owns the
  keybind**. A design system that grabs a global key collides with every app
  that already used it: kol-fxr's own `H` is already `toggle-visibility` in
  its editor keymap, which is exactly that collision.

## 0.45.1: 2026-08-15

`ContentFilters`: two look corrections on the user's verdict, seen rendering.

- **Header title down a step**, `kol-helper-16` → `kol-helper-14`. It was the
  only 16 on that row and read oversized beside the count and the RECENT/SAVED
  strip; 14 puts it in the row's own family.
- **Filter values are the grey filled chip**, `variant="secondary"` →
  `"primary"`. 0.45.0's outlined chip was the wrong read: `primary` is the
  16%-wash chip the surface wants, now declared rather than fallen through to.

## 0.45.0: 2026-08-15

`ContentFilters`: three regressions from kol-monitor's live QA, all fixed by
diffing against monitor's ORIGINAL (`_tmp/2026-08-15-shell-adoption/`) instead of
reasoning from a description. ⚠️ **BREAKING (visual default flip).**

- **Group label uppercases in the component.** Consumers pass natural case
  ('Tags', 'Category'); the component transforms. Same justification `.kol-tag`
  already carries for values: the label is chrome, not authored copy, so there
  is no call site to author the casing at. Widens the no-`text-transform` law's
  documented exception by one element.
- **RECENT / SAVED is the same strip as LIST / GRID**, not `ViewToggle`: inline
  spans, `kol-helper-14`, uppercase + 1px tracking, `text-fg-96` active /
  `text-fg-32` rest. Monitor's original imports `ViewToggle` and never renders it
  for this. This replaces the filled-chip reading of the 2026-07-28 ruling **on
  this surface**, MediaLibrary, foundry and kol-website's typeface grid change
  with it, which is the intent: one look everywhere.
- **Filter/search icons back to `size={16}`**: 0.44.x shipped 20, visibly wrong
  beside the header type.

## 0.44.2: 2026-08-15

`ContentFilters`: the filter row's real ink, read off the RENDER instead of a
default. 0.44.0/0.44.1 both got this wrong because the retired fork's defaults
were never what anyone looked at: kol-monitor overrode them at every call site.

- Category label (TAGS, TYPES, …) → `text-fg-96`, the same full opacity a
  selected layout item wears. Shipped as `fg-48` then `fg-32`; both wrong.
- Filter value ink → rest `text-fg-48`, selected `text-fg-96`, over the outlined
  `secondary` chip.

## 0.44.1: 2026-08-15

- `ContentFilters`: the group label (TAGS, TYPES, …) wears the layout strip's
  exact text treatment: `kol-helper-12` at 1px tracking, `text-fg-32`. 0.44.0
  shipped it untracked at `text-fg-48`, which was a relayed opinion rather than
  the user's ruling: the label and the LIST/GRID items read as one family.

## 0.44.0: 2026-08-15

**`ContentFilters` is the one filter organism again**, and it renders the layout
four kol-shell publishes spent the day converging on. ⚠️ **BREAKING (visual
default flip)**: existing consumers get the new layout on bump; no prop opts out.

`@kolkrabbi/kol-shell` 0.1.0 recreated this component without checking that it
already existed here, and every ruling from the day's QA was applied to that
duplicate. The rulings are real; the duplicate is retired (kol-shell 0.3.0).

- **The filter value is a `Tag` again: properly.** Three defects, all working
  around the atom rather than using it: `variant="default"` is not a declared
  variant, so `VARIANTS[v] ?? primary` silently rendered the FILLED chip where an
  outlined one was wanted (now `secondary`); the active state was hand-rolled with
  `border-fg-*` classes beside the atom's own `active` prop; and the click handler
  sat on a wrapper `<div>`, so `Tag` rendered a `<span>` and the interactive chip
  was not interactive. Casing comes from `.kol-tag`, the tier's one documented
  exception to the no-`text-transform` law, so consumers must NOT uppercase
  filter values themselves.
- **One row below the divider.** Filter groups are left-aligned columns, label
  above values, visible only while the filter toggle is open; the layout strip is
  right-aligned and ALWAYS visible. `items-start` pins the strip to the label row.
  It previously rendered in its own row _after_ the filter block, so expanding a
  group pushed it down the page: the defect that started the whole ticket.
- **`iconComponent`**: icon seam, the one genuine addition the fork had that this
  did not. Defaults to the DS `Icon`; needs `filter` + `search`.

`layoutOptions`, `defaultLayout`, `headerActions`, `showCountOnlyWhenFiltering`
and `searchKeys` were already here and did not need folding in.

> **Gap:** 0.6.0 → 0.38.0 shipped without entries (that history lives in the repo's
> session logs). Resumed 2026-08-14, from here every publish adds an entry, and
> breaking or global-surface changes (token renames, default flips, new bare-element
> rules) are flagged **BREAKING**.

## 0.43.0

### Minor Changes

- **`AudioPlayer`**: the interactive audio atom. Audio was the one media kind
  the design system had nothing for, so every consumer hand-rolled a bare
  `<audio controls>` and inherited whatever the browser painted. The MediaLibrary
  widening (0.39.0) made audio objects _arrive_, 116 sound files in
  `kol-vault-media` alone, and left minting the component as the open taxonomy
  call. It is an **atom**, beside `HlsVideo`.

  One native `<audio>` plus an optional label; no waveform, no scrubber of our
  own, no playlist, and no `compact` variant built speculatively. Layout is the
  call site's: the consumer source's `p-8`, `w-[420px]` and centring were all
  call-site concerns and none are baked in.

  **Read the HlsVideo contrast before touching either.** Same tier, same shape,
  **inverted intent**: HlsVideo is deliberately inert (`pointer-events: none`,
  `controls={false}`, the full hardening set) because it is decorative; this one
  exists to be operated, so none of that hardening crossed over and `controls`
  is not a prop. The native strip is UA-painted and not themeable past
  `color-scheme`: a branded transport would be a separate `AudioTransport`
  molecule built on this atom, not a variant of it.

## 0.42.0

### Minor Changes

- **`FeatureSplit` grew the section anatomy: the `SectionSplit` brief, answered
  without a second component.** The brief asked for a new `SectionSplit` (media
  slot beside kicker / heading / body / actions, with a flip) and named eleven
  hand-built kol-website sections as evidence. That anatomy already shipped here
  as `FeatureSplit`, and building a twin beside it would have been exactly the
  duplication the brief exists to end. Three additions instead:

  - **`flip`**: media first, text second. Implemented with `order`, not
    `flex-row-reverse`: the grid collapses to ONE column below 901px, where DOM
    order decides the stack, so a row reversal would have flipped the wide
    layout and left the narrow one still text-first.
  - **`titleSize`**: which type ROLE the heading wears: the `pull` default, or
    any `display-01…03` / `heading-01…05` rung.
  - **`mediaAspect`** (default `4/5`) and **`mediaHover`**: the zoom, matching
    CardFeatureItem's exactly (kol-theme 0.42.0).

  **The brief's named "core design question", how per-site type classes thread
  through the text contract, is answered: they don't.** A consumer picks a role
  and the component emits exactly one type class. Threading `kol-sans-heading-01`
  in alongside `.kol-feature-split-pull` would put two equal-specificity rules on
  one element and let sheet load order pick the winner: the failure ARCHITECTURE
  §5 records, and the 2026-07-30 law that a component's type lives in its own
  rule. The `*ClassName` seams stay, for layout.

  The text-only degenerate case (the /CONNECT band) already worked: `media` is
  optional and the column simply does not render.

## 0.41.0

### Minor Changes

- **`FeaturedCarousel` reconciled with kol-website's fork** (231L there vs 259L
  here, 458 diff lines). They were never a fork: **two different engines.** The
  fork ran framer-motion `AnimatePresence` over an index, which means it had **no
  drag at all**; this one runs embla. So the canon call went to the engine here,
  and with it the `{ media }` descriptor, `OverlayGlassPanel`, and the autoplay
  progress ring. Five capabilities crossed the other way:

  - **`children`**: a static overlay pinned over the stage that does _not_
    travel with the slides.
  - **`fullWidth`**: drop the section's own vertical padding.
  - **`rounded`**: turn the frame border and radius off.
  - **`showTitle` / `showDescription` / `showCta`**: visibility toggles, global
    with per-item override, beside the existing per-item class overrides
    (`descriptionClassName` added for symmetry).
  - **`subtitle`**: the small line between title and description.
  - **`navPosition='header'`**: prev/next in the header row beside the counter
    instead of under the viewport.

  **Deliberately not carried:** the foundry title coupling (a size ramp keyed on
  the literal strings `'Málrómur'` / `'Tröllatunga'`, plus a per-typeface inline
  `fontFamily`), `kol-label-mono-xs` (a deleted legacy family), and the hidden
  block that eagerly preloaded _every_ slide image: embla plus `loading="eager"`
  on the visible slide covers that without fetching a whole gallery up front.

- **`EmblaNav`**: THE prev/next pair, exported. Three components hand-wrote the
  same `.kol-embla-btn border border-fg-16 …` string with their own aria labels,
  and two of them used the literal text glyphs `‹` and `›` **as arrows, in a
  design system that ships a chevron icon set**. That is exactly why the
  consumer built its own `CarouselNavigation`: it wanted real icons. The markup
  is one component now, used by `Carousel` and `FeaturedCarousel`; `MediaViewer`
  keeps its own chips deliberately (absolutely positioned over an inverse-tier
  scrim: a different control). Pairs with kol-framework 0.20.1.

## 0.40.0

### Minor Changes

- **`Avatar` takes a photo.** `src` (plus `alt`) renders an image at the atom's
  own size geometry; without it, nothing changes: the initials disc as before.
  A broken `src` falls back to the initial rather than a torn-image glyph.

  Found by the ArticleHeader reconciliation: kol-website's local twin
  hand-rolled `<img className="w-12 h-12 rounded-full object-cover">` beside a
  grey-circle fallback, because the atom did initials only. Fixed in the atom
  rather than in the consumer of the week: a caller writing its own `w-`/`h-`
  pair is how a fifth avatar size gets invented. The atom still resolves no
  URLs; the consumer hands over a resolved src.

## 0.39.0

### Minor Changes

- **MediaLibrary: `accept` widens instead of gating. BREAKING (default flip).**
  `accept='all'` (the default, and what every browsing consumer passes) used to
  mean "images OR videos". Measured against the live 3443-object `kolkrabbi`
  bucket it discarded 80 HLS playlists, 135 text/data files, 1 code file and 116
  audio objects before anything downstream could see them. `'all'` now means
  everything; a single kind still filters to that kind; and `accept` additionally
  accepts an allow-list (`accept={['image','video']}`) which is what a picker
  wants. **A page that relied on the old default now lists non-media objects;
  pass `['image','video']` to keep the previous behaviour.**

  Four rules come with it, each measured on that bucket by kol-r2b2 before filing:

  - **Kind by extension, not content type.** B2 and R2 return
    `application/octet-stream` for `.json`, `.pgn`, `.m3u8` and `.woff2`, so the
    header cannot be the primary signal. Kinds: image, video, audio, text,
    code, playlist, font, archive, system, other.
  - **Resolution sets collapse.** `name-566/-1132/-1700/-2840.jpg` is one picture
    in four widths: 604 files became 197 cards, and the tile now loads the
    smallest variant (27 KB, not 718 KB) while download and Copy URL hand over
    the largest. Guards: images only, width ≥ 100, sets of ≥2.
  - **HLS segments fold per folder.** 2012 `segment_NNN.ts` files read as 2012
    videos; the real count on that bucket is 39. Each stream is one row carrying
    its segment count and total bytes.
  - **System files are hidden with a count.** 118 `.DS_Store` / `.bzEmpty`
    objects leave the grid, and the path bar says how many: hidden, never
    silently dropped.

  Also: video tiles use a sibling `<name>.png` as the real poster where one
  exists, so `preload="none"` still paints a frame instead of fetching the video
  to show frame one; non-paintable kinds get a kind glyph rather than an `<img>`
  pointed at a `.json`; the Kind filter group is derived from what the bucket
  actually holds instead of a hard-coded image/video/folder list; and the
  lightbox pages only image/video, indexed against that list (a search that
  narrowed the grid used to open the wrong file).

### Patch Changes

- **`"sideEffects": false`** added to the manifest. Without it bundlers must
  assume every module in the barrel has import side effects and none can be
  dropped: kol-shell 0.1.0's internal barrel imports took kol-monitor's main
  chunk from 1.09 MB to 6.7 MB (vite 8 production build, measured). Verified
  truthful, no module in `src/` imports CSS or otherwise runs on import; theme
  and framework already declare the same field. kol-monitor carries this as a
  pnpm patch today and can drop it.

## 0.6.0

### Minor Changes

- 8b4c850: Chrome law: every control references the Button, two variants (primary; outline = always secondary), button size scale (26/32/40). Old variant names are aliased, nothing breaks.

  - **Dropdown**: trigger now emits `kol-btn kol-btn-{primary|outline} kol-btn-{size}` (fills/hover/active/focus come from the button rules; inline-style chrome removed per the theme-CSS rule). Open state is fused: primary panel continues the trigger fill (no border, no gap, hairline divider inside), outline panel carries the trigger's border. Big per-size radii (14/22/24) replaced by `--kol-radius-sm`; type pairing corrected to mono 12/14/16; chevron sizes aligned to button icon sizes. Variant aliases: `default`→primary, `subtle`→primary, `minimal`→outline.
  - **Input**: `ghost` folds into `outline` (alias kept): one secondary treatment. `.kol-control--ghost` CSS retained but deprecated.
  - **Textarea**: resize is real now: the `resize-grip` icon (kol-icon-set-v1) is the actual drag handle (JS corner drag, both axes, min 120×40). Native `resize` stays off: Firefox's built-in grip can't be hidden any other way, so this is the only route to one identical grip in every browser. Previously a decorative icon sat over `resize: none`: an affordance that didn't exist.
  - **Input/control**: `.kol-control--outline` border moves `fg-16` → `oq-16` (opaque), matching the button outline.
  - **ToggleSwitch**: rewritten: **bare by default** (label + track, no box); `primary`/`outline` shell variants at exact button geometry; new `size` prop (sm/md/lg) scales shell and track; on-state = inverted ink (matches `.kol-btn-pressed`); focus ring added; the auto-uppercase label removed (no-auto-casing rule). Aliases: `plain`→bare, `default`→outline.

### Patch Changes

- 8b4c850: Button `selected` now renders. It emitted `.kol-btn-selected`, a class no CSS ever defined, so the prop was a visual no-op: every call site (tool-palette active tool, current tab, select-mode toggle) got no feedback. `selected` is now a legacy alias of `pressed`: both resolve to one toggle-on flag that drops `kol-btn-quiet` and renders through the existing `.kol-btn-pressed` fill (solid inverted ink). Dead `.kol-btn-selected` emission removed; `aria-pressed` output unchanged.
- 8b4c850: Slider collapsed to one bare row, the `minimal` look is now the only slider. The component mapped `variant="minimal"` (the dominant real usage) to `.control-slider-minimal`, a class no CSS defined, so those call sites rendered with no container layout and leaned on their parent to compensate. The `variant` prop is gone; every Slider now resolves to the bare `.control-slider` inline row (label, track, editable readout) and finally gets its intended layout. Bordered `default` and chip `subtle` variants removed. Passing a `variant` is a harmless no-op for back-compat.
- Updated dependencies [8b4c850]
  - @kolkrabbi/kol-icons@0.5.0

## 0.5.0

### Minor Changes

- d194686: `SegmentedToggle` sizes now mirror `Button` exactly. Each size shares the matching `.kol-btn-{sm,md,lg}` cell padding and mono type, so a segmented strip lines up with a Button of the same size:

  - `sm`: 26px, mono-12 (was 16px with no type, the old icon-only variant)
  - `md`: 32px, mono-14 (was 26px, mono-12, the wrong-looking text)
  - `lg`: 40px, mono-16 (new)

  The fixed-height model is replaced by padding-driven height in kol-theme (`.kol-seg` hugs content; `.kol-seg--sm/--lg` set cell padding). Existing `sm`/`md` consumers will see the taller, correctly-typed sizes.

## 0.4.1

### Patch Changes

- 8448e47: Renamed the icon package `@kolkrabbi/kol-loader` → `@kolkrabbi/kol-icons`. The name now describes the domain (icons) rather than the load mechanism, matching the `theme`/`component`/`framework` convention. The public API is unchanged (`Icon`, `ICONS`, `ICON_ENTRIES`, `SOLID_ICON_ENTRIES`, `ICON_INDEX`, `ALL_ICONS`, `hasIcon`, `getCategory`).

  Consumers must update the import specifier and the Tailwind `@source` glob to `@kolkrabbi/kol-icons`. `component` and `framework` retarget their internal dependency to the new name (patch).

- Updated dependencies [8448e47]
- Updated dependencies [8448e47]
- Updated dependencies [8448e47]
- Updated dependencies [8448e47]
- Updated dependencies [8448e47]
  - @kolkrabbi/kol-icons@0.4.0

## 0.4.0

### Minor Changes

- 1394844: Merge QuantityStepper into QuantityInput (taxonomy audit, Phase 4). The two were near-identical (same responsive sizing, same `(value) => onChange` contract) and differed only in button layout. QuantityInput gains a `controls` prop:

  - `controls="chevron"` (default): the existing look; value + a stacked up/down chevron pair. Existing QuantityInput call-sites are unaffected.
  - `controls="split"`: the former QuantityStepper: a `− value +` pill.

  **Breaking (0.x):** the `QuantityStepper` export is removed: replace `<QuantityStepper … />` with `<QuantityInput controls="split" … />`. There were no non-demo consumers.

### Patch Changes

- 1394844: MenuPopover cleanup, remove dead duplicate code. `MenuPopover.jsx` had shadowed a second `MenuItem` (a row) and a `MenuDivider` that were never barrel-exported (dead: no consumer could import them, and the barrel's `MenuItem` comes from `MenuItem.jsx`). Deleted both. `MenuPopover` remains a deprecated alias of `MenuItem`: compose its rows with the exported `MenuDropdownItem` / `MenuDropdownDivider` / `MenuDropdownNest`. No public API change; the alias is removed at the next major.

## 0.3.0

### Minor Changes

- d3b4398: Monorepo-batch P0, shared primitives: `EmptyState`, `OverlayGlassPanel`, `Figure` atoms; `MediaViewer` organism (the one fullscreen paged viewer, composed on FullscreenOverlay); hooks `usePrefersReducedMotion` (DS-wide motion gate) and `useTilt` (the one tilt hook); `resolveCssVar`/`resolveCssColor`/`isLight` color utils. New peer deps on kol-component: `framer-motion`, `gsap`, `hls.js`. Theme: Figure caption chrome (`kol-prose-figure`, `kol-caption-*`).
- d3b4398: Monorepo-batch P1, clean singles: atoms `AssetGrid`, `CurveOverlay`, `DocsToc`, `HlsVideo`, `PriceDisplay` (fixes the source's ignored-currency bug), `ProsePreview`, `RotaryDial`, `TypeSample`, `TypeSpecCard`; molecules `ShapeDropdown`, `SpecList`, `TabsRow`; organisms `ErrorBoundary`, `FeatureSplit`. Button gains additive `iconComponent` (icon-registry seam) and `pressed` (aria-pressed toggle) props. Theme: `.kol-btn-pressed`, type-kit sample/spec chrome, `.kol-feature-split-*`.
- d3b4398: Monorepo-batch P2, shell set + framework reconciles: new `SearchInput` atom, `ShellDrawer` + `ShellSearchOverlay` molecules, `ShellHeader` framework chrome. Additive merges into existing framework components: `PortalFooter` (brand/columns/socials/note slots), `AppShell` (header/footer slots + `ShellTocContext`/`ShellTocCollapsedContext` + xl TOC rail), `SideNav` (onNavigate/controlled-collapse/collapsibleSections/isActive seams). `PageSection` verified already-equivalent, no change.
- d3b4398: Monorepo-batch P3, layout/marketing organisms: `FullBleedHero` (hero-family base; StudioHero folded in as the video capability), `FramedMediaBand`, `CardFeatureItem` + `FeaturesCardSection`, `CtaGlobal`, `NewsletterBand`, `BentoCard` (useTilt + media sniffer), `FeaturedCarousel`.
- d3b4398: Monorepo-batch P4, effects (all prefers-reduced-motion gated): `TiltCard`, `AnimatedTitle` (gsap ScrollTrigger), `TextPressure` (variable-font), `AsciiCursor`, `ColorLoader` + `LoaderOverlay`.
- d3b4398: Monorepo-batch P5 (color kit: `SpectrumControls` (HSV picker family) HueStrip/SBSquare/WheelTriangle + composed, useId'd SVG ids), `SwatchControls` (+ EyeDropper), `ColorInputRow` (merges ColorField + SwatchRow), `ColorRamp` (merges Ramp), `SpectrumGrid`. All color-doc widgets share the `resolveCssVar`/`isLight` utils.
- d3b4398: Monorepo-batch P6–P10, five full-apparatus SETS + their member components (each set is a live page under `/sets/*` in the showcase):

  - **P6 stack (blog/CMS):** `ArticleCard` (default/hero/mini, 6 dupes → 1), `ArticleHeader`, `ImageBlock` + `VideoBlock` (on the Figure atom), `PortableTextRenderer`, `StackHero` (on FullBleedHero).
  - **P7 work (portfolio):** `WorkCard` (on TiltCard), `WorkListItem`, `WorkViewToggle`, `GalleryCarousel` (Carousel + MediaViewer), `ParallaxShelf`.
  - **P8 prints (store):** `ProductDetailLayout` (slot skeleton), `DiagonalMarqueeRiver`, `ScrollDriftGallery` (gsap, reduced-motion gated).
  - **P9 foundry (type specimen):** isolated under the new `@kolkrabbi/kol-component/foundry` subpath: `SpecimenSectionHeader`, `GlyphMetricsGrid` (opentype.js metrics), `VariableFontSection`, `TypefaceHero`, `TypefaceStyleSection`, `FontPreviewSection`, `FoundryCharacterSets` + `useAxisAnimation` hook. `opentype.js` added as an optional peer dep.
  - **P10 editor:** `Canvas` (1080-virtual coordinate contract), `SelectionOverlay`, `EditorShell`, `AlignmentGrid`.

## 0.2.0

### Minor Changes

- fa8ce05: New `CopyButton` atom, the copy-to-clipboard chip (clipboard icon + Copy/Copied swap, 1.8s reset, silent on blocked clipboard) extracted from CodeBlock's inline button so it's a logged atom before being lifted into composites. `CodeBlock` now nests it. Chip look lives in kol-theme (`.kol-copy-btn`); kol-framework's `.kol-codeblock-copy` slims to positioning only. Props: `text` (string or thunk), `label` (false = icon-only).
- c750436: Graphic: move the ~4.8 MB of raw illustration SVGs (several wrap embedded base64 rasters) behind a single dynamic `import()` (`graphicData.js`), the same entry-chunk fix as kol-icons's Icon. The consumer's entry chunk no longer carries the graphic payload; it streams as its own async chunk. `GRAPHICS` (inventory) is now built from a keys-only glob and stays synchronous. Removes the dead `GRAPHIC_RAW` export (zero consumers; it forced the eager inline). On a cold first paint a graphic may render as a same-sized empty box for a frame.
- c750436: New molecules `MediaCard` + `MediaRow`, the grid tile and list row for one media object (recreated from kol-media-admin's lobby specs, same slot contract: thumb / name / actions + select mode with shift-range `onSelect`). Both share a passive `SelectIndicator` (deliberately not ToggleCheckbox: the card/row is the click target; a nested real checkbox double-fires). MediaRow column widths exposed as `dateWidth` / `sizeWidth` props.
- fa8ce05: Add `defaultOpen` to the open-state components, `Dropdown`, `DropdownTagFilter`, `MenuItem`, `MenuPopover`. Non-breaking; seeds the internal open state so panels can render expanded (docs previews, restored UI state).
- fa8ce05: Menu-family unification, step 1: `MenuPopover` is now a deprecated alias of `MenuItem`, the two triggers had identical APIs and duplicate implementations (hand-rolled fixed positioning vs floating-ui). One implementation remains (floating-ui: portal, auto-flip, scroll-tracking, focus management). Existing `MenuPopover` call-sites keep working; note the trigger now renders MenuItem's chrome (chevron) and the panel is portal-rendered. Migrate imports to `MenuItem`; the alias goes away in the next major.
- fa8ce05: `SegmentedToggle` renders its real chrome again in every consumer. The container/cell look moved out of Tailwind utility classes (which never generate from package sources: consumers saw jammed labels with no border) into `.kol-seg` / `.kol-seg-cell` in kol-theme's molecule CSS, including padded cells. A11y upgrade rides along: `radiogroup`/`radio` semantics with a roving tabindex, ←→/↑↓ arrow-key selection, and a `:focus-visible` outline; new optional `ariaLabel` prop names the group. `aria-pressed` is replaced by `aria-checked`.
- c750436: ViewToggle: new `iconVariant` prop ('stroke' default), picks the icon cut for `variant="icon"`; solid glyphs read better at the toggle's 14px size.

### Patch Changes

- fa8ce05: `Input` is now controlled only when a `value` prop is passed. Previously every Input rendered controlled with `value ?? ''`: a prop-less usage (e.g. a search stub) froze on typing and fired React's value-without-onChange warning. Prop-less Inputs are now uncontrolled; controlled Inputs without an `onChange` render `readOnly` (deliberate display-only). Also fixes `Button` icon alignment: `iconLeft`/`iconRight` glyphs now render directly as flex items, the old wrapper spans (with -2px optical margins) sat glyphs on the span baseline instead of centering them against the label (fix ported from kol-client).
- fa8ce05: Internal taxonomy restructure, public exports unchanged. The `primitives` folder is dissolved (it was never part of the atomic system) and every component now sits in the tier the placement rules give it (docs/taxonomy/01-component-placement.md): Badge/Pill/Tag/Section/SectionLabel/SegmentedToggle/ToggleBracket/ViewToggle/LabeledControl/DropdownTagFilter/QuantityInput/QuantityStepper/Popover/AssetPlaceholder/ExitPreview/FullscreenOverlay → atoms; Slider/ColorSwatch/CodeBlock/Image/Accordion → molecules; Carousel/ContentFilters → organisms. Deep imports of source paths would break, but the package only supports root imports. `scripts/validate-taxonomy.mjs` now enforces the closed folder set, downward-only imports, and the molecule test.
- fa8ce05: Type-conformance sweep: freestyle Tailwind text sizing replaced with kol type classes throughout component source (rule: helper scale for single-line chrome, line-height-bearing sets for anything that wraps, see docs/typography/01-type-classes.md). Avatar initials now ride the helper scale (`xl` drops 30→20px, the largest helper stop); ToggleCheckbox/ToggleSwitch hints → `kol-helper-10`; Accordion chevron → `kol-helper-16`; SideNav collapse glyph → `kol-helper-14`; AssetPlaceholder note → `kol-helper-12`, its wrappable label → `kol-mono-12`.
- Updated dependencies [c750436]
- Updated dependencies [c750436]
- Updated dependencies [fa8ce05]
- Updated dependencies [c750436]
  - @kolkrabbi/kol-icons@0.3.0

## 0.1.2

### Patch Changes

- Updated dependencies [de4c33f]
  - @kolkrabbi/kol-icons@0.2.0

## 0.1.1

### Patch Changes

- fcfa14c: Fix `repository.url` to `github.com/Tor-Grimsson/kol-ds` (and the component README usage link). Corrects the npm "Repository" link that pointed at a nonexistent repo in 0.1.0.
- Updated dependencies [fcfa14c]
  - @kolkrabbi/kol-icons@0.1.1
