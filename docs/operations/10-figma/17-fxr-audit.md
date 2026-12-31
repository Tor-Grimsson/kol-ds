---
title: Audit of fxr's UI
type: reference
status: active
created: 2026-12-31
updated: 2026-12-31
description: The UI that kol-fxr draws itself
aliases:
  - fxr audit
  - hand-made UI in fxr
covers:
  - each piece of UI written in kol-fxr, by screen
  - whether KOL has the part already, or lacks it
sources:
  - .kol/llm-context/plan-2026-12-31-one-window-one-output.md
  - kol-fxr src, read 2026-12-31
tags:
  - domain/components
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[16-design-tools|Design tools list]]"
---

# fxr UI audit

KOL owns the UI. kol-fxr should hand in data and callbacks only. This is every piece it draws or arranges itself, read from its code on 2026-12-31. Nothing has moved: he reads this first.

## Totals

| Where | Files read | Pieces | Use the KOL part | KOL lacks it |
|---|---|---|---|---|
| The editor, Labs, Home and the phone (`src/editor`) | 76 | 158 | 59 | 99 |
| The type lab, and Generate and Tune (`src/typelab`, `src/tune`) | 21 | 87 | 23 | 64 |
| FX, Morfx, Decks, the landing and the rest | 16 | 49 | 28 | 21 |
| **All** | **113** | **294** | **110** | **184** |

"KOL lacks it" has three kinds: KOL has no such part; KOL has it but keeps it inside a bigger part and does not export it; KOL leaves an empty place and asks the app to draw it.

The drawing engine's own output is not UI and is not listed.

## Pictures

25 pictures, 1600 wide, dark, 130 pieces outlined in pink with a number. They are in `_local/screenshots/`, `1160` to `1184`. A piece that shows only in one state is listed under Pieces not outlined.

25 pictures, 1600 by 1000, dark, taken from the app on port 5165, signed out. Pink outlines and number tags are drawn on top; nothing in the app was changed. Files are paths in kol-fxr. "First one marked" means the piece repeats and only one is outlined.

### Things to know

- The Type lab would not open on the running server: it answers an error for the `spiro` package (504, outdated dependency). For the pictures the browser was handed that package directly. In a normal browser the Type lab stays empty, most likely until the dev server is restarted.
- The Tuner has no screen of its own: `#/tune` goes to Home, filtered on LYR. Its pieces are in the Tune and Generate pictures.
- `#/randomiser` opens Labs on a wide screen. Picture 1171 uses `/?start=1#/randomiser`, which shows the real Randomiser screen.
- A new Type file has empty letters, so the Type lab pictures use the Library's Arc Sans.

### 1160: Landing, with the demo it starts

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1160-fxr-landing-demo.png`

| No. | Piece | File |
|---|---|---|
| 1 | Frame that stacks the demo bar over the whole app | `src/landing/Landing.jsx` |

### 1161: Home

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1161-fxr-home.png`

| No. | Piece | File |
|---|---|---|
| 1 | Row of round Create buttons, each with a kind picture, and More | `src/editor/pages/Home.jsx` |

### 1162: Library, one file's page

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1162-fxr-library-file.png`

| No. | Piece | File |
|---|---|---|
| 1 | Picture of the file on its page | `src/editor/library/LibraryFile.jsx` |

### 1163: Media

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1163-fxr-media.png`

| No. | Piece | File |
|---|---|---|
| 1 | Whole app layout: switcher beside the screen | `src/editor/KolboxView.jsx` |

### 1164: Editor, a text layer being typed in, inside a frame

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1164-fxr-editor-text.png`

| No. | Piece | File |
|---|---|---|
| 1 | File name row at the head of the left rail | `src/editor/pages/Editor.jsx` |
| 2 | Layers list box with its own drag and drop | `src/editor/shell/layers/LayersList.jsx` |
| 3 | Small outline picture of the shape before the name | `src/editor/shell/layers/LayersList.jsx` |
| 4 | Dark wrapper round the canvas area | `src/editor/pages/Editor.jsx` |
| 5 | Frame name over its corner, double click to rename | `src/editor/compose/FrameChrome.jsx` |
| 6 | Text layer turned into a field you type in | `src/components/styleguide/TypeBlock.jsx` |
| 7 | Account button with a wrapper for its tooltip | `src/editor/ui/RightRail.jsx` |
| 8 | Wrapper that overrides the padding of the rail tabs | `src/editor/ui/RightRail.jsx` |
| 9 | Size field joined to a list arrow | `src/editor/shell/properties/Typography.jsx` |
| 10 | Number field with drag to change and a letter in front (line height, one of many) | `src/editor/shell/properties/parts.jsx` |
| 11 | Row with a tinted band when picked | `src/editor/shell/properties/PaintStack.jsx` |

### 1165: Editor, the Inserts rail, the pen in progress, nothing selected

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1165-fxr-editor-inserts-pen.png`

| No. | Piece | File |
|---|---|---|
| 1 | Inserts list: rows with their height and weight overridden | `src/editor/ui/RailInserts.jsx` |
| 2 | Pen path preview with square point dots | `src/editor/compose/CanvasArea.jsx` |
| 3 | Wrapper round the styles button | `src/editor/shell/properties/Canvas.jsx` |
| 4 | Wrapper round the page colour row | `src/editor/shell/properties/Canvas.jsx` |

### 1166: Editor, an ellipse with an effect and an export row, and the Preview window

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1166-fxr-editor-shape-preview.png`

| No. | Piece | File |
|---|---|---|
| 1 | Whole floating window by hand: position, dragging, rounded box | `src/editor/play/WindowPreview.jsx` |
| 2 | Its head: Restart, Settings, Open in full, Close | `src/editor/play/WindowPreview.jsx` |
| 3 | Three arc fields joined with a 1 px gap | `src/editor/shell/properties/Shape.jsx` |
| 4 | Effect rows in groups with headings | `src/editor/shell/Properties.jsx` |
| 5 | Export section: rows of scale, format and suffix, and the Export button | `src/editor/shell/properties/Export.jsx` |
| 6 | Percent field on top of the zoom menu (shown closed: only its button) | `src/editor/ui/MenuZoom.jsx` |

### 1167: Editor, Tune, with the library window for marks open

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1167-fxr-editor-tune.png`

| No. | Piece | File |
|---|---|---|
| 1 | Dark stage with a 24 margin round the board | `src/tune/TuneMode.jsx` |
| 2 | Light board: fitted sheet that places the construction marks | `src/tune/Board.jsx` |
| 3 | Source section: two rows, each in its own hand-spaced list | `src/tune/TuneMode.jsx` |
| 4 | Advanced row: a label with a switch pushed to the right | `src/tune/TunePanel.jsx` |
| 5 | Note that H hides the marks | `src/tune/TunePanel.jsx` |
| 6 | Readout section: one grey line of text per fact | `src/tune/TuneMode.jsx` |
| 7 | Library window body: search field over a three-column grid of marks | `src/tune/LibraryPicker.jsx` |
| 8 | Light padded ground behind each mark in its tile (first one marked) | `src/tune/LibraryPicker.jsx` |

### 1168: Editor, Generate

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1168-fxr-editor-generate.png`

| No. | Piece | File |
|---|---|---|
| 1 | Dark stage with a 24 margin round the board | `src/tune/TuneMode.jsx` |
| 2 | Light board: fitted sheet that places the construction marks | `src/tune/Board.jsx` |
| 3 | Drag handles on the board: square, diamond, round (all marked, one number) | `src/tune/Rules.jsx` |
| 4 | Placing of the transport at the foot of the canvas | `src/tune/MoveStage.jsx` |
| 5 | Rules section as a whole | `src/tune/Rules.jsx` |
| 6 | Line shown while Yours is empty | `src/tune/Rules.jsx` |
| 7 | Two-column grid of the 24 rolls | `src/tune/TunePanel.jsx` |
| 8 | Picture in a roll tile (first one marked) | `src/tune/TunePanel.jsx` |

### 1169: Labs

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1169-fxr-labs.png`

| No. | Piece | File |
|---|---|---|
| 1 | File name text in the head | `src/editor/pages/Labs.jsx` |
| 2 | Box that sizes and centers the stage | `src/editor/labs/Stage.jsx` |
| 3 | Transport and dice side by side under the stage | `src/editor/pages/Labs.jsx` |
| 4 | Wrapper round the seed field beside the dice | `src/editor/labs/Transport.jsx` |
| 5 | Padding wrapper round the chips | `src/editor/pages/Labs.jsx` |
| 6 | Type, category and preset pickers stacked | `src/editor/labs/Generative.jsx` |
| 7 | About this preset, text in a popover (its button) | `src/editor/labs/Params.jsx` |
| 8 | Off and On choice | `src/editor/labs/Params.jsx` |
| 9 | Shape picker: field with a popover of tiles | `src/editor/labs/Params.jsx` |
| 10 | Shape picture on a light ground | `src/editor/labs/Params.jsx` |
| 11 | The settings list itself: a row for each parameter, in sections | `src/editor/labs/Params.jsx` |

### 1170: Morph

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1170-fxr-morph.png`

| No. | Piece | File |
|---|---|---|
| 1 | Padded box round the stage | `src/editor/pages/Morph.jsx` |
| 2 | Wrapper that sets a switch to the right | `src/editor/pages/Morph.jsx` |

### 1171: Randomiser

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1171-fxr-randomiser.png`

| No. | Piece | File |
|---|---|---|
| 1 | Screen background box | `src/editor/pages/Randomiser.jsx` |
| 2 | Stage box with its own pinch zoom | `src/editor/pages/Randomiser.jsx` |

### 1172: Write

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1172-fxr-write.png`

| No. | Piece | File |
|---|---|---|
| 1 | Whole app layout: switcher beside the screen | `src/editor/KolboxView.jsx` |
| 2 | Full height box round the screen | `src/editor/pages/Write.jsx` |

### 1173: Type lab, a letter with its points picked

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1173-fxr-type-letter.png`

| No. | Piece | File |
|---|---|---|
| 1 | Box that holds the edit view, set 18 in from the top and left | `src/typelab/TypeScreen.jsx` |
| 2 | Letter canvas: the full-size box with pan, zoom and cursor | `src/typelab/views/Editor.jsx` |
| 3 | Names and numbers at the end of the metric lines | `src/typelab/views/Editor.jsx` |
| 4 | Points on the path: square for a corner, round for smooth | `src/typelab/views/Editor.jsx` |
| 5 | Rings on the two ends of an open path (first one marked) | `src/typelab/views/Editor.jsx` |
| 6 | Box round the picked points: dashed line with 8 square handles | `src/typelab/views/Editor.jsx` |
| 7 | Placing of the two info boxes side by side | `src/typelab/views/Editor.jsx` |
| 8 | Layer row: an eye, then the name | `src/typelab/LayersPanel.jsx` |
| 9 | Foot under the list: add, remove, duplicate | `src/typelab/LayersPanel.jsx` |
| 10 | Position section with only X and Y | `src/typelab/TransformationsPanel.jsx` |
| 11 | Letter section: the rows and an Expand stroke button | `src/typelab/RailSections.jsx` |
| 12 | Row for a letter's own value (first one marked) | `src/typelab/RailSections.jsx` |
| 13 | Effects section: title, a plus with its menu, and the rows | `src/typelab/RailSections.jsx` |
| 14 | Kerning row | `src/typelab/RailSections.jsx` |

### 1174: Type lab, the Ink bar and the nib handles

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1174-fxr-type-ink.png`

| No. | Piece | File |
|---|---|---|
| 1 | The bar: nib fields, style menu and three buttons in a row | `src/typelab/InkBar.jsx` |
| 2 | Small number field with a grey letter before it (all marked, one number) | `src/typelab/InkBar.jsx` |
| 3 | Placing of the Ink bar above the info boxes | `src/typelab/views/Editor.jsx` |
| 4 | Nib handles on each knot: oval, arrow, dots, triangle | `src/typelab/views/Editor.jsx` |

### 1175: Type lab, Animate, with one keyed track

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1175-fxr-type-animate.png`

| No. | Piece | File |
|---|---|---|
| 1 | Track row: the setting, its value, a bin and a keyframe diamond (first one marked) | `src/typelab/RailSections.jsx` |
| 2 | Read-only value beside a label (first one marked) | `src/typelab/RailSections.jsx` |
| 3 | Easing section: one menu per track | `src/typelab/RailSections.jsx` |
| 4 | Clip section: seconds and loop | `src/typelab/RailSections.jsx` |
| 5 | Setting row: label, slider, number (first one marked) | `src/typelab/RailSections.jsx` |

### 1176: Type lab, the Font tab

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1176-fxr-type-font.png`

| No. | Piece | File |
|---|---|---|
| 1 | Scrolling grid of all the font's glyphs | `src/typelab/views/FontView.jsx` |
| 2 | Foot under the grid: add, remove, count, size slider | `src/typelab/views/FontView.jsx` |

### 1177: Type lab, Proof

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1177-fxr-type-proof.png`

| No. | Piece | File |
|---|---|---|
| 1 | Proof page: a scrolling column with its own margins | `src/typelab/views/Proof.jsx` |
| 2 | One block per size: a caption over the paragraph (all marked) | `src/typelab/views/Proof.jsx` |
| 3 | Right rail for Proof: the text field over the font's settings | `src/typelab/RailSections.jsx` |
| 4 | Holder that pushes a switch to the right end of its row | `src/typelab/RailSections.jsx` |
| 5 | Ends picker: three icon buttons | `src/typelab/RailSections.jsx` |

### 1178: Type lab, the Font window

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1178-fxr-type-font-window.png`

| No. | Piece | File |
|---|---|---|
| 1 | Setting row: label, slider, number and a lock (first one marked) | `src/typelab/RailSections.jsx` |
| 3 | Holder that pushes a switch to the right | `src/typelab/RailSections.jsx` |
| 4 | Ends picker: three icon buttons | `src/typelab/RailSections.jsx` |

### 1179: Type lab, the Generate window

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1179-fxr-type-generate.png`

| No. | Piece | File |
|---|---|---|
| 1 | Letter sheet: the letters, with guide lines and empty boxes | `src/typelab/GenerateLetter.jsx` |
| 2 | Proof line under the sheet: a text field and the word | `src/typelab/GenerateLetter.jsx` |
| 3 | Read from the font: a title over a list of facts | `src/typelab/GenerateLetter.jsx` |
| 4 | Picture of the letters the facts were read from | `src/typelab/GenerateLetter.jsx` |
| 5 | Keep button with a strip of kept pictures | `src/editor/ui/KeepStrip.jsx` |
| 6 | Small kept picture you press to go back | `src/editor/ui/KeepStrip.jsx` |

### 1180: FX, one setting modulated and a second effect in the stack

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1180-fxr-fx.png`

| No. | Piece | File |
|---|---|---|
| 1 | Left rail head: file name, menu and saved line | `src/fx/FxScreen.jsx` |
| 2 | Left rail's column of sections | `src/fx/SourceRail.jsx` |
| 3 | Upload and Library, two equal buttons | `src/fx/SourceRail.jsx` |
| 4 | Quiet line about dropping files | `src/fx/SourceRail.jsx` |
| 5 | List of 3D shapes, pulled outward by hand | `src/fx/SourceRail.jsx` |
| 6 | Picture's box, with the box the bars are pinned to | `src/fx/FxScreen.jsx` and `src/fx/Stage.jsx` |
| 7 | Floating bar: Record, Capture, Copy link, Settings | `src/fx/FxScreen.jsx` |
| 8 | Small floating bar: Frame the model, Reset the view | `src/fx/Stage.jsx` |
| 9 | Right rail head: account row and the six effect tabs | `src/fx/FxScreen.jsx` |
| 10 | Right rail's column of sections | `src/fx/EffectsRail.jsx` |
| 11 | Preset picker with previous and next | `src/fx/EffectsRail.jsx` |
| 12 | Randomise and Reset, two equal buttons | `src/fx/EffectsRail.jsx` |
| 13 | A setting's row: modulation dot, name, control (first one marked) | `src/fx/Rows.jsx` |
| 14 | The word Modulated in place of the control | `src/fx/Rows.jsx` |
| 15 | Indented box that holds the modulation | `src/fx/Rows.jsx` |
| 16 | Palette picker with previous and next | `src/fx/EffectsRail.jsx` |
| 17 | A palette colour (first one marked) | `src/fx/EffectsRail.jsx` |
| 18 | Add an effect: a plus wired by hand to a menu | `src/fx/EffectsRail.jsx` |
| 19 | Effect stack: a row per effect | `src/fx/EffectsRail.jsx` |
| 20 | Switch pushed to the right end of its row | `src/fx/Rows.jsx` |

### 1181: Morfx

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1181-fxr-morfx.png`

| No. | Piece | File |
|---|---|---|
| 1 | Full-height screen box | `src/morfx/MorfxScreen.jsx` |
| 2 | Quiet line that lists the font's axes | `src/morfx/MorfxScreen.jsx` |
| 3 | Fixed 160 high box round the falloff curve | `src/morfx/MorfxScreen.jsx` |
| 4 | The stage: the frame centred | `src/morfx/MorfxScreen.jsx` |
| 5 | Box round the drawing that catches a drag on the handles | `src/morfx/MorfxScreen.jsx` |
| 6 | Floating bar: Play, Show the field, Capture, Record loop | `src/morfx/MorfxScreen.jsx` |

### 1182: Decks, the slides list, a title being moved

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1182-fxr-decks.png`

| No. | Piece | File |
|---|---|---|
| 1 | Slide's name as the right rail's title, double press renames it | `src/deck/DeckScreen.jsx` |
| 2 | Editable slide: its rounded box, scaled to the zoom | `src/deck/DeckStage.jsx` |
| 3 | Slide thumbnail that measures and scales itself | `src/deck/SlideThumb.jsx` |
| 4 | Pink snap line while a layer is moved | `src/deck/DeckStage.jsx` |

### 1183: Decks, the Inserts rail, typing in the title

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1183-fxr-decks-inserts.png`

| No. | Piece | File |
|---|---|---|
| 1 | Insert list: groups of rows to press or drag | `src/deck/RailDeckInserts.jsx` |
| 2 | Typing on the slide: a bare text field over the layer | `src/deck/DeckStage.jsx` |

### 1184: Settings

`/Users/kolkrabbi/dev/projects/kol-ds-ui/_local/screenshots/1184-fxr-settings.png`

| No. | Piece | File |
|---|---|---|
| 1 | Wrapper round the paper and ink colour rows | `src/editor/shell/windows/WindowSettings.jsx` |

### Pieces not outlined

Most show only in one state or mode. Unless a reason is given, that state was not set up in this run.

#### FX

- Full-height screen box (`src/fx/FxScreen.jsx`): same edge as the screen
- Recording mark (`src/fx/FxScreen.jsx`): only while recording
- Wash while a file is dragged on (`src/fx/Stage.jsx`)
- List of files you brought (`src/fx/SourceRail.jsx`): needs an uploaded file
- Quiet line under an empty stack (`src/fx/EffectsRail.jsx`): the picture has two effects

#### Decks

- Hidden file field (`src/deck/DeckScreen.jsx`): never visible
- Dashed box for a picture not picked yet (`src/deck/SlideRenderer.jsx`)

#### App frame and small windows

- Crash screen (`src/editor/EditorErrorBoundary.jsx`): needs a crash
- Settings layer wrapper (`src/editor/app/SettingsHost.jsx`): no edge of its own to see
- Search field in the open files menu (`src/editor/tabs/TabsDocument.jsx`)
- The full height box round FX, Morfx, Deck and Type (`src/editor/pages/`): the same line as Write, outlined there

#### Editor canvas

- Transport strip above the timeline (`src/editor/pages/Editor.jsx`)
- Grid backdrop (`src/editor/shell/Canvas.jsx`)
- Rendering pill (`src/editor/shell/export/renderQueue.jsx`): only during an export
- Percent field in the zoom menu (`src/editor/ui/MenuZoom.jsx`): picture 1166 marks only the button that opens it
- Three social sizes, dashed diagonal, dashed box while drawing, drag to select box, line preview, two snap lines (`src/editor/compose/CanvasArea.jsx`): each shows only during its own drag or mode
- Selected frame outline with four corners (`src/editor/compose/FrameChrome.jsx`)
- Distance lines (`src/editor/compose/Gaps.jsx`), gradient handles box (`src/editor/compose/CanvasGradient.jsx`), shape builder (`src/editor/compose/vector/ShapeBuilder.jsx`)

#### Editor properties rail

- Hint with nothing selected, mixed content line, head buttons and effect list for several layers, picture or gradient fill row, line swell foot, sweeps foot, end points row (`src/editor/shell/Properties.jsx`)
- Width or height field with a sizing menu, three column grid, narrow icon button, small label over a field (`src/editor/shell/properties/parts.jsx`)
- Paint row you drag to reorder (`src/editor/shell/properties/PaintStack.jsx`)
- All four pieces of `src/editor/shell/properties/Styles.jsx`: need saved styles
- Both pieces of `src/editor/shell/properties/AutoLayout.jsx`: need a frame with auto layout
- Text style chip and the word animated (`src/editor/shell/properties/Typography.jsx`)
- Clip content tick box and a frame's effect rows (`src/editor/shell/properties/Canvas.jsx`)
- The word Mixed (`src/editor/shell/generate/ContentScopeAll.jsx`)
- All of `src/editor/shell/properties/Parameters.jsx` and `src/editor/shell/properties/Pattern.jsx`: need a picture, morph or pattern layer
- All of `src/editor/modes/pattern/RuleRow.jsx`: dead code, on no screen

#### Labs

- Row of glyph buttons and full width effect picker (`src/editor/pages/Labs.jsx`)
- Bubble over the finger and frames a second chip (`src/editor/labs/Stage.jsx`)
- Old preset name, camera hint, reset cluster, phone color bars (`src/editor/labs/Generative.jsx`)
- From and to fields, two phone fields, nothing to set hint, column with no section, motion row head, example expressions, response curve, picture pick row (`src/editor/labs/Params.jsx`). The from and to fields can be seen inside number 15 of the FX picture
- All of `Rolls.jsx`, `Parts.jsx`, `InterfaceLabs.jsx`, `BoardOverlay.jsx`, `PictureRow.jsx`, `Variations.jsx`, `LineSwellLabs.jsx` and `FromPicture.jsx` in `src/editor/labs/`, and `src/editor/shell/lineSwell/LineSwellPicture.jsx`: they belong to other Labs pieces or modes than the one pictured

#### Morph, Home, Repeat

- Help lines and the phone timeline box (`src/editor/pages/Morph.jsx`)
- Top bar actions row, folder color button, small line on a search card (`src/editor/pages/Home.jsx`): need a folder or a search
- Repeat preview diagram (`src/editor/generate/tool.jsx`)

#### Type lab

- Text tool's clear layer and caret line (`src/typelab/TypeScreen.jsx`)
- Plain view, curve handles, pen in progress, drag to select box (`src/typelab/views/Editor.jsx`). The curve handles can be seen in picture 1173 as small diamonds
- Named nib (`src/typelab/RailSections.jsx`): the font has none
- Live stroke mark (`src/typelab/RailSections.jsx`): used nowhere
- Both effect popovers (`src/typelab/InkPopover.jsx`, `src/typelab/TunePopover.jsx`)
- Modulation card head and body, help lines, saved sketch tile, sketches part (`src/typelab/GenerateLetter.jsx`): other steps of the Generate window. The picture of a kept sheet is inside number 6 of picture 1179

#### Tune and Generate

- Add a reference image button (`src/tune/TuneMode.jsx`)
- Drop area over the board (`src/tune/Board.jsx`)
- Sheet that covers the board while the form moves (`src/tune/MoveStage.jsx`)
- Handle with a line back to its true point, drawn parts, shape buttons, part row, lock buttons, help and count lines, kept rule sets, rolled forms grid, No form tile (`src/tune/Rules.jsx`): need your own parts drawn or a kept set
- Loading and could not be read lines (`src/tune/LibraryPicker.jsx`)

### Screens not reached

- Files window (`src/editor/library/FilesDialog.jsx`): File, Files in the Editor now opens Home, so the window did not appear.
- Labs start window (`src/editor/app/LabsStartPicker.jsx`): on a wide screen Labs opens on a piece; the code opens its start list only on a phone.
- Monitor patch window (`src/editor/files/PatchHost.jsx`): needs a saved Monitor patch.
- Locks window (`src/tune/Rules.jsx`): needs drawn and locked parts.
- Clip export window (`src/editor/shell/export/WindowClip.jsx`) and Output view (`src/editor/OutputView.jsx`): not opened, left out for the cap of 25.
- Both dev pages, `#/dev/construction` and `#/dev/new`: they open, but were left out for the cap of 25.
- Phone screens and the window too narrow card (`CardGate.jsx`, `GateNarrow.jsx`, `PhoneNav.jsx`, `WorkHead.jsx`, `MobileCanvasContent.jsx`, `WorkRandomiser.jsx`, and Media's phone box in `Library.jsx`): not opened, the pictures are all 1600 wide.
- Code with no way in: `src/typelab/canvas/Canvas.jsx`, `src/typelab/views/Frame.jsx`, `src/typelab/Specimen.jsx`, `src/tune/WindowExportFrame.jsx`.

## Editor

"No part (private ...)" means KOL draws it inside a bigger part and does not export it, so fxr cannot use it today. It counts as "KOL lacks it".

### App frame (behind every screen)

How to open: Always there. The crash screen shows when the editor throws an error.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/KolboxView.jsx` | Whole app layout: a column with the document tabs on top and a row with the switcher beside the screen | arrangement | no (AppShell and EditorShell bring their own rails and bar, neither takes this switcher and tabs pair) | KOL lacks it |
| `src/editor/EditorErrorBoundary.jsx` | Crash screen: centered line, the error text, two buttons | other | EmptyState (title, description, buttons) | use the KOL part |
| `src/editor/app/SettingsHost.jsx` | Layer wrapper that lifts Settings over a screen that has no windows of its own | arrangement | no | KOL lacks it |
| `src/editor/tabs/TabsDocument.jsx` | Search field in its own padded box at the top of the open files menu | control | Menu (its `search` setting draws the same field in the same box) | use the KOL part |

### Window too narrow card

How to open: Open the Editor in a narrow window, or a desk only screen on a phone.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/app/GateNarrow.jsx` | Dark see through layer behind the card | other | FullscreenOverlay (its scrim setting, close button off) | use the KOL part |
| `src/editor/app/CardGate.jsx` | Card with title, "Needs a window at least N wide", file name and a stack of full width buttons. Built on the KOL Card, body stacked by hand | dialog | PhoneDeskOnly (title, note, stacked buttons; it has no file name line and no button icons yet) | use the KOL part |

### Monitor patch window

How to open: Home, open a file that is a Monitor patch.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/files/PatchHost.jsx` | Hand made dark layer, centering and Escape handling round a small window with one paragraph and two buttons | dialog | ModalDialog (title, footer, dark layer, Escape and focus) | use the KOL part |

### Editor screen

How to open: Route `#/editor`, or Editor in the switcher.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/pages/Editor.jsx` | File name row at the head of the left rail: app mark button and file name button pulled into line with negative margins | row | no (LeftRail takes any node as the file title, it does not draw this row) | KOL lacks it |
| `src/editor/pages/Editor.jsx` | Transport strip floated above the timeline | arrangement | no | KOL lacks it |
| `src/editor/pages/Editor.jsx` | Dark wrapper round the canvas area | arrangement | no | KOL lacks it |
| `src/editor/shell/Canvas.jsx` | Oversized grid backdrop drawn behind the frames | other | CanvasStudio (its grid setting) | use the KOL part |
| `src/editor/shell/export/renderQueue.jsx` | "Rendering" pill floating at the top of the canvas | other | Toast (the same floating pill with one message; used without its timed host) | use the KOL part |
| `src/editor/ui/RightRail.jsx` | Wrapper that overrides the padding of the rail tabs | arrangement | no | KOL lacks it |
| `src/editor/ui/RightRail.jsx` | Account button with a wrapper for its tooltip | arrangement | PresentFrame has the same pair inside it, not on its own: no | KOL lacks it |
| `src/editor/ui/MenuZoom.jsx` | Percent field on top of the zoom menu, with its own typing and Enter handling | control | no (ZoomBar is a minus, field, plus strip, not a menu field) | KOL lacks it |
| `src/editor/ui/RailInserts.jsx` | Inserts list: rows with their height and weight overridden | row | TreeRow (has its own sizes, the override is not needed) | use the KOL part |

### Editor canvas: drawing and selection marks

How to open: Route `#/editor`, draw, select or drag on the canvas.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/compose/CanvasArea.jsx` | Three social sizes shown side by side | arrangement | no | KOL lacks it |
| `src/editor/compose/CanvasArea.jsx` | Pen path preview with square point dots | other | no (PathNodeOverlay edits a finished path, it does not draw the one in progress) | KOL lacks it |
| `src/editor/compose/CanvasArea.jsx` | Dashed diagonal while Shift drawing | other | no | KOL lacks it |
| `src/editor/compose/CanvasArea.jsx` | Dashed box while drawing a new shape or frame | other | SelectionOverlay (dashed outline with the handles off) | use the KOL part |
| `src/editor/compose/CanvasArea.jsx` | Drag to select box | other | no part (only the style `kol-marquee`; the hook that draws it is private to the file lists) | KOL lacks it |
| `src/editor/compose/CanvasArea.jsx` | Preview line while placing a line | other | no | KOL lacks it |
| `src/editor/compose/CanvasArea.jsx` | Two pink snap lines | other | no (CanvasGuides is ruler guides you pull out, not snap lines) | KOL lacks it |
| `src/editor/compose/FrameChrome.jsx` | Selected frame outline and four corner squares, drawn by hand in the older look | other | SelectionOverlay (corners look, already used in the same file for the other look) | use the KOL part |
| `src/editor/compose/FrameChrome.jsx` | Frame name over its top left corner, double click to rename | control | no | KOL lacks it |
| `src/editor/compose/Gaps.jsx` | Distance lines with a number chip between two layers (Option and hover) | other | no (SelectionMeasure shows one box's size, not the distance to another) | KOL lacks it |
| `src/editor/compose/CanvasGradient.jsx` | Positioned box that holds the KOL gradient handles over the layer | arrangement | no (ObjectControlGradient inside is KOL) | KOL lacks it |
| `src/editor/compose/vector/ShapeBuilder.jsx` | Shape builder: hover and picked regions tinted over the drawing | other | no | KOL lacks it |

### Layers list

How to open: Left rail of the Editor and of Labs.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/shell/layers/LayersList.jsx` | List box with its own spacing and its own drag and drop round the KOL LayerRow | arrangement | no (LayerStack always adds a Canvas row and cannot drop a layer into an empty group) | KOL lacks it |
| `src/editor/shell/layers/LayersList.jsx` | Small outline picture of the shape in front of the name | other | no (LayerRow has the slot for it) | KOL lacks it |

### Properties rail

How to open: Editor, right rail, select a layer.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/shell/Properties.jsx` | Hint line when nothing is selected | other | RailHint | use the KOL part |
| `src/editor/shell/Properties.jsx` | "Click + to replace mixed content" line | other | RailHint | use the KOL part |
| `src/editor/shell/Properties.jsx` | Head buttons for several layers: mask, boolean, more | arrangement | RailHeaderActions (mask and boolean; the more menu, RailMoreActions, is not exported yet) | use the KOL part |
| `src/editor/shell/Properties.jsx` | Effect rows in groups with headings, one layer selected | arrangement | no (the rows are KOL RailEffectRow, the grouped list is not a part) | KOL lacks it |
| `src/editor/shell/Properties.jsx` | The same grouped effect list again, several layers selected | arrangement | no | KOL lacks it |
| `src/editor/shell/Properties.jsx` | Fill row for a picture or gradient with its own 16 px color square | row | RailPaintField | use the KOL part |
| `src/editor/shell/Properties.jsx` | Line swell popover foot stretched with negative margins, twice | arrangement | no | KOL lacks it |
| `src/editor/shell/Properties.jsx` | Sweeps foot stretched with negative margins | arrangement | no | KOL lacks it |
| `src/editor/shell/Properties.jsx` | End points row for an open path | row | no | KOL lacks it |
| `src/editor/shell/properties/parts.jsx` | Number field with drag to change and letter in front | control | Input (drag to change, tight fit and letter are all settings of it) | use the KOL part |
| `src/editor/shell/properties/parts.jsx` | Width or height field joined to a sizing menu | control | RailSizeRow (draws this same field and menu for both sides) | use the KOL part |
| `src/editor/shell/properties/parts.jsx` | Three column grid: two fields and a button | arrangement | FieldPair (two fields and a trailing slot) | use the KOL part |
| `src/editor/shell/properties/parts.jsx` | Narrow icon button | control | RailAct (icon, label, lit) | use the KOL part |
| `src/editor/shell/properties/parts.jsx` | Small label over a field | arrangement | LabeledControl | use the KOL part |
| `src/editor/shell/properties/PaintStack.jsx` | Row with a tinted band when picked | row | no | KOL lacks it |
| `src/editor/shell/properties/PaintStack.jsx` | Paint row you drag to reorder: grip, faded row, insertion line | row | no (StepList does the drag, but draws its own numbered row and cannot hold a paint row) | KOL lacks it |
| `src/editor/shell/properties/Styles.jsx` | Color square of a saved style | other | Swatch | use the KOL part |
| `src/editor/shell/properties/Styles.jsx` | Paint row that shows a style name with a detach button | row | RailPaintField (color square, label and actions) | use the KOL part |
| `src/editor/shell/properties/Styles.jsx` | "Ag" sample in front of a text style | other | PopoverStyles has the same sample inside its own row, not on its own: no | KOL lacks it |
| `src/editor/shell/properties/Styles.jsx` | List of the file's text and color styles under small headings | arrangement | no (PopoverStyles lists one kind, in a popover) | KOL lacks it |
| `src/editor/shell/properties/AutoLayout.jsx` | Wrapper that changes the tone of the alignment picker | arrangement | no | KOL lacks it |
| `src/editor/shell/properties/AutoLayout.jsx` | Wrapper round the settings button | arrangement | no | KOL lacks it |
| `src/editor/shell/properties/Shape.jsx` | Three arc fields joined with a 1 px gap | control | InputGroup (joined) | use the KOL part |
| `src/editor/shell/properties/Typography.jsx` | Text style chip: "Ag", name, size, in a filled box | row | RailFieldButton (icon slot and label) | use the KOL part |
| `src/editor/shell/properties/Typography.jsx` | The word "animated" where a field was | other | no | KOL lacks it |
| `src/editor/shell/properties/Typography.jsx` | Size field joined to a list arrow | control | InputGroup (field, small arrow button and Menu, as RailSizeRow builds it) | use the KOL part |
| `src/editor/shell/properties/Export.jsx` | Export section: rows of scale, format and suffix, and the Export button | arrangement | no (WindowExport is one export in a window, not a list in the rail) | KOL lacks it |
| `src/editor/shell/generate/ContentScopeAll.jsx` | The word "Mixed" beside a label | other | WindowGenerator draws the same word inside itself, not on its own: no | KOL lacks it |

### Properties rail: frame and page

How to open: Editor, right rail, select a frame or nothing.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/shell/properties/Canvas.jsx` | Wrapper round the styles button | arrangement | no | KOL lacks it |
| `src/editor/shell/properties/Canvas.jsx` | Wrapper round the page color row | arrangement | no | KOL lacks it |
| `src/editor/shell/properties/Canvas.jsx` | "Clip content" tick box with a label typed beside it by hand | row | Checkbox (its own label setting) | use the KOL part |
| `src/editor/shell/properties/Canvas.jsx` | Effect rows of a frame, built by hand from a button and two icons | row | RailEffectRow (the layer rail already uses it) | use the KOL part |

### Properties rail: Parameters and pattern rules

How to open: Editor, right rail, the Parameters tab of a picture, morph or pattern layer.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/shell/properties/Parameters.jsx` | Picture block: preview of the image or video with Upload, Library and Delete | preview box | no (EffectSourceCard and WindowFile pick a file, neither shows the picture) | KOL lacks it |
| `src/editor/shell/properties/Parameters.jsx` | "N layers" value text beside a label | other | no | KOL lacks it |
| `src/editor/shell/properties/Parameters.jsx` | Hint line: morph needs an outline font | other | RailHint | use the KOL part |
| `src/editor/shell/properties/Parameters.jsx` | The word "animated" where a field was, a second copy | other | no | KOL lacks it |
| `src/editor/shell/properties/Pattern.jsx` | Pattern rule block: cell choice, reroll, delete, fields, flip and hide buttons, opacity | arrangement | no | KOL lacks it |
| `src/editor/shell/properties/Pattern.jsx` | Help line under the expression field | other | RailHint | use the KOL part |
| `src/editor/modes/pattern/RuleRow.jsx` | Older boxed copy of the same rule block. No file imports the block, only its helper functions, so it is dead | row | no (retire it) | KOL lacks it |
| `src/editor/modes/pattern/RuleRow.jsx` | Hand styled on and off chip, dead with the block | control | Toggle | use the KOL part |
| `src/editor/modes/pattern/RuleRow.jsx` | Hand made number field, dead with the block | control | Input | use the KOL part |

### Settings window

How to open: Command comma, or Settings in the switcher.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/shell/windows/WindowSettings.jsx` | Wrapper round the paper and ink color rows | arrangement | no (the window itself is KOL) | KOL lacks it |

### Clip export window

How to open: Tune or the Type screen, Export a clip.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/shell/export/WindowClip.jsx` | "First frame" column: heading, outlined picture, frame count and size | preview box | no part (WindowExport and WindowExportFrame each hold their own private copy) | KOL lacks it |
| `src/editor/shell/export/WindowClip.jsx` | Foot row: error text, gap, Cancel, Export with percent | arrangement | no part (the same foot is private in both KOL export windows) | KOL lacks it |
| `src/editor/shell/export/WindowClip.jsx` | Export form: format, name, size, colors, frames a second | dialog | no (a third export form beside WindowExport and WindowExportFrame; those take still frames or the editor file, not a clip) | KOL lacks it |

### Files window

How to open: Editor, File menu, Open (Command O).

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/library/FilesDialog.jsx` | The window: a KOL shell and the KOL media library put together by hand | dialog | no (MediaPicker takes media only and has no import or save) | KOL lacks it |
| `src/editor/library/FilesDialog.jsx` | File thumbnail picture | other | Image | use the KOL part |
| `src/editor/library/FilesDialog.jsx` | Red error line | other | no (the KOL FieldError is not exported) | KOL lacks it |
| `src/editor/library/FilesDialog.jsx` | "Cloud sync is not configured" line | other | RailHint | use the KOL part |
| `src/editor/library/FilesDialog.jsx` | Foot bar: Import, picked file name, Open | arrangement | no | KOL lacks it |
| `src/editor/library/FilesDialog.jsx` | Name field with Save current | row | WindowSaveAs (name, folder and save in its own window) | use the KOL part |

### Preview window

How to open: Editor or Labs, the Play button in the right rail, Preview (Shift Space).

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/play/WindowPreview.jsx` | Whole floating window by hand: position, dragging, rounded box | dialog | ModalDialog (movable, not blocking, with an actions slot) | use the KOL part |
| `src/editor/play/WindowPreview.jsx` | Its head: Restart, Settings, Open in full, Close | row | ModalDialog (title, leading, actions and close) | use the KOL part |

### Output view

How to open: Address with `?view=output`, or Open output window.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/OutputView.jsx` | Black full screen box round the drawing | preview box | no (PresentFrame is the same black stage but always draws its bar, page counter and Restart) | KOL lacks it |
| `src/editor/OutputView.jsx` | Close button pinned to the top right | arrangement | no | KOL lacks it |

### Labs

How to open: Route `#/labs`, or Labs in the main menu under Screens.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/pages/Labs.jsx` | Row of glyph buttons over the settings | row | ButtonGroup | use the KOL part |
| `src/editor/pages/Labs.jsx` | Full width effect picker button with its own padding | control | MenuDropdown (EffectChips in KOL uses it full width for this job) | use the KOL part |
| `src/editor/pages/Labs.jsx` | Padding wrapper round the chips | arrangement | no | KOL lacks it |
| `src/editor/pages/Labs.jsx` | Transport and dice side by side under the stage | arrangement | no | KOL lacks it |
| `src/editor/pages/Labs.jsx` | File name text in the head | other | no | KOL lacks it |
| `src/editor/labs/Transport.jsx` | Wrapper round the seed field beside the dice | arrangement | no | KOL lacks it |
| `src/editor/labs/Rolls.jsx` | Randomize all button with a settings button beside it | row | no part (private inside RailRandomiser) | KOL lacks it |
| `src/editor/labs/Rolls.jsx` | Roll buttons in groups | arrangement | no part (private inside EffectBody) | KOL lacks it |
| `src/editor/labs/Generative.jsx` | Type, category and preset pickers stacked | arrangement | no | KOL lacks it |
| `src/editor/labs/Generative.jsx` | Name of an old preset group in place of a picker | other | no | KOL lacks it |
| `src/editor/labs/Generative.jsx` | Camera keys hint, twice | other | RailHint | use the KOL part |
| `src/editor/labs/Generative.jsx` | Reset and what rolls button cluster | arrangement | no | KOL lacks it |
| `src/editor/labs/Generative.jsx` | Phone stack of on and off bars that pick which colors roll | arrangement | no | KOL lacks it |
| `src/editor/labs/Parts.jsx` | 3D badge glued to the end of a name | other | no (the badge is KOL, the pair is not) | KOL lacks it |
| `src/editor/labs/InterfaceLabs.jsx` | Wrapper that sets a switch to the right | arrangement | no part (RailTweaks and ModalRollScopes repeat it inside) | KOL lacks it |
| `src/editor/labs/BoardOverlay.jsx` | "Widget options" button pinned to a board slot | control | no | KOL lacks it |
| `src/editor/labs/BoardOverlay.jsx` | Drag area over the whole board | other | no | KOL lacks it |
| `src/editor/labs/Stage.jsx` | Box that sizes and centers the stage | arrangement | no (CanvasStudio moves and zooms, this one also frames for the phone) | KOL lacks it |
| `src/editor/labs/Stage.jsx` | Bubble over the finger with two values | other | no | KOL lacks it |
| `src/editor/labs/Stage.jsx` | Frames a second chip in the corner | other | FpsChip | use the KOL part |
| `src/editor/labs/PictureRow.jsx` | Picture block: preview with Upload, Library and Remove. The second copy | preview box | no | KOL lacks it |
| `src/editor/labs/Variations.jsx` | Three by three grid of variations | arrangement | no (AssetGrid falls to one or two columns on small widths) | KOL lacks it |
| `src/editor/labs/Variations.jsx` | Hand styled tile button with a ring when picked | tile | MediaTile (pick look, with its own ratio and selected state) | use the KOL part |

### Labs: settings rows

How to open: Labs or the Editor Parameters tab, any generator or effect.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/labs/Params.jsx` | The settings list itself: reads a list of parameters and draws a row for each, in sections | arrangement | no (RailTweaks is nearest: range, text, on and off, choice and color, but no motion dots, shapes, pictures or point pairs) | KOL lacks it |
| `src/editor/labs/Params.jsx` | Off and On choice, and its phone switch set to the right | control | no part (private copy inside EffectBody) | KOL lacks it |
| `src/editor/labs/Params.jsx` | From and to fields with the word "to" between | row | no part (private inside WindowGenerator) | KOL lacks it |
| `src/editor/labs/Params.jsx` | Two fields side by side on the phone | arrangement | FieldPair | use the KOL part |
| `src/editor/labs/Params.jsx` | Shape picker: field with a popover of tiles in groups | control | no (WindowLineSwell has the same grouped tiles, tied to its own title and search) | KOL lacks it |
| `src/editor/labs/Params.jsx` | Shape picture on a light ground | tile | MediaTile (its picture slot; the light ground is not a setting yet) | use the KOL part |
| `src/editor/labs/Params.jsx` | Hint line when there is nothing to set | other | RailHint | use the KOL part |
| `src/editor/labs/Params.jsx` | Column of rows with no section | arrangement | no | KOL lacks it |
| `src/editor/labs/Params.jsx` | About this preset text in a popover | dialog | no part (private copy inside EffectBody) | KOL lacks it |
| `src/editor/labs/Params.jsx` | Motion row head: setting name and where the motion comes from | row | no | KOL lacks it |
| `src/editor/labs/Params.jsx` | List of example expressions | arrangement | no | KOL lacks it |
| `src/editor/labs/Params.jsx` | Response curve in a fixed 160 px box | preview box | Bezier (with its aspect setting) | use the KOL part |
| `src/editor/labs/Params.jsx` | Picture pick row: 24 px thumbnail, button and drop target | row | no | KOL lacks it |

### Labs: line swell

How to open: Labs, pick a line swell. In the Editor, a layer's Line swell settings.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/labs/LineSwellLabs.jsx` | Two column grid of preset tiles | arrangement | no part (the same grid is private in LineSwellSettings and WindowLineSwell) | KOL lacks it |
| `src/editor/labs/LineSwellLabs.jsx` | "Still" as a second line under a tile name | other | no | KOL lacks it |
| `src/editor/labs/LineSwellLabs.jsx` | Box round the live preset picture | preview box | MediaTile (its picture slot) | use the KOL part |
| `src/editor/shell/lineSwell/LineSwellPicture.jsx` | Rounded box round the preset picture | preview box | MediaTile (the slot already rounds and clips) | use the KOL part |

### Labs: from a picture

How to open: Labs, start list, From a picture.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/labs/FromPicture.jsx` | Picture with buttons under it. The third copy of the picture block | preview box | no | KOL lacks it |
| `src/editor/labs/FromPicture.jsx` | Two column grid of tool tiles | arrangement | no part (same grid as line swell) | KOL lacks it |
| `src/editor/labs/FromPicture.jsx` | Box round the live tool picture | preview box | MediaTile (its picture slot) | use the KOL part |

### Labs start window

How to open: Labs with nothing open, or To start in its menu.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/app/LabsStartPicker.jsx` | Hand made dark layer, centering and Escape handling round the window | dialog | ModalDialog | use the KOL part |
| `src/editor/app/LabsStartPicker.jsx` | Full width rows with an icon, a second page and Back | row | StepPicker (icon rows, categories that open and a back row; its title is fixed to "Add step") | use the KOL part |

### Generator and repeat windows

How to open: Editor menu, Generate or Repeat. Keep also shows on the Type screen's generator.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/ui/KeepStrip.jsx` | Keep button with a strip of kept pictures | arrangement | no | KOL lacks it |
| `src/editor/ui/KeepStrip.jsx` | Small kept picture you press to go back | tile | MediaTile (pick look; it needs a small size) | use the KOL part |
| `src/editor/generate/tool.jsx` | Box and hand drawn diagram for the Repeat preview | preview box | no | KOL lacks it |

### Morph

How to open: Route `#/morph`, or Morph in the main menu under Screens.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/pages/Morph.jsx` | Help lines: "Two steps or more", why a mode is blocked, "Editing step N" | other | RailHint | use the KOL part |
| `src/editor/pages/Morph.jsx` | Wrapper that sets a switch to the right | arrangement | no | KOL lacks it |
| `src/editor/pages/Morph.jsx` | 320 px timeline box on the phone with negative margins | arrangement | no | KOL lacks it |
| `src/editor/pages/Morph.jsx` | Padded box round the stage | arrangement | no | KOL lacks it |

### Randomiser

How to open: Route `#/randomiser`, or Randomiser in the main menu under Screens.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/pages/Randomiser.jsx` | Screen background box | arrangement | no | KOL lacks it |
| `src/editor/pages/Randomiser.jsx` | Stage box with its own pinch zoom, placed by hand under the rails | preview box | CanvasStudio (its viewport does pinch and pan) | use the KOL part |
| `src/editor/randomiser/WorkRandomiser.jsx` | Two column grid of roll buttons (phone) | arrangement | RailRandomiser | use the KOL part |
| `src/editor/randomiser/WorkRandomiser.jsx` | Loop length field with stop and rewind (phone) | row | RailRandomiser (the same row is in it) | use the KOL part |
| `src/editor/randomiser/WorkRandomiser.jsx` | Effect rows with remove and roll buttons (phone) | row | RailRandomiser | use the KOL part |
| `src/editor/randomiser/WorkRandomiser.jsx` | Full screen invisible "Show controls" button (phone) | other | RailRandomiser (line for line the same) | use the KOL part |
| `src/editor/randomiser/WorkRandomiser.jsx` | Invisible anchor point for the menu (phone) | other | MobileTools (anchors its own menus) | use the KOL part |

### Phone: head and menu

How to open: Any screen on a phone.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/app/PhoneNav.jsx` | Invisible anchor point for the main menu | other | no | KOL lacks it |
| `src/editor/phone/WorkHead.jsx` | Empty stretch between the head buttons | arrangement | no | KOL lacks it |

### Phone: file view

How to open: Phone, Files, open a design.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/mobile/MobileCanvasContent.jsx` | Pan and pinch box round the drawing, with its own touch math | preview box | CanvasStudio (its viewport does touch pan and pinch, and fits the content) | use the KOL part |

### Home

How to open: Route `#/home`, or Home in the switcher.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/pages/Home.jsx` | Row of round "Create" buttons, each with a kind picture, and More | row | no (HomeSections has a grid of plain buttons) | KOL lacks it |
| `src/editor/pages/Home.jsx` | Top bar actions row: Create, Share, view options, star | arrangement | no | KOL lacks it |
| `src/editor/pages/Home.jsx` | Folder color button in the title with its color popover | control | no | KOL lacks it |
| `src/editor/pages/Home.jsx` | Small text line on a search result card | other | no | KOL lacks it |

### Library and Media

How to open: Routes `#/library` and `#/media`, or the main menu under Screens.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/pages/Library.jsx` | Full screen box for Media on a phone, with a sample files line | arrangement | no | KOL lacks it |
| `src/editor/library/LibraryFile.jsx` | Picture of the file on its page | preview box | Image | use the KOL part |

### FX, Write, Morfx, Deck and Type screens

How to open: Routes `#/fx`, `#/write`, `#/morfx`, `#/deck` and `#/type`, or the main menu under Screens.

| File | Piece | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/editor/pages/Fx.jsx` | Full height box round the screen. The same line in all five files | arrangement | no | KOL lacks it |
| `src/editor/pages/Write.jsx` | Full height box round the screen. The same line in all five files | arrangement | no | KOL lacks it |
| `src/editor/pages/Morfx.jsx` | Full height box round the screen. The same line in all five files | arrangement | no | KOL lacks it |
| `src/editor/pages/Deck.jsx` | Full height box round the screen. The same line in all five files | arrangement | no | KOL lacks it |
| `src/editor/pages/Type.jsx` | Full height box round the screen. The same line in all five files | arrangement | no | KOL lacks it |

### Nothing of its own

- `src/editor/compose/state.jsx`: the only markup is the drawing engine's own output.
- `src/editor/compose/LayerRenderer.jsx`: the drawing engine's output.
- `src/editor/compose/InGroup.jsx`: positions its children by group math, draws nothing.
- `src/editor/generate/GenerateLayer.jsx`: the drawing engine's output.
- `src/editor/generate/RepeatLayer.jsx`: the drawing engine's output.
- `src/editor/modes/type/MorphedText.jsx`: the drawing engine's output.
- `src/editor/shell/windows/InsertImage.jsx`: one hidden file field, nothing on screen.
- `src/editor/shell/properties/Vector.jsx`: one invisible wrapper that carries a data name, the rest is KOL.

## Type lab

Paths are in kol-fxr. A name in the KOL column after "no" is the nearest part, and why it does not do the job. Drawn letters and forms from the engine are left out; the boxes, marks and handles round them are in.

### Type lab: the letter on the canvas

How to open: Go to `#/type` (a new file) or `#/type/<id>`, or press a Type file on Home. This is any tab except Font and Proof; double press a glyph in the Font tab to open one.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/TypeScreen.jsx` | The box that holds the edit view, set 18 in from the top and left so nothing runs under the ruler | arrangement | no (`TypeScreenChrome` draws the ruler but leaves the inset to the app) | KOL lacks it |
| `src/typelab/TypeScreen.jsx` | A clear layer over the canvas that takes the Text tool's press | other | no | KOL lacks it |
| `src/typelab/TypeScreen.jsx` | The blinking-place line of the Text tool: a 1 px accent line at the caret | other | no | KOL lacks it |
| `src/typelab/views/Editor.jsx` | The letter canvas itself: the full-size box with its pan, zoom, cursor and press handling | preview box | no (`useCanvasViewport` and `PathNodeOverlay` serve one path on a page, not a letter of many paths in font units) | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Plain view: a white sheet with the string in black | preview box | no | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Names and numbers at the end of the metric lines (Ascender 800, Baseline 0) | other | no (`ConstructionFrameLine` draws the line, with no name) | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Points on the path: square for a corner, round for smooth, filled when picked | control | no (`PathNodeOverlay` draws the same marks, but only for one path layer and always round) | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Curve handles: a thin line and a diamond | control | no (the same drawing is inside `PathNodeOverlay`, not on its own) | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Rings on the two ends of an open path | other | no | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Pen drawing in progress: its line and its small square points | control | no | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Nib handles on each knot: oval, arrow for the angle, two dots for width and height, triangle for the line end | control | no | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Box round the picked points: dashed line with 8 square handles | control | `SelectionOverlay` | use the KOL part |
| `src/typelab/views/Editor.jsx` | Drag-to-select rectangle | control | no (the `useMarquee` hook is for file lists and is not exported) | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Placing of the two info boxes side by side above the tool dock (the boxes are KOL's) | arrangement | no (`TypeInfoLetter` and `TypeInfoSelection` come one by one, `TypeScreenChrome` has no place for them) | KOL lacks it |
| `src/typelab/views/Editor.jsx` | Placing of the Ink bar above the info boxes | arrangement | no | KOL lacks it |

### Type lab: the Ink bar

How to open: In the type lab, open a letter and pick the Ink tool in the dock. The bar stands at the foot of the canvas.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/InkBar.jsx` | The bar: a rounded 41 high box with nib fields, style menu and three buttons in a row | other | no (its box is copied from `TypeInfoLetter` and `TypeInfoSelection`, which do not take other content) | KOL lacks it |
| `src/typelab/InkBar.jsx` | Small number field with a grey letter before it (W, H, angle), Mix when values differ | control | no (the same field is private inside `TypeInfoSelection`) | KOL lacks it |

### Type lab: left rail, the letter's layers

How to open: In the type lab, open a letter. Its layers are under the glyphs in the left rail.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/LayersPanel.jsx` | Layer row: an eye, then the name, renamed on double press, built from a tree row and a toggle | row | `LayerRow` | use the KOL part |
| `src/typelab/LayersPanel.jsx` | Foot under the list: add and remove at the left, duplicate at the right | arrangement | no | KOL lacks it |

### Type lab: right rail, Design

How to open: In the type lab, open a letter with the Design tab lit in the right rail.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/TransformationsPanel.jsx` | Position section with only X and Y | arrangement | no (`RailPosition` always adds a flip row) | KOL lacks it |
| `src/typelab/RailSections.jsx` | Ends picker: three icon buttons, with the icon and hidden word built by hand (also in the Font window and Proof) | control | `ToggleGroup` (its own `icon` and `ariaLabel`) | use the KOL part |
| `src/typelab/RailSections.jsx` | Holder that pushes a switch to the right end of its row | arrangement | `LabeledControl` (`align="end"`) | use the KOL part |
| `src/typelab/RailSections.jsx` | Row for a letter's own value (weight, contrast, width): a field and a button back to the font's value | row | no (no field row with a reset button) | KOL lacks it |
| `src/typelab/RailSections.jsx` | Kerning row: the pair, its number and a button back to 0 | row | no (no field row with a reset button) | KOL lacks it |
| `src/typelab/RailSections.jsx` | Letter section: the rows above and an Expand stroke button | arrangement | no | KOL lacks it |
| `src/typelab/RailSections.jsx` | Effects section: title, a plus with its menu, and the effect rows (the row is KOL's) | arrangement | no (`RailEffectRow` is the row only) | KOL lacks it |
| `src/typelab/RailSections.jsx` | Small mark for a live stroke or a drawn outline, with its own title tip. Not used anywhere now | other | no | KOL lacks it |

### Type lab: right rail, Animate

How to open: In the type lab, press Animate at the top of the right rail, or View, Animate.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/RailSections.jsx` | Read-only value beside a label, a text cell with an unseen border | control | `LabeledControl` (`text`) | use the KOL part |
| `src/typelab/RailSections.jsx` | Track row: the setting, its value, a bin and a keyframe diamond | row | no | KOL lacks it |
| `src/typelab/RailSections.jsx` | Easing section: one menu per track | arrangement | no (`TimelineDock` exports the easing list but draws no such section) | KOL lacks it |
| `src/typelab/RailSections.jsx` | Clip section: seconds and loop | arrangement | `RailTweaks` (the transport's own settings window also holds both) | use the KOL part |

### Type lab: Font window

How to open: In the type lab, open the file's menu at the top left and pick Font settings.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/RailSections.jsx` | Setting row: label, slider, number and a lock that Randomise obeys (without the lock also in Proof and Animate) | row | no (`RailTweaks` draws the row with no lock, and `WindowGenerator` keeps its lock to itself) | KOL lacks it |
| `src/typelab/RailSections.jsx` | Named nib: a name field with a bin, over three small fields for width, height and angle | other | no (`FieldPair` stops at two fields) | KOL lacks it |

### Type lab: Font tab

How to open: In the type lab, press the Font tab or the Font home button in the switcher.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/views/FontView.jsx` | Scrolling grid of all the font's glyphs, cells touching (the cell is KOL's) | arrangement | no (`GlyphCell` is one cell, `EditBar` keeps a four-wide grid for the rail) | KOL lacks it |
| `src/typelab/views/FontView.jsx` | Foot under the grid: add, remove, the count in the middle and a size slider | other | no (`StatusBar` has a left and a right, no middle) | KOL lacks it |

### Type lab: Proof

How to open: In the type lab, press the Proof tab or View, Proof.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/views/Proof.jsx` | Proof page: a scrolling column with its own margins and gaps | arrangement | no | KOL lacks it |
| `src/typelab/views/Proof.jsx` | One block per size: a small size caption over the paragraph | preview box | no (`TypeTester` sets one line in an installed font, not drawn letters) | KOL lacks it |
| `src/typelab/RailSections.jsx` | Right rail for Proof: the text field section over the font's settings | arrangement | no | KOL lacks it |

### Type lab: effect popovers

How to open: In the type lab, open a letter. In Effects in the right rail, press the plus, then the Ink or Tune row. Tune is also in the Tools menu.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/InkPopover.jsx` | Stack of three full-width buttons | arrangement | `ButtonGroup` (`columns={1}`) | use the KOL part |
| `src/typelab/TunePopover.jsx` | Holder that pulls the Tune sections out to the popover's edges and hides the first line | arrangement | no (`PopoverEffect` has no place for whole sections, so its padding is undone by hand) | KOL lacks it |

### Type lab: Generate window

How to open: In the type lab, Tools, Generate. A saved letter sketch in the Library opens it too.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/GenerateLetter.jsx` | Letter sheet: the letters in a line or a grid, with guide lines, empty boxes, and a press to pick | preview box | no (`WindowGenerator` only gives it the frame) | KOL lacks it |
| `src/typelab/GenerateLetter.jsx` | Proof line under the sheet: a text field and the word drawn below | preview box | no | KOL lacks it |
| `src/typelab/GenerateLetter.jsx` | Small picture of a kept sheet | tile | no (`GlyphArt` draws one letter only) | KOL lacks it |
| `src/typelab/GenerateLetter.jsx` | Read from the font: a hand-set title, over a list of fact, value and source letter | other | no (`SpecList` has two columns and tall ruled rows) | KOL lacks it |
| `src/typelab/GenerateLetter.jsx` | Picture of the letters the facts were read from | preview box | no | KOL lacks it |
| `src/typelab/GenerateLetter.jsx` | Modulation card head: setting name, its source, and a Constant button | row | no | KOL lacks it |
| `src/typelab/GenerateLetter.jsx` | Modulation card body: the list of sources to press, with its own scroll | arrangement | no (`OptionRow` is the row only) | KOL lacks it |
| `src/typelab/GenerateLetter.jsx` | Help and nothing-here lines in a hand-set 11 px text | other | `RailHint` (`docked`) | use the KOL part |
| `src/typelab/GenerateLetter.jsx` | Saved sketch: a wide picture with its name below, as a hand-made button | tile | `MediaTile` (`variant="pick"`, `aspect="16/9"`) | use the KOL part |
| `src/typelab/GenerateLetter.jsx` | Sketches part: a hand-set title over a two-column scrolling grid | arrangement | no (no grid of pick tiles; `WindowAssets` keeps its own) | KOL lacks it |

### Editor: Generate and Tune, the board

How to open: In the Editor (`#/editor`), File, New from Generate or New from Tune; or pick a layer and choose Tune in the Effects plus menu (Form under Generate gives a new form).

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/tune/TuneMode.jsx` | The dark stage with a 24 margin round the board | preview box | no | KOL lacks it |
| `src/tune/TuneMode.jsx` | Button floating at the lower right of the board: Add a reference image | arrangement | no (`EffectSourceCard` asks for media, but only for a photo effect) | KOL lacks it |
| `src/tune/Board.jsx` | The light board: fitted sheet that places the construction marks (the marks are KOL's) | preview box | no | KOL lacks it |
| `src/tune/Board.jsx` | Drop area over the whole board, a press opens a file picker | control | no (`VariableLoader` has one for fonts only) | KOL lacks it |
| `src/tune/Rules.jsx` | Drag handles on the board: a square for size, a diamond for angle, a round one for place | control | no (`OverlayShapeHandles` has round dots only) | KOL lacks it |
| `src/tune/Rules.jsx` | Handle with a line back to its true point and its name on hover | control | no | KOL lacks it |
| `src/tune/Rules.jsx` | Drawn parts on the board: circle, rectangle and line outlines you can draw, move and size | control | no | KOL lacks it |
| `src/tune/MoveStage.jsx` | Sheet that covers the board while the form moves | preview box | no | KOL lacks it |
| `src/tune/MoveStage.jsx` | Placing of the transport at the foot of the canvas (the transport is KOL's) | arrangement | `EditorShell` (its `toolbar` place, empty while this tool is open) | use the KOL part |

### Editor: Generate and Tune, right rail

How to open: In the Editor (`#/editor`), File, New from Generate or New from Tune; or pick a layer and choose Tune in the Effects plus menu (Form under Generate gives a new form).

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/tune/TuneMode.jsx` | Readout section: one grey line of text per fact | other | `RailHint` (`docked`) | use the KOL part |
| `src/tune/TunePanel.jsx` | Note that H hides the marks | other | `RailHint` (`docked`) | use the KOL part |
| `src/tune/TunePanel.jsx` | Advanced row: a label with a switch pushed to the right | row | `LabeledControl` (`align="end"`) | use the KOL part |
| `src/tune/Rules.jsx` | Rules section as a whole: rule set, tools, parts, lock | arrangement | no | KOL lacks it |
| `src/tune/Rules.jsx` | Circle, Rectangle and Line buttons, one lit while armed | control | `ToggleGroup` | use the KOL part |
| `src/tune/Rules.jsx` | Part row: name, an add, cut or flip menu, and a minus | row | `StepList` (`control` and `onRemove`) | use the KOL part |
| `src/tune/Rules.jsx` | Lock and Locks buttons side by side | arrangement | `ButtonGroup` | use the KOL part |
| `src/tune/Rules.jsx` | Help and count lines (draw a part, how many held) | other | `RailHint` (`docked`) | use the KOL part |

### Editor: Generate and Tune, left rail

How to open: In the Editor (`#/editor`), File, New from Generate or New from Tune; or pick a layer and choose Tune in the Effects plus menu (Form under Generate gives a new form).

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/tune/TuneMode.jsx` | Source section: the source row and From the library, each in its own hand-spaced list | arrangement | `NavRow` (it already sets itself out in a rail section, so the holders are not needed) | use the KOL part |
| `src/tune/Rules.jsx` | Yours: kept rule sets in a hand-spaced list | arrangement | `NavRow` (same reason) | use the KOL part |
| `src/tune/Rules.jsx` | Line shown while Yours is empty | other | `RailHint` (`docked`) | use the KOL part |
| `src/tune/Rules.jsx` | Two-column grid of the rolled forms | arrangement | no (no grid of pick tiles) | KOL lacks it |
| `src/tune/Rules.jsx` | No form: grey text in the place of a tile | tile | `MediaTile` (`variant="pick"`, `disabled`) | use the KOL part |
| `src/tune/TunePanel.jsx` | Two-column grid of the 24 rolls | arrangement | no (no grid of pick tiles) | KOL lacks it |
| `src/tune/TunePanel.jsx` | Picture in a roll tile: the form on its coloured ground (the tile is KOL's) | preview box | no | KOL lacks it |

### Editor: Library window for marks

How to open: In Generate, From the library in the right rail. In Tune, From the library in the left rail.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/tune/LibraryPicker.jsx` | Window body: search field over a three-column grid of marks | dialog | no (`WindowAssets` has a logo grid, with no search and a fixed title) | KOL lacks it |
| `src/tune/LibraryPicker.jsx` | Light padded ground behind each mark in its tile | preview box | no (`WindowAssets` draws the same ground only for its own logos) | KOL lacks it |
| `src/tune/LibraryPicker.jsx` | Loading and could-not-be-read lines | other | `RailHint` (`docked`) | use the KOL part |

### Editor: Locks window

How to open: In Generate, set Rule set to your own parts, draw parts, press Lock, then Locks. The keys are Option, Command and comma.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/tune/Rules.jsx` | Relation row: a sentence that wraps, a could-not-hold note, and a switch | row | no (`LabeledControl` cuts the words short at this size) | KOL lacks it |
| `src/tune/Rules.jsx` | Measure row: name, a grey state word (free, locked, held) and a switch | row | no (`LabeledControl` puts its note beside the label, not beside the switch) | KOL lacks it |

### Not on any screen: the old letter canvas and frame

How to open: No way in: nothing in the app imports these files. They look ready to retire, so check that before KOL builds anything for them.

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/typelab/canvas/Canvas.jsx` | Old string canvas: the box with pan and zoom, and a two-level grid | preview box | no | KOL lacks it |
| `src/typelab/canvas/Canvas.jsx` | Old point, handle and nib marks, and metric line names | control | no | KOL lacks it |
| `src/typelab/canvas/Canvas.jsx` | Old blinking caret | other | no | KOL lacks it |
| `src/typelab/views/Frame.jsx` | Bordered 16:9 frame round a letter | preview box | no | KOL lacks it |
| `src/typelab/views/Frame.jsx` | Companion letters with a caption under the letter | arrangement | no | KOL lacks it |
| `src/typelab/views/Frame.jsx` | Holder that fits the frame to the room it has | arrangement | no | KOL lacks it |
| `src/typelab/Specimen.jsx` | A string drawn as one picture | preview box | no (`GlyphArt` draws one letter only) | KOL lacks it |

### Not on any screen: the old Tuner's Export window

How to open: No way in: nothing imports fxr's file. The KOL window it wraps is used elsewhere (`src/lyr/LyrExport.jsx`).

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/tune/WindowExportFrame.jsx` | Two buttons side by side under the settings: Use in a new design, Export animation | arrangement | `ButtonGroup` | use the KOL part |

### Nothing of its own

None. All 21 files have at least one piece.

## Other screens

A box KOL only leaves an empty place for counts as "KOL lacks it". Checked against kol-ds-ui as it stands (kol-component 0.479.0, kol-shell 0.193.0); fxr has 0.476.0 and 0.192.1 installed. Not run: read from the code only.

### The signed-out landing, and the demo it starts

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/landing/Landing.jsx` | The frame that stacks the demo bar over the whole app and gives the app the rest of the height | arrangement | no (`DemoBar` in kol-shell is the bar only) | KOL lacks it |

How to open it: On the dev server at `/home` (a path, not a hash), or main menu, Landing. On the live site it is what a signed-out person gets at `/`. The demo opens with Try the demo.

### FX, the picture effects screen

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/fx/FxScreen.jsx` | Full-height screen box that clips the editor frame | arrangement | `ChassisEditor` fills its parent, so the box is only a clip | use the KOL part |
| `src/fx/FxScreen.jsx` | Left rail head: the file name with its menu, and the Saved, Not saved or Not saved yet line with a check, hand-spaced with negative margins | row | no as a part of its own. The same head is drawn inside `DeckScreenChrome` and again inside `TypeScreenChrome` | KOL lacks it |
| `src/fx/FxScreen.jsx` | Right rail head: a box round `RightRailTop` and the six effect tabs, with the tabs' gaps and padding overridden by hand so they fit 288 | arrangement | no (`TabsRow` track has no tighter step) | KOL lacks it |
| `src/fx/FxScreen.jsx` | Floating bar at the top right of the picture: Record with its menu, Capture, Copy link, Settings | toolbar | `ToolRail` with `ToolSplit` (kol-shell, kol-component) | use the KOL part |
| `src/fx/FxScreen.jsx` | Recording mark at the top left of the picture: an icon and a word | other | `Badge` with `icon` | use the KOL part |
| `src/fx/FxScreen.jsx` | Box round the picture that the floating bar and the recording mark are pinned to | arrangement | no (`ChassisEditor` has a canvas slot but no corner slots) | KOL lacks it |
| `src/fx/Stage.jsx` | The picture's box: fills the stage, takes a dropped file, answers a double press | preview box | no | KOL lacks it |
| `src/fx/Stage.jsx` | The wash over the picture while a file is dragged on it | other | no (each KOL part that takes files draws its own) | KOL lacks it |
| `src/fx/Stage.jsx` | Small floating bar at the bottom right: Frame the model, Reset the view | toolbar | `ToolRail` with `ToolSplit` | use the KOL part |
| `src/fx/SourceRail.jsx` | The left rail's column of sections | arrangement | `Rail` stacks its sections itself (Morfx already relies on it) | use the KOL part |
| `src/fx/SourceRail.jsx` | Upload and Library, two equal buttons side by side | row | `ButtonGroup` with `columns={2}` | use the KOL part |
| `src/fx/SourceRail.jsx` | The quiet line about dropping files | other | `RailHint` with `docked` | use the KOL part |
| `src/fx/SourceRail.jsx` | The list of 3D shapes, pulled outward by hand | row | `NavRow` inside `LabeledControlSection`; the section already steps the rows outward | use the KOL part |
| `src/fx/SourceRail.jsx` | The list of files you brought, the same hand-made list again | row | `NavRow` inside `LabeledControlSection` | use the KOL part |
| `src/fx/EffectsRail.jsx` | The right rail's column of sections | arrangement | `Rail` stacks its sections itself | use the KOL part |
| `src/fx/EffectsRail.jsx` | Add an effect: a plus button wired by hand to a menu | control | `Menu` with its own `trigger` | use the KOL part |
| `src/fx/EffectsRail.jsx` | Preset picker with previous and next buttons | control | `InputGroup` of Button, `MenuDropdown`, Button, as KOL's own `KineticPanel` does it | use the KOL part |
| `src/fx/EffectsRail.jsx` | Randomise and Reset, two equal buttons side by side | row | `ButtonGroup` with `columns={2}` | use the KOL part |
| `src/fx/EffectsRail.jsx` | Palette picker with previous and next buttons, the same row again | control | `InputGroup` of Button, `MenuDropdown`, Button | use the KOL part |
| `src/fx/EffectsRail.jsx` | A palette colour with its remove button | row | `FieldPair` with `span` and `trailing`, holding `ColorInputRow` and `RailAct` | use the KOL part |
| `src/fx/EffectsRail.jsx` | The effect stack (Post Process): a row per effect with name, eye, up, down and remove, the first row written out a second time | row | `StepList` with `variant="labs"`: lit row, eye, own buttons, and drag to reorder | use the KOL part |
| `src/fx/EffectsRail.jsx` | The quiet line under an empty stack | other | `RailHint` with `docked` | use the KOL part |
| `src/fx/Rows.jsx` | A setting's row built from a schema: modulation dot and name, then slider, switch, menu, colour or text | row | no. `RailTweaks` draws a schema's rows but has no modulation dot; only `WindowGenerator` (`bindDot`) and `PopoverEffect` (`dot`) do, and they are a window and a popover | KOL lacks it |
| `src/fx/Rows.jsx` | The word Modulated in place of the control while a setting is bound | other | no (same gap as the row) | KOL lacks it |
| `src/fx/Rows.jsx` | The switch pushed to the right end of its row | arrangement | `LabeledControl` with `align="end"` | use the KOL part |
| `src/fx/Rows.jsx` | The indented box under a bound setting that holds its modulation | arrangement | no | KOL lacks it |

How to open it: `/#/fx` for a new file, `/#/fx/<id>` for a saved one. Also main menu, Screens, FX.

### Morfx, type under a field

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/morfx/MorfxScreen.jsx` | Full-height screen box that clips the editor frame | arrangement | `ChassisEditor` fills its parent, so the box is only a clip | use the KOL part |
| `src/morfx/MorfxScreen.jsx` | The quiet line that lists the font's axes | other | `RailHint` with `docked` | use the KOL part |
| `src/morfx/MorfxScreen.jsx` | The fixed 160 high box round the falloff curve | preview box | `Bezier` with `aspect` sizes itself | use the KOL part |
| `src/morfx/MorfxScreen.jsx` | The stage: the frame centred, 32 in, 64 from the top so the bar clears it | arrangement | no (`CanvasEditor` centres a frame but adds its own border, ratio label and 1080 scale) | KOL lacks it |
| `src/morfx/MorfxScreen.jsx` | The box round the drawing that catches a drag on the field's handles | preview box | no | KOL lacks it |
| `src/morfx/MorfxScreen.jsx` | Floating bar at the top right: Play, Show the field, Capture, Record loop. The same hand-made bar as FX | toolbar | `ToolRail` with `ToolSplit`; `Transport` if the time is wanted too | use the KOL part |

How to open it: `/#/morfx`. Also main menu, Screens, Morfx.

### Decks, the slides screen

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/deck/DeckScreen.jsx` | The slide's name as the right rail's title, a double press renames it | control | no (`EditorRightRail` takes a title but cannot rename it; `ButtonSplit` can, but is a button with a menu) | KOL lacks it |
| `src/deck/DeckScreen.jsx` | A hidden file field for picking a picture | control | `pickImage`; it takes a longer side in px, but does not hand back the picture's size, which this needs to place it | use the KOL part |
| `src/deck/DeckStage.jsx` | The editable slide: its rounded 8 box, scaled to the zoom, with the crosshair while a tool is on | preview box | no (`DeckScreenChrome` takes it as `stage`) | KOL lacks it |
| `src/deck/DeckStage.jsx` | The pink snap lines while a layer is moved, colour written in the file | other | no (`CanvasGuides` are ruler guides you drag) | KOL lacks it |
| `src/deck/DeckStage.jsx` | Typing on the slide: a bare text field over the layer that grows with its words | control | no | KOL lacks it |
| `src/deck/SlideThumb.jsx` | A slide's thumbnail: a 16 by 9 box that measures itself and scales the slide. Used in the slides list, the grid, New slide and Present | tile | no. `MediaTile`, `WindowNewSlide` and `PresentChrome` frame it, but all ask the app to draw it | KOL lacks it |
| `src/deck/SlideRenderer.jsx` | The dashed box that stands for a picture not picked yet | preview box | no (`AssetPlaceholder` marks a missing asset, with words) | KOL lacks it |
| `src/deck/RailDeckInserts.jsx` | The insert list: groups of rows to press or drag on to the slide, the row's height and weight overridden by hand | row | no as a list. `TreeRow` is the row; `LeftRail` only leaves an empty place for `inserts`. `src/editor/ui/RailInserts.jsx` is a second copy | KOL lacks it |

How to open it: `/#/deck` for a new deck, `/#/deck/<id>` for a saved one. Also main menu, Screens, Deck. The Text, Shapes and Inserts rail opens from the switcher or Shift T, Shift R, Shift I. The frame itself is already KOL's `DeckScreenChrome`.

### The Editor's canvas, typing in a text layer

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/components/styleguide/TypeBlock.jsx` | The text layer turned into a field you type in, with its caret, select all, and Escape to end. How the letters look at rest is the engine's output and is not counted | control | no | KOL lacks it |

How to open it: `/#/editor`, then the Text tool, or a double press on a text layer. Used by `src/editor/compose/LayerRenderer.jsx`.

### Dev page: the construction marks

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/pages/DevConstruction.jsx` | The page: a bar of controls over a scrolling area | arrangement | `PageDocked` (kol-shell): a title, its actions, and what scrolls under them | use the KOL part |
| `src/pages/DevConstruction.jsx` | The 50, 100 and 200 percent buttons, the picked one filled by swapping variants | control | `ToggleGroup` | use the KOL part |
| `src/pages/DevConstruction.jsx` | The construction sheet: KOL's construction marks set out on a coloured ground | preview box | no as a sheet (every mark on it is KOL's `ConstructionForm` set) | KOL lacks it |

How to open it: `/#/dev/construction`, dev server only, by address. No menu names it.

### Dev page: the new pieces list

| File | Piece, in plain words | Kind | KOL has it? | Verdict |
|---|---|---|---|---|
| `src/pages/DevNew.jsx` | The list's column with its own padding and gaps | arrangement | `Rail` with `LabeledControlSection` | use the KOL part |
| `src/pages/DevNew.jsx` | The count line, such as 3 of 94 | other | `RailHeader` with `subtitle` | use the KOL part |
| `src/pages/DevNew.jsx` | A group's head: its name, and its count at the right | row | `LabeledControlSection` with `label` and `end` | use the KOL part |
| `src/pages/DevNew.jsx` | A piece's row with an on and off switch that does not also pick the row | row | no (`OptionRow` takes the switch as `trailing`, but the press on it has to be stopped by hand) | KOL lacks it |

How to open it: `/#/dev/new` or `/#/dev/new/<piece id>`, dev server only, by address. No menu names it. The rest of the screen is Labs.

### Nothing of its own

- `src/landing/Piece.jsx`: one bare canvas a drawing engine paints. `AppLanding` gives it its box.

Partly not counted: `src/deck/SlideRenderer.jsx` draws the slide document itself (its text, pictures and rules), which is the engine's output. Only its empty picture box is listed above.

The other 12 `.jsx` files in these folders write no markup tags, so they are outside the 16.



## Running it

- Command: `pnpm dev` in kol-fxr. It prepares the local database, then starts the account server on 8787 and the app. `pnpm dev:app` is the app alone, with no Sign in.
- Address: `http://localhost:5165` (the port in `vite.config.js`; the next free one if it is taken). It also answers on the local network.
- On the dev server the plain address opens the app, signed in or not.

Paths (`src/App.jsx`, `src/landing/boot.js`):

| Path | What opens |
|---|---|
| `/` | The app on Home. On the live site, signed out: the landing |
| `/home` | The landing. `?signin`, `?invite=` and `?piece=flow, flock, packing, layered, smoke or spiral` also work |
| `/docs` and `/docs/<folder>/<page>` | The docs site |
| `/output` | The output window. `?view=output` goes there too |
| `/signin`, `/join`, `/account` | Old addresses, sent to Home with the Sign in window |
| `/labs`, `/editor`, `/fx` and the other old screen paths | Sent to the same name on the hash |

Screens in the app, on the hash (`src/editor/KolboxView.jsx`, `src/App.jsx`):

| Address | Screen |
|---|---|
| `/#/home`, `/#/home/designs`, `/#/home/library`, `/#/home?place=<id>` | Home and its places. `/#/home` is rewritten to `/` |
| `/#/library`, `/#/library/<kind>`, `/#/library/<kind>/<id>` | Library |
| `/#/media` | Media |
| `/#/editor` | Editor |
| `/#/labs` | Labs (`?preset=` and `?cat=` before the hash pick a piece) |
| `/#/morph` | Morph |
| `/#/randomiser` | Randomiser, which can open as a tab in Labs |
| `/#/write`, `/#/write/<id>` | Write |
| `/#/type`, `/#/type/<id>` | Type |
| `/#/tune`, `/#/tune/<id>` | Tuner |
| `/#/fx`, `/#/fx/<id>`, either with `?s=<settings>` | FX |
| `/#/morfx` | Morfx |
| `/#/deck`, `/#/deck/<id>` | Decks |
| `/#/settings` | Settings, over the screen you were on |
| `/#/dev/construction` (any `/#/dev` address) | Construction marks, dev server only |
| `/#/dev/new`, `/#/dev/new/<piece id>` | New pieces list, dev server only |
| `/#/monitor` | Old address, sent to Home's Patches |

The main menu under the mark lists the screens under Screens. Option and a digit opens Home, Library, Editor, Labs, Randomiser, Morph and Settings, 1 to 7. At phone width FX, Morfx, Decks, Type, Tuner and the dev pages show a card in place of the screen.
