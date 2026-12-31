# Plan: what was left, one Clouds, and Generate without a new file

**Raised:** 2026-12-31, his review of the closing report of `plan-2026-12-31-fills-effects-tuner.md`. His words are quoted in the table below.
**Status:** W1 to W4, 5.1, 6.2 and 6.3 built and published 2026-12-31 (kol-icons 0.90.0, kol-component 0.483.0, both in kol-fxr). Open: 5.2 his paste, then 5.3 and 6.1, then 5.4 his Publish click. Phase log: `docs/operations/09-phase-log/2026-12-31-after-his-review.md`. W7 (four things the first close left open) is being built.
**Shape:** W › phase › list.
**Laws carried:** KOL owns all UI and kol-fxr holds none. An existing part is extended before a new one is made. A saved file opens as it did. Nothing is deleted. A box in the loop is ticked only when its line is true; an owed item stays unticked.
**How a phase closes:** on its line, read in the code. No checks and no validates per phase, on his word. A line marked (picture) or (recording) is made once, when every lane has ended.

## What he said

| No. | His words | Phase |
|---|---|---|
| R1 | "Page wouldnt have a shader obviously it just takes solid" | 1.1 |
| R2 | "why would frame not offer shader?" | 1.1 |
| R3 | "did you ever find out why figma has the 2 types?" and "you should read the docs before answering" | Answered under Read |
| R4 | "how are you saying you are done when you clearly have this left" | The loop's rule, and every phase here |
| R5 | "what are shader colors? i have never heard of this" | 1.2 |
| R6 | "I also thought we could unify labs clouds and shader clouds?" | 1.3 |
| R7 | "why is New Generate file or New Tuner bla like this? ... why wouldnt you just open it in overlay and underneath is the already open file?" then "i like your idea probably" | 2.1, 2.2 |
| R8 | "again why are you listing this instead of fucking doing something about it?" then "ok" | 4.2 |
| R9 | "do i not need to cut between files? you never asked or told me to do that" | 5.1, 5.2 |
| R10 | "why is this going in but other stay in the file, what is the logic?" | W5 |

## Read 2026-12-31

- **Figma's two shaders** (help.figma.com, Find and use shaders). A shader fill makes its own picture and sits in Fill, in place of the colour. A shader effect takes what the layer already draws and changes it, sits in Effects, and several can be stacked. fxr is split the same way now, so nothing here changes it.
- **Frame:** a shader fill is drawn only for a shape or a path (`hasSourceFill`, `src/editor/compose/layerModel.js`), and the frame's picker is given Solid, Gradient and Image (`BOX_KINDS`, `src/editor/shell/properties/Canvas.jsx`). The page uses the same list.
- **Labs:** a setting that is a colour with an opacity, or a ramp, has no row in `src/editor/labs/Params.jsx`. So Clouds' Cloud, Shadow and Sky colours cannot be changed in Labs.
- **Clouds twice:** Labs has `drift-air` (Clouds, Cumulus, Storm, Mist, Cirrus, Aurora), drawn by the 3D engine with named palettes. The new `shader-clouds` uses the same noise with his own colours. Water has the same pair: `drift-water` Caustics and `shader-water-caustic`.
- **Generate:** the layer's right-click Form already opens the tool over the open file (`addForm`, `src/editor/shell/tune/forms.js`). Only File, New from Generate and New from Tune make a file. Form adds its layer first, so Cancel leaves a layer behind.
- **Align:** the last report was wrong. Align does not overwrite keys: it skips a layer whose X or Y is keyed (`alignSelected`, `state.jsx`, reads only plain numbers). A flip is not a keyed value.
- **Rack:** the empty boxes are fxr's Stand-ins, empty slots kept for parts the library lacked. The library's Analog page has `FlipToggle`, `JackSocket` and `LED` now.

## W1: Fills, Labs and Clouds

### 1.1 A frame's fill is a rectangle's fill (R1, R2)

- A frame offers the same kinds as a rectangle, and draws them under its layers, cut to its corners, on the canvas and in the export.
- Review: this is not one list. A frame's fill is painted as a CSS background (`LayerRenderer.jsx:781`), and a shader is a live canvas that only a shape or a path carries (`hasSourceFill`). The frame gets the same carrier, and `frameBoxSvg` in `build.js` gets it for the export.
- The page offers Solid alone. A page saved with a gradient or a picture still draws it.
- **Closes when:** (picture) a frame with Clouds as its fill and a layer on top, on the canvas and exported.

### 1.2 Every shader setting has a row in Labs (R5)

- Labs draws a colour with opacity, and a ramp, with the KOL rows the Fill picker uses.
- The Shader type gets its icon in Labs' rail: `paint-shader`, new in kol-icons (4.1), in place of `wave`.
- **Closes when:** every setting of the eight shaders has a row in Labs, read setting by setting from their lists. (picture) Clouds in Labs with its three colours.

### 1.3 One Clouds (R6)

- `shader-clouds` is the one that stays: it has free colours, and it does not take one of the browser's few 3D canvases. It gains wind, direction, softness and grain from the other.
- Clouds, Cumulus, Storm and Mist become its presets, matched by eye to today's. Cirrus and Aurora are other pictures and stay in Drift.
- Water caustic goes the same way: one piece, today's Caustics as its preset.
- The old pieces leave the lists only. A saved file that holds one draws and edits as it did.
- Review: lost with the old Clouds is the pointer that steers it (`DriftEngine.setPointer`, the Mouse switch). The new one gets a Mouse switch that moves its centre, or he strikes it.
- Review: the Drift engine stays: Water's waves and ripples, Cloth, Cirrus and Aurora use it, and so does `src/pages/DevNew.jsx`.
- **Closes when:** Labs and the Fill picker list Clouds once and Water caustic once. (picture) the four old Clouds and Caustics beside the new presets.

## W2: Generate and Tune open over the file

### 2.1 No new file (R7)

- New from Generate and New from Tune leave the File menu. Form… and Tune… are in Tools, by the names the layer menu has; Generate… there is another window.
- Both open full view over the open file, the same on the infinite canvas and in a fixed size file (LYR).
- Tune works on the selected layer. With nothing selected it asks for a picture or an SVG, as today.
- Review: `MenuBar.jsx` is the only caller of `newFormFile`; Home has no such entry. `setFormIntent` and the `FormIntent` reader in the Editor go with it. The type lab's own Tune is another tool and is not touched.
- **Closes when:** no menu entry makes a file to open the tool, and `newForm.js`, `setFormIntent` and `FormIntent` have no caller and are retired.

### 2.2 Done adds, Cancel leaves nothing

- The layer is made on Done, as one undo step, in the open frame or on the page. Cancel gives back the file as it was.
- The open settings are still kept with the file until Done or Cancel, so a reload brings the tool back.
- Review: the tool and its kept entry are tied to a layer today (`openTune(layer)`, `keptForms` holds `layerId` and `path`, Done stops when the layer is gone). Both learn a form with no layer yet: the entry holds the frame it will land in, and Done makes the layer.
- The Back and Forward fault goes with the new file. Open as LYR file still makes one, so its Back and Forward are read too, and the draft is tied to its own file if it has the same fault.
- **Closes when:** (recording) Form… over an open file, Cancel, the layer list unchanged; Form… again, a reload, Done, one new layer; one undo takes it away.

## W3: Keyframes on what still lacks them

### 3.1 Diamonds

- Frames, several selected layers, single corner radii, and a generator's dropdowns and switches get the diamond. A dropdown or switch changes at its key, with nothing in between.
- With several layers, a press sets a key on each layer at that layer's own value.
- W and H of a path or a group have none, since their points do not follow a keyed size.
- **Closes when:** each of the four has a diamond that sets and removes a key, read in the code. (recording) a key on a frame's X and on two layers at once.

### 3.2 Arranging reads the playhead

- Align and distribute read a keyed layer where it stands now, and set a key at the playhead.
- Review: the same skip is in five more places in `state.jsx`, each testing for a plain number: moving a frame with its layers (1281), ungroup (1670), group (1737 to 1747), frame selection (1792 to 1835), paste with an offset (2389). All seven go through one helper that reads the value now and writes a key.
- Drags on the canvas already do this (`keyedWrite`).
- **Closes when:** those seven places call the helper, and no other line in `state.jsx` tests a layer's x for a plain number before moving it. (recording) align on a keyed layer.

## W4: KOL

### 4.1 The parts it lacks

- `RailPosition`, `RailLayout` and `RailAppearance` take a node at a field's end, so kol-fxr drops its own copies of those rows (`Keyed.jsx`). `RailSizeRow` and `FieldPair` have `trailing` already; this hands it through per field.
- The icon `paint-shader` in kol-icons, used by `PickerFill`'s Shader kind.
- `PopoverEffect`'s name can call the app in place of opening a menu.
- **Closes when:** kol-fxr builds no Position, Layout or Appearance row of its own.

### 4.2 The release (R8)

- It carries 4.1 and what already waits: names in the Tuner's Read and View no longer cut, and no gradient menu with one choice. fxr drops its rule that hides that menu.
- His go on this plan is his word for this one release: kol-component, kol-theme and kol-icons.
- Review: only lane D's rows wait for it. Lanes B and C start at once.
- **Closes when:** `npm view` reads the new version, kol-fxr has it, and (picture) Read and View show whole words.

**Built 2026-12-31.** kol-icons 0.90.0 and kol-component 0.481.0, then kol-component 0.482.0 for Mixed in the rail rows (several layers), all on npm and in kol-fxr. kol-theme had no change against 0.318.0 on npm, so it was not released. fxr's rule that hid the gradient menu is in its `_local/retired/205-gradient-menu-hide-rule/`.

## W5: fxr's parts go into the KOL library

His ruling 2026-12-31: "fxr UI in full belongs to DS" and "either design tools go in the kol-ds-ui file and compositions of rails, windows and panels and full views stay where they are". So: every part goes into the kol-ds-ui file, and fxr's file keeps only the screens built from them. The rack alone was not consistent.

### 5.1 Every master in fxr's file is sorted (R9)

- An agent reads every page of fxr's file (`uaSKxmR49yOgWg9c3fTwpi`): Parts (Frame, Panels) and Screens. Each master is put in one of three: a part that goes to KOL, a screen that stays, or a copy of a part the library already has.
- A part is a design tool, a control, a rail, a window or a panel. A screen is a full view put together from parts.
- A copy of a part the library has is not moved: fxr's screens are pointed at the library's.
- The parts that go are gathered into sections in fxr's file, one section for each page of the library they land on (Analog, Canvas, Color, Time, Foundry and the others), each with every master it uses inside it. The rack section that exists is one of them.
- Nothing is redrawn and nothing is deleted. A part that differs from KOL's code is named, not changed.
- **Closes when:** a table in this plan lists every master in fxr's file with its sort, and each section's URL beside the library page it goes to.

**Built 2026-12-31.** 211 masters in fxr's file: 89 parts, 20 screens, 102 copies of parts the library has. Every master's row is in `_local/tmp/622-figma-sort/table.md`. The sections to paste, each on fxr's Panels page:

| Section | Masters | Parts | Copies and samples | Section URL | Library page | Library page URL |
|---|---|---|---|---|---|---|
| To KOL library: rack | 63 | 54 | 9 | https://www.figma.com/design/uaSKxmR49yOgWg9c3fTwpi/?node-id=473-9045 | Analog | https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/?node-id=60-2965 |
| To KOL library: Organisms | 28 | 21 | 7 | https://www.figma.com/design/uaSKxmR49yOgWg9c3fTwpi/?node-id=482-53226 | Organisms | https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/?node-id=114-7403 |
| To KOL library: Layouts | 4 | 4 | 0 | https://www.figma.com/design/uaSKxmR49yOgWg9c3fTwpi/?node-id=482-53227 | Layouts | https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/?node-id=126-4336 |
| To KOL library: Files | 6 | 5 | 1 | https://www.figma.com/design/uaSKxmR49yOgWg9c3fTwpi/?node-id=482-53228 | Files | https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/?node-id=126-4330 |
| To KOL library: Phone | 5 | 3 | 2 | https://www.figma.com/design/uaSKxmR49yOgWg9c3fTwpi/?node-id=482-53229 | Phone | https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/?node-id=126-4335 |
| To KOL library: Foundry | 2 | 2 | 0 | https://www.figma.com/design/uaSKxmR49yOgWg9c3fTwpi/?node-id=482-53230 | Foundry | https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/?node-id=163-8275 |

No section for Canvas, Color or Time: fxr has only copies or whole stages of those.

All 23 parts of the ticket's section 1 already have a set in the library, so none of them needs the paste. Not explained: the file holds 10 more placed instances on Panels than the count before plus the 12 added. Not run: the audit, whose script is too long for one call.

### 5.2 His paste

An agent cannot move drawings between two Figma files, so this one step is his. It waits for 5.1's table.

1. Open a section's URL from the table and click its title.
2. Copy it (Cmd+C). Copy and not cut, so fxr's screens keep their parts until 5.3 has swapped them.
3. Open the library page named beside it, click the empty canvas right of the last section, and paste (Cmd+V).

- **Closes when:** every section in the table is on its library page.

### 5.3 The pasted parts become the library's

- Empty stand-in boxes are swapped for the library's own jack, toggle, light, fader and icon button. Each part is then read against KOL's code.
- Colours and text are tied to the library's variables and styles.
- fxr's originals become instances of the library's, and the emptied sections go to fxr's trash page.
- A KOL part with no drawing (12 rack modules, and what 5.1 finds) is drawn from the code.
- **Closes when:** no box in a pasted section is empty, fxr's file holds no master that is a part, and the audit reads 0 errors on both files.

### 5.4 Publish

- His click in Figma, after 5.3. The ticket `FigmaLibraryRebuildLostParts` closes with it.

## W6: The ticket and the lobby

Added 2026-12-31, his words: "include tikets and clearing lobby".

### 6.1 The ticket's own lists (`FigmaLibraryRebuildLostParts`)

- 5.4 closes the ticket, and the ticket closes on three lines of its own. W5 covers the parts that come over from fxr's file; this phase covers the rest.
- Section 1: each of its 21 parts, with RailResize and RailResizeSplit, is a master in the library, by W5's paste or drawn from the code.
- Section 2: each of its 33 rows gets its prop, variant or slot as the code draws it.
- Section 3: the sets, inner parts, `ui/selected`, the two text styles and the four solid glyphs are published.
- A row that is not built is ruled out by name, by him, in the ticket.
- By `kol-figma-agent`, after 5.3, so nothing is drawn that the paste brings.
- **Closes when:** every row of the ticket's sections 1, 2 and 3 reads built or ruled out in the ticket, and the audit reads 0 errors on the library.

### 6.2 What kol-fxr's answer left here

- `KolRelease1231-windows-and-parts` came back closed with one thing owed: the gradient menu with one choice. 4.2 releases it and fxr drops its rule.
- **Closes when:** 4.2 is closed and kol-fxr's `src/editor/kolbox.css` has no rule that hides that menu.

### 6.3 The lobby is cleared

- Each of the 24 receipts in `lobby/outbox/` is read against its own repo's ledger and its Last known line is set to what the ledger says.
- A receipt its repo has closed, with nothing owed here, moves to the history's `outbox/`. Three read closed today: `KolNames1231-fxr`, `SelectionRadiusHandlesAndPixelSnap`, and `KolRelease1231-windows-and-parts` after 6.2.
- A receipt that still waits on its repo stays. Nothing is filed again and no other repo's ledger is written.
- `FigmaLibraryRebuildLostParts` moves to the history with its row when 5.4 is done, and kol-fxr is told.
- **Closes when:** no receipt in `lobby/outbox/` reads closed, each Last known line equals its repo's ledger, and after 5.4 `lobby/inbox/` is empty.

## W7: What the first close left open

Added 2026-12-31. The goal was closed with these four open and he called it out: "you are doing it again".

### 7.1 A colour's code is whole beside a diamond

- A colour row that also carries a keyframe diamond cuts its code in a 240 rail: the Editor's Fill row, and a generator's colour row with the timeline open. The row is made to fit in KOL, with no second look for it.
- **Closes when:** in both rows, at a 240 rail with the diamond showing, the code field of a six character code scrolls no wider than it is (`scrollWidth` equals `clientWidth`). (picture)

### 7.2 The type lab's X and Y row is KOL's

- `RailPosition` can leave out its rotate and flip row. `src/typelab/TransformationsPanel.jsx` draws its Position with it.
- **Closes when:** a search of kol-fxr's `src/` finds no Position section built from `FieldPair` and `Input`.

### 7.3 Clouds' Mouse and Wind, in motion

- Mouse moves the centre while playing and while paused. Wind moves the clouds in its Direction.
- **Closes when:** (recording) with Mouse on, two pointer places give two different frames, playing and paused; with Wind up, two frames a second apart differ and the drift runs in the set Direction.

### 7.4 Form and Tune in a fixed size LYR file

- **Closes when:** (recording) in a file opened as LYR: Form…, Cancel, the layer count is unchanged; Form…, Done, one more layer; one undo takes it away; the same for Tune… on a selected layer.

## Decided here, for him to strike

- Water caustic is made one the same way as Clouds, though he named only Clouds.
- The page offers Solid alone, where today it also offers Gradient and Image.
- The menu words are Form… and Tune…, since Tools already has a Generate… that opens another window.
- The new Clouds gets a Mouse switch, so nothing the old one did is lost.

## The loop

- [x] 4.1 The parts it lacks
- [x] 4.2 The release
- [x] 1.1 A frame's fill is a rectangle's fill
- [x] 1.2 Every shader setting has a row in Labs
- [x] 1.3 One Clouds
- [x] 2.1 No new file
- [x] 2.2 Done adds, Cancel leaves nothing
- [x] 3.1 Diamonds
- [x] 3.2 Arranging reads the playhead
- [x] 5.1 Every master in fxr's file is sorted
- [x] 6.2 What kol-fxr's answer left here
- [x] 6.3 The lobby is cleared, but for the ticket itself
- [x] The pictures and recordings, made once by the main thread
- [x] R1 to R9 read one by one against what was built
- [x] 7.1 A colour's code is whole beside a diamond
- [x] 7.2 The type lab's X and Y row is KOL's
- [x] 7.3 Clouds' Mouse and Wind, in motion
- [x] 7.4 Form and Tune in a fixed size LYR file

Outside the loop: 5.2 is his paste, 5.3 and 6.1 start after it, 5.4 is his click, and the ticket leaves the inbox after it.

## Who does what

| Lane | Work | Files it owns |
|---|---|---|
| Main | 4.2, 6.2, 6.3, the pictures, the ticks | versions, changelogs, `lobby/` |
| A | 4.1 | `packages/component` |
| B | 1.1, 1.2, 1.3 | `src/loops`, `src/editor/labs`, `ui/paintHost.jsx`, `ui/shaderRows.js`, `compose/layerModel.js`, `build.js`, `paintFill.js`, `LayerRenderer.jsx` |
| C | 2.1, 2.2 | `src/lyr`, `src/editor/shell/tune`, `MenuBar.jsx`, `layers/LayerMenu.jsx` |
| D, its row swap after 4.2 | 3.1, 3.2 | `src/editor/params`, `shell/Properties.jsx`, `shell/properties`, `compose/state.jsx` |
| E | 5.1 now, 5.3 and 6.1 after his paste | Figma, by `kol-figma-agent` |

B hands D its one line in `Canvas.jsx` (`BOX_KINDS`), and D gives B the diamond for Labs' rows in `Params.jsx`. Review: `compose/state.jsx` is D's, and C needs the draft's `forms` block in it (near line 2540): C names the change and D writes it. All agents run on Opus.
