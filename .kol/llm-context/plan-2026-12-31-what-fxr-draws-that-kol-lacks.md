# Plan: KOL and fxr, everything open on 2026-12-31

**Raised:** 2026-12-31, his word on the list and then on the review page (`_local/tmp/631-fxr-lacks-doc/`). Points verbatim: "take this list"; "fucing a dude use your head see the context and thik!!"; "is this not just a button group? almost?"; "all these chevrons are the same size, so something is off at ours"; "the row above is bullshit, you are looking for layout maybe?"; "Auto layout row aligned to the top is bullshit as well, this is auot layout" (Figma's row, top aligned); "does this not just go into the selector, why make a component for it?" (the diagonal); "surely this can be selection frame variatn or something?" (Morfx); "you wanna make another output component?" (the Deck slide); "thats how it should look in typelab" (the caret with a triangle at each end); the Figma pictures of the effect window and the Shader effects grid for the shape picker.
**Status:** W1 built 2026-12-31, not published. Open: W2 to W15. One goal runs it all.
**Shape:** W › phase › list.
**Source:** the second scan, `kol-fxr/docs/documentation/00-overview/03-ui-fxr-still-draws.md`, rows marked `KOL lacks it`.
**Laws carried:** ARCHITECTURE §8 (one component set, a theme is values only), §10 (KOL owns the UI), §11 (gates and wide checks last), §12 (fxr is the origin). His rule from this plan: KOL does not grow a prop to keep an app's own deviation; where a shipped part is close, the app takes it as shipped. Figma's own layout is not a deviation. A part that ships unseen gets its row in `showcase-owed.md` and its line in `figma-owed.md`.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks.

## W1: KOL gains what Figma or his word asks for

### 1.1: The dashed diagonal is the selector's: ✅ built 2026-12-31
- `SelectionOverlay` corner build takes `diagonal`, `down` or `up`.
- Acceptance: with `diagonal="down"` the box holds one `[data-selection-diagonal]` line from 0,0 to W,H, dashed 4 3, in the accent.

### 1.2: A handle's label has a side: ✅ built 2026-12-31
- `OverlayMark labelSide="left"` ends the label 12 left of the centre.
- Acceptance: the label's `text-anchor` is `end` and its x is the centre less 12 screen px.

### 1.3: A field row can stand at the top, as Figma's auto layout row: ✅ built 2026-12-31
- `FieldPair align="start"`; `trailing` centres on a field of the row's `size`.
- Acceptance: with a first cell 72 high at `size="xs"`, the second cell's top equals the row's top and the trailing icon's centre is 12 under it.

### 1.4: The caret on a canvas: ✅ built 2026-12-31
- New `OverlayCaret`. `variant="type"` is his picture: the guide line with a filled triangle at each end, 12 by 6 on the screen.
- Acceptance: at zoom 0.5, 1 and 4 the line is 1 screen px wide and each triangle 12 by 6.

### 1.5: Areas on a canvas that answer a press: ✅ built 2026-12-31
- New `OverlayRegions`, for the Shape builder.
- Acceptance: three regions give three paths; a press calls `onPress` with the index.

### 1.6: Three small ones: ✅ built 2026-12-31
- `pickImage({ file: true })` returns the file itself. `EffectSourceCard` hides while `MediaPicker` is open. `kol-folio.css` carries its own Tailwind source.
- Acceptance: a GIF comes back as a GIF; the card's `display` is `none` while the picker is in the page; Tailwind finds the same 3082 candidates through the sheet.

### 1.7: The showcase and Figma lists carry every part of this plan: ✅ written 2026-12-31
- Each new part and prop has a row in `.kol/llm-context/showcase-owed.md`, Built, not seen running, and one line in `.kol/llm-context/figma-owed.md`.
- Open in it: examples for `diagonal`, `labelSide` and `align="start"`, and one look at `caret` and `regions`.
- Acceptance: the table holds a row for each of the eight; a row leaves only when its example is seen in dark Kolbox with 0 console errors.

### 1.8: kol-phrm's Media ticket, `MediaGridHighlightAndHomeListRows`: ✅ built 2026-12-31
- A right click on a Grid tile selects it alone; a double click on a file in Columns opens the quick look; Home's list draws only the rows near the screen from 200 files on (`FilesList hold`).
- Checked in jsdom only, not in a browser. The ticket stays in the inbox until the release.
- Acceptance: with 2000 files Home's list holds under 80 row elements; a right click on tile 3 leaves exactly one tile selected.

### 1.9: The release
- kol-theme 0.324.0, kol-component 0.493.0 (with kol-phrm's three Media fixes), kol-shell 0.199.0, kol-folio 0.26.1. Versions, changelogs and shipped rows are written.
- Acceptance: `npm view` lists the four versions. Then close `MediaGridHighlightAndHomeListRows` with the version and return its receipt.

## W2: fxr takes the parts (in kol-fxr, after 1.9)

### 2.1: The Typography and Layout rows match Figma: ✅ built 2026-12-31
- The font size field is KOL's group at its own chevron size; the text resizing row is inside Layout.
- Acceptance: the three chevrons in Typography each measure 6 by 6 (read: true). The resizing row's section holds the label "Layout".

### 2.2: fxr's own drawings go out for the new parts
- Auto layout row: `align="start"` in place of `items-start!`. The Shift diagonal: `diagonal` on the selection, fxr's `<svg>` out. Type lab caret: `OverlayCaret variant="type"`. Shape builder: `OverlayRegions`. Photo upload and Insert image: `pickImage({ file: true })`. `kolbox.css` 104 to 106 and `kolbox.lib.css` line 11 out.
- Morfx percents: `labelSide`, only if its one-string drawing can call the part without a redraw each frame; else the string keeps its own and the reason is written.
- Acceptance: a grep for `items-start!` in `AutoLayout.jsx`, `data-draw-diagonal` in `CanvasArea.jsx` and `data-caret` in `TypeScreen.jsx` finds nothing; each replaced file's before copy is in `_local/retired/`.

### 2.3: The Deck slide is an `Output`
- The slide stands in KOL's `Output` with `pageWidth`, so the box, the shrink and the corners are KOL's.
- Acceptance: `[data-deck-slide]` is inside a `.kol-output`; a press at the slide's centre still picks the layer there at zoom 0.44 and at 1.

### 2.4: The shape picker follows Figma's window
- Built in part 2026-12-31: two columns, a search field, shapes drawn in the tile's ink on KOL's tile ground. Not seen.
- Open: the title row with a close, as Figma's Shader effects window, from the KOL part that draws the effect window's head.
- Acceptance: the picker holds one search field, tiles two to a row, and no element with `data-theme="light"`.

## W3: The cards he could not judge

### 3.1: A picture for each card with none
- Eleven cards: Mixed, Still, icon tile, grey ground, folder glyph, Patches window, triangle handle, quiet handles, Tune's line, Tune's board, phone Hide UI. An agent is taking them in fxr.
- Acceptance: the review page has no "No picture yet" on a card that draws something; a card whose state cannot be reached says what blocked it.

### 3.2: The rulings on those eleven: TALK
- Each waits on his look at its picture. Nothing in it is decided for him.

## W4: KOL's own Transformations section

Raised 2026-12-31, his pictures of the type lab's right rail: "this is strange, just period. the inputs are super strange? we should use better things? these cant really be DS?" They are KOL's: `TransformationsPanel`, built from Glyphs' palette.

### 4.1: The rows are the rail's own fields
- Cause: `organisms/TransformationsPanel.jsx` `Row` draws a full-width `Input stepper` with the value at the right and a loose icon button each side, a layout no other rail section has.
- Scale is one `FieldPair` of two `Field`s with their icon inside, as W and H, the lock as `trailing`. Rotate, move and slant are fields with the icon as prefix, in pairs; the apply buttons join their field as `InputGroup`, as the font size group.
- No `Input stepper` and no value at the right in the section.
- Acceptance: the section holds 0 `[data-stepper]`; each field's height equals `RailLayout`'s W field's; each field's text starts at the same x as W's in its column.

### 4.2: The origin row matches the rail
- The nine-dot origin, the centre button and the Metrics menu sit in one `FieldPair` with the menu as a rail field button.
- Acceptance: the menu's height and radius equal the Typography section's font menu's.

## W5: The frame wiring every Chassis app writes again (items 1 to 4)

Raised 2026-12-31, ticket `lobby/inbox/ChassisGapsFromChess.md` (18 items, the points live there), and his word: "dude, put it in the same plan". An item with one copy in one app and no Figma form is refused in the receipt with its reason.

### 5.1: The frame's keys and a screen's menu rows are the Chassis's
- kol-shell binds ⌘K to the search and `S` to the shortcuts, and exports `useScreenMenus`.
- Acceptance: a Chassis app with no `keydown` handler of its own opens the search on ⌘K; kol-chess's and kol-monitor's copies of `useScreenMenus` compare equal to the export.

### 5.2: The account wiring ships as one hook
- `useAccount(client)`: the chip and menu for `HomeRail`, `WindowSignIn`'s state, the Account tab's rows.
- Acceptance: kol-vdr's `AppFrame.jsx` account code and kol-chess's `useAccountChip` are each replaced by one call in a test mount, with the same chip, menu rows and window.

### 5.3: Back and Forward for `BrowserTopBar`
- A hook over the browser's history that knows when Forward has nowhere to go.
- Acceptance: after two pushes and one back, `canForward` is true; after a new push it is false.

## W6: Parts with several copies (items 5, 6, 16)

### 6.1: A picker on mobile
- Export kol-shell's `MobileFilterPress` body as a part with `icon`, `label`, `options`, `value`, `onPick`.
- Acceptance: a pick calls `onPick` once and the rail closes.

### 6.2: Pick-one tiles in titled groups
- `ToggleGroup` takes `columns` and `groups [{ title, options }]`, with arrow keys across and down.
- Acceptance: with three columns and seven options, Right from the third goes to the fourth and Down from the first to the fourth.

### 6.3: Load more near a list's end
- The hook inside `CatalogSearch` is exported.
- Acceptance: the callback fires once when the sentinel is within 200 of the view.

## W7: A prop or a variant each (items 7 to 15, 18)

### 7.1: Small gaps in shipped parts
- `ButtonGroup columns`: an `iconOnly` button fills its column (8). `SpecList`: a row takes `onPress` (9). `HomeSections` cards take a node (10). `LeftRail` hands `file` to `RailHeader` as `file` (11). `ProportionBar` thin: `joined` (12). `Badge`: `dot`, and `iconOnly` (13). `MarkdownBody`: `linkComponent` (15). `AccountMenu` on mobile from an avatar (7). The mobile type sizes exported from kol-shell (14). `chess-bishop-solid` in kol-icons (18).
- Each is checked against Figma and the other apps first; one with no second user and no Figma form is refused in the receipt.
- Acceptance: the receipt lists all ten as shipped with a version or refused with a reason; five buttons in `ButtonGroup columns={5}` at 361 wide each measure 69 or more.

## W8: The type lab against Glyphs (in kol-fxr)

Raised 2026-12-31, his pictures of fxr's type lab beside Glyphs. Points verbatim: "pressing t gets [white] why white on dark in dark mode, and does is allow changing like writer?"; "glyphs has [metrics in the text view] you have to really turn of metrics to not see it, do we explose these settings?"; "ours cant double click letter to get edit mode? had to press toolbar pen tool to get it and its grey, not really opposite of white"; "no dual view either"; "layers have wrong padding , its also a new layers component? not same as editor or?"; of the caret with a triangle at each end: "thats how it should look in typelab"; of the Effects section: "I think lets not"; of the boxes over the dock: "why is this so messy wy stacked?"; of Kerning in the rail: "it would be a modal and part of these"; of the Transformations fields: "these cant really be DS?" (they are KOL's: kol-ds-ui `plan-2026-12-31-what-fxr-draws-that-kol-lacks.md` W4).

The type lab's text view (the Text tool, or out of the letter)

### 8.1: The text view keeps the canvas's ground and the theme's ink
- Cause: `views/Editor.jsx` 345 to 350 draws the plain string on its own white ground with `fill="#000"`.
- The ground is the edit view's; the letters take the text colour. No ground switch of its own: Write's paper is a page setting and the type lab has no page.
- Acceptance: in dark, `[data-plain]`'s ground equals the edit view's and `[data-plain-glyph]`'s fill is the text colour; no `#000` or white in that block.

### 8.2: The text view draws what the Show rows say
- Cause: the plain view draws letters only. The switches exist: the zoom menu's Show rows (Rulers, Grid, Metrics, Fill, Outline, Skeleton, Cross-sections, Handles; `TypeScreen.jsx` 75), but only the edit view reads them.
- With Metrics on, the text view draws each letter's side marks and its three numbers under the line, as Glyphs does; off, none.
- Acceptance: with Metrics on, the count of `[data-plain-metrics]` groups equals the count of letters; with it off, 0.

### 8.3: The caret is KOL's type caret
- After the release (1.9): `OverlayCaret variant="type"` in place of the `data-caret` span (`TypeScreen.jsx` 999).
- Acceptance: one `[data-overlay-caret="type"]` while the Text tool has a caret; a grep for `data-caret` in `TypeScreen.jsx` finds nothing.

## W9: Into a letter

### 9.1: A double click on a letter goes into it, under the Text tool too
- Cause: `liveAt` (`TypeScreen.jsx` 988) returns unless the tool is Select, and the Text tool's own layer takes the press first.
- A double click on a letter with Select or Text makes it the live letter and sets the tool to Select.
- Acceptance: with the Text tool, a double click on the second letter gives `liveCh` that letter and tool `select`.

### 9.2: The live letter is drawn as an outline, the rest filled
- Cause: the live letter's form has `fillOpacity={0.12}` (`views/Editor.jsx` 387, 391), which reads as grey beside white neighbours.
- The live form has no fill while Fill is off in Show; its line stays. Fill on gives the full text colour, as the neighbours.
- Acceptance: the live `Form`'s fill opacity is 0 with Fill off and 1 with it on.

## W10: The second view

### 10.1: The string under the canvas, black on white
- A strip at the stage's foot draws the tab's string plain, black on white, as Glyphs' lower view. The eye button in the bar under the canvas shows and hides it; its height is dragged, kept in this browser.
- The picture box is KOL's `Output` with `ground` and `pageWidth`; the strip's edge is KOL's resize handle.
- Acceptance: with the strip on, the stage holds one `.kol-output` with one path per letter of the string; a change to a point in the live letter changes that letter's path there in the same frame.

## W11: Layers

### 11.1: The type lab's Layers list is the editor's
- Cause: `LayersPanel.jsx` builds its rows from `TreeRow` with its own eye and its own weight override; the editor draws KOL's `LayerRow` inside `LeftRail`.
- The rows become `LayerRow` at its defaults; the add, remove and duplicate buttons stay.
- Acceptance: each `[data-layer]` holds one `LayerRow`; its left inset equals the editor's Layers row inset; no `--kol-tree-row-title-weight` in `LayersPanel.jsx`.

## W12: The right rail

### 12.1: The Effects section goes out of the type lab
- His word: "why does glyphs have effects its strange? I think lets not". It is `EffectsSection` in `RailSections.jsx` 197 and 207 to the function's end, with its plus menu of Tune and Ink.
- The section, `InkPopover.jsx` and the props that feed them move to `_local/retired/`. Ink stays as the dock's tool with its bar. Tune on a letter loses this way in: before the move, read where else Tune opens from a letter; if nowhere, a row in the letter's context menu carries it.
- Acceptance: the type lab's right rail holds no section named "Effects"; a grep for `EffectsSection` in `src/typelab` finds nothing; Tune still opens on a letter by one named path.

### 12.2: Kerning leaves the rail for the info boxes over the dock
- His word: "kernining would not be here it would be a modal and part of these" (the two boxes over the dock, the letter's and the selection's). Glyphs draws it so: with the Text tool and the caret between two letters, the letter box shows Kern left and right and the Group rows.
- The rail's Kerning section goes to `_local/retired/`. The pair's value is a field in the letter's info box, shown while the caret stands between two letters; the box is KOL's `TypeInfoLetter`, and if it has no kern rows they are added in KOL first, not drawn in fxr.
- Acceptance: the right rail holds no section named "Kerning"; with the caret between h and v the info box holds one field labelled with the pair, and a commit of -20 there changes the pair's kern to -20.

## W13: The boxes over the dock

### 13.1: The info boxes and the dock are one stack
- His word: "why is this so messy wy stacked?" Cause: `views/Editor.jsx` 497 places the two boxes by hand (`items-end gap-0.5`, `bottom: INFO_BOTTOM`), so they are two heights, 2 apart, 24 over the dock and wider than it; the Ink bar is a third row at a fixed 64 more.
- The two boxes are one height and 8 apart, their row centred on the dock and 8 over it; the Ink bar sits 8 over them. All three rows take their place from one flex column at the stage's foot, not three `bottom` numbers.
- If the two heights come from KOL's `TypeInfoLetter` and `TypeInfoSelection` at their defaults, the fix is in KOL (one shared height), not a class in fxr.
- Acceptance: the two boxes' heights are equal; the gap between them and the gap from their row to the dock both measure 8; their row's centre x equals the dock's; `INFO_BOTTOM + 64` is gone from `Editor.jsx`.

## W14: Left over from the scan and the records

### 14.1: The three swaps held for his word
- `typelab/LayersPanel.jsx` is 11.1. `fx/Stage.jsx` takes KOL's `DropZone`. The phone nav at `kolbox.css` 104 takes KOL's.
- The four parts the scan found unused move to `_local/retired/` with an INDEX row each.
- Acceptance: a grep for the four parts' names in `src` finds no import; `fx/Stage.jsx` holds one `DropZone` and no drag handlers of its own.

### 14.2: The records say what is true
- kol-fxr: `_local/retired/INDEX.md` rows 218 and 219 lose "Put back"; the scan table's "Not swapped" row and plan 126's 4.2 PARKED heading are corrected; the session log and AGENT-CONTEXT get one amended entry.
- kol-ds-ui: each new part of W4 to W7 gets its row in `showcase-owed.md` and its line in `figma-owed.md`; the phase log gets one file for this plan.
- Acceptance: a grep for "Put back" in fxr's retired INDEX finds nothing; `showcase-owed.md` has a row for every export added by this plan.

## W15: The close

### 15.1: The releases, the swaps, one look
- Order: KOL builds W4 to W7, then one release of each changed package, then fxr bumps and does W2, W8 to W14. The chess and phrm receipts return with the versions.
- One look, dark, Kolbox: the showcase pages of the new parts, and in fxr the editor rail, the type lab, Labs' shape picker, Deck and the phone Randomiser. Then `pnpm validate` once in each repo.
- Acceptance: 0 console errors on every page looked at; validate exits 0 in both repos; every acceptance line above is read and true or its phase says why not.

## How the agents split it

One goal, this file. Agents own files, never share one:
- KOL, in parallel: A `TransformationsPanel` (W4). B kol-shell frame keys, menus, history (5.1, 5.3). C the account hook (5.2). D mobile picker and `ToggleGroup` groups (6.1, 6.2). E the small props of 7.1, one agent per package file group, and 6.3.
- fxr, in parallel after the release: F `views/Editor.jsx` (8.1, 8.2, 9.2, 13.1). G `TypeScreen.jsx` (8.3, 9.1, 10.1). H `RailSections.jsx`, `LayersPanel.jsx`, info boxes (11.1, 12.1, 12.2). I editor and screens (2.2, 2.3, 2.4, 14.1).
- The main thread: the release, the records (14.2), the look (15.1). No agent publishes, and none starts a server it does not kill.
- Every agent's brief carries the laws, its files, its acceptance lines and "no git, no `rm`, before copies to `_local/retired/`".

## Waiting

- His yes on the release (1.9).
- The ticket about kol-chess's inline code: not in `lobby/inbox/` yet.
- "animated" in place of a value: the picture is on the page, no ruling yet.
- Chess item 17, the database's read-only mobile page: it belongs to kol-database, filed there on his word.
- `FigmaLibraryRebuildLostParts` stays in the inbox on his word.
