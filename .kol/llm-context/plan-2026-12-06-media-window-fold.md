# Plan — The Media window folds to one header

**Raised:** 2026-12-06, his review of the Media window's Figma audit (plan-2026-12-06-media-kolbox 11.2). Points verbatim:
- P1 "Select a file can just be a button like use or cancel? that has no interaction? dont we have that? as a variant or something"
- P2 "calculator, what does original media calculator use?"
- P3 "Media, I would say that this kind of text string can often happen, why dont we make a multi purpose slot component atom for these kind of things? where we dont want to commit to a compoonet but we need things to sit in a designated location?"
- P4 "I wonder all of a sudden if we need the 2 story header? it could all fold to 1 story? move the breadcrumb down next to calculator .. what does select a file really do here, is it just a 'hint'? because it could be where calculator goes and the breadcrumb take calculator space?"
- P5 "I would also fold this [the size slider] behind a button, so a button or icon frame you click then it slides out in animation? also is this a labelled control or slider + input?"

**Status:** CLOSED 2026-12-06. Built: 1.1 to 1.4, 2.1 (bars, then `Slot`), 3.1, 3.3, 5.1, W4, W6; the rest folded into plan-2026-12-06-media-one-build, closed the same day.
**Shape:** W › phase › list.
**Laws carried:** KOL Figma laws 3 (slots), 5 (LabeledControl), 17 (base names kept), 21 (copy the code); Tailwind first; never touch copy.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## What is there today (read 2026-12-06, `organisms/MediaPicker.jsx`)

- Header row 1: the title "Media" (ModalDialog's `title`, plain text), the bucket Dropdown, the close.
- Header row 2: the Breadcrumb (lg, starting with "Media"), Search and the three view buttons.
- Foot row 1 (P2's "calculator"): "7 folders, 1 file, 9.3 MB", a plain `<span className="kol-media-picker-meta">` (line 187); the media page's own count line is the same kind of thing, a plain `<p className="kol-media-count kol-mono-12 text-fg-48">` (`MediaLibraryPages.jsx` 2795). Then the size Slider.
- Foot row 2: "Select a file", a plain `<span>` (line 165) that shows the picked file's key once one is picked: a status line, not a control. Then Cancel and Use.
- The size control (P5) is one `Slider` with `variant="minimal" readout="value"`: the slider draws its own value, no LabeledControl and no Input.

## W1 — One header, one foot

### 1.1 — The window folds to one header row and one foot row (P4) — TALK
- Header: the bucket Dropdown takes the title's place at the left; the Breadcrumb moves into the foot; Search, the view buttons and the close stay at the right. The title "Media" stays as the window's accessible name only.
- Foot: the Breadcrumb at the left (where the count line was), the count line after it, Cancel and Use at the right. "Select a file" goes: the picked file shows as the last crumb, and Use's tooltip already says "Select a file first".
- Acceptance: the window has 1 header row (40) and 1 foot row; 0 plain text layers in the header; the picked file's name appears in the Breadcrumb; Default and Kolbox both measured live.

### 1.2 — The size slider folds behind a button (P5) — TALK
- An icon button in the foot (the view-size glyph) opens the Slider beside it, sliding out (width 0 to 160, 150 ms); a press outside or Escape folds it.
- Acceptance: the foot shows 1 icon button at rest and the Slider after a press; the slide recorded at 30fps reads 0 to 160 in at most 150 ms.

### 1.3 — Search opens in place, as KOL's expanding search (his review of 1.1) — TALK
- His words: "if you open search then dropdown changes width??? there also is an animation we are using in catalog content filters, and in kol-website on work page in a shelf/card + search component".
- The window's search is `SearchInput expanding` (ContentFilters', kol-website's WorkViewToggle's): the glyph opens into a 224 field in place, Escape folds it; the bucket Dropdown does not shrink (`shrink-0`).
- Open: the bug he saw in this component on the showcase organisms page; which one it was is not written down yet.
- Acceptance: with search open, the Dropdown's width equals its closed width; 1 search glyph on screen; the open and fold recorded at 30fps.

### 1.4 — The bucket picker is a split, not an outlined Dropdown (his review of 1.1) — TALK
- His words: "can we get another dropdown? not outline, maybe split button like fxr, did we make this a component".
- KOL's `ButtonSplit` draws all three of his pictures: `onMenu` is fxr's "Poster draft" (the label and a narrow ⌄, 1 apart), `variant="action"` is Present, `iconOnly` is the tool dock.
- The window's bucket: `ButtonSplit` ghost with the bucket's name; both halves open the menu (his ruling: "both should open menu"), which lists the buckets as plain rows with the database glyph, as fxr's Home menu (Media, Library, Labs): a place to go, not a choice, so no ✓ (his ruling 2026-12-06: "its not even a choice list now, it just goes from option to an option").
- Acceptance: 0 outlined Dropdowns in the window's header; the split's two halves 1 apart, the ⌄ opens a list of icon rows with 0 ✓; a press on either half opens it; a press, then Escape, leaves 0 focus rings (media calls `installPointerFocus`, as fxr and folio do).

## W2 — A place for a line of text

### 2.1 — A text slot atom (P3) — TALK
- `Slot`: an atom that holds any node in a named spot (a shell's title, a status line, a count) with the spot's type role and ink, so a string sits in a designated place without committing to a component. Figma gets one `Slot` master with a text default; the audit counts a `Slot` as a component.
- Acceptance: the Media window's remaining strings (the count line) render through `Slot`; the Figma audit's raw-label errors on MediaPicker and the MediaLibrary explorer are 0.
- His, 2026-12-06: the slot is also the fix for the window's bars. The header, the breadcrumb row and the foot are each one slot bar with the same height, side insets and the line to the next bar, so they align by construction. Replaces 5.2's hand-set padding.
- Acceptance (bars): the three bars measure the same height; the bucket split, the first crumb and the count line share one left edge; the close, the size button and Use share one right edge; one line between each bar, meeting both window edges. A picture to him before any other edit.

### 2.2 — The status line is not a button (P1) — TALK
- If 1.1 keeps a status line anywhere, it is `Slot` (2.1), not a Button with no action: a button that does nothing reads as pressable and takes a Tab stop.
- Acceptance: 0 disabled-forever Buttons in MediaPicker.

## W3 — Columns walk like Finder

### 3.1 — In Columns, a folder opens its column and never gets a preview (his Finder walk, 2026-12-06) — TALK
- His words: "you know finder doesnt show folder liike this at every level ... THEN we are at the edge .md preview". His pictures: projects > kol-foundry > docs > documentation > 03-ord, each folder adding one column and nothing after it; only a file (02-candidates-for-rot.md, logo.png) puts a preview after its column. Two levels deep the same: blabla > blabl > bla > logo.png.
- Today the page's Columns draws a preview for a folder too (`MediaLibraryPages.jsx` `previewPane`: a folder its FolderPreview, a bucket its ContainerPreview), so the misc folder gets a big folder picture and Kind, Items, Size, Newest.
- The fix: in Columns only, the preview pane is drawn for a file or a selection of several, and for nothing else; past the last column the space stays empty. Rows and Grid keep the folder summary (Finder's preview pane does show a folder there).
- When the columns run past the edge, the view scrolls so the newest column (and the file's preview) stays in sight, the first columns going off the left, as Finder's 03-ord picture.
- The Media window (`MediaPicker`) walks the same way: no preview for a folder.
- Acceptance: in Columns with a folder picked, 0 preview panes; with a file picked, 1, right of the file's column; with 7 levels open in a 1440 window, the last column's right edge and the preview are inside the view; Rows and Grid with a folder picked still show the folder summary.

### 3.2 — The file's preview fills its column, the facts at its foot (his Finder pictures, 2026-12-06) — TALK
- His pictures: README.md and logo.png in Finder's Columns at three widths. The picture scales to the preview column's width (about 24 in from each side), centred in the space above the facts; the name, the kind and size, then the facts (label left, value right, a line between rows) sit at the column's foot, full width; the actions at the very bottom.
- Today (9.1) the page's preview fills the space after the last column but keeps its content a 320 block in the middle; the picture never grows past it.
- The fix: `ColumnBrowser`'s preview pane lays out as Finder's: the picture box takes the column's width less 24 a side and the height left over, the image contained in it; the facts block pinned to the foot at the column's width.
- Acceptance: at a preview column of 520 and of 900, the image's width is the column less 48 (or its height the free space, whichever binds); the facts block's bottom sits 16 above the column's bottom and spans the column less 48.

## W4 — Quick Look as Finder's

### 4.1 — Open items from his review, 2026-12-06 — TALK
- A folder: Space on a folder opens nothing; Finder's Quick Look shows the folder (its icon, items, size).
- An SVG sits on a white plate edge to edge; the ground should be the window's (transparent), the picture inset.
- The header's sides: the title 16 in, the actions further; one inset on both sides.
- His "incorrect" on the favicon.svg Quick Look (picture 41) is not yet read: ask which part.

## W5: the Media window, open after 2026-12-06's review

### 5.1 The window's video preview is the browser's own player (TALK)
- Ruled already (plan-2026-12-06-library-organisms 5.2): one `MediaViewer`, `window` true is Quick Look and false the bare gallery, with `MediaPlayer` nested in both for video and audio; `FileQuickLook` folds into it. The window's preview column becomes MediaViewer's inline variant (library-organisms 5.2, extended 2026-12-06).
- Three places still draw the browser's own `<video controls>` instead: the Media window's preview (`MediaPicker.jsx`), the page's file preview (`MediaLibraryPages.jsx:630`) and MediaViewer's stage (`MediaViewer.jsx:82`). All three take `MediaPlayer`.

### 5.2 The window's foot and breadcrumb row (TALK)
- Put back as they were. The gap between the row and the foot, and how the foot's padding matches the header's, wait on his word, with a picture before any edit.

## Decided 2026-12-06 (he: "please just figure it out")
- W4, the favicon.svg "incorrect": the white plate. An SVG sits on the window's own ground, inset, no plate.
- 3.1, the strip: his Finder pictures supersede the 2026-11-05 hold-still ruling for opening a column. Opening a folder or picking a file brings the new column (or the preview) into view by the least amount; nothing else moves the strip.

## W6: the explorer's Columns view matches the Media window (his, 2026-12-06, picture of #video/) — TALK

### 6.1 The rows and the count line
- A file row carries its size at the right, as the window's (`831.6 KB`); today the explorer's file rows show the name only.
- The count line reads as the window's: "2 folders, 1 file, 831.6 KB" with commas, not middots.
- Acceptance: every file row in Columns shows its size right-aligned at the window's meta style; the count line holds 0 middots.

### 6.2 The preview
- The file's preview is MediaViewer's preview variant (library-organisms 5.2), the same part the window draws, so the two can't drift.
- Acceptance: the explorer's and the window's preview of one file measure the same layout (picture width less 24 a side, facts at the foot).

### 6.3 The bucket picker — rebuilt 2026-12-07 by plan-2026-12-06-media-explorer-back 10.5 (the split on both skins, Default drawn as production's field)
- The explorer's bucket is an outlined Dropdown ("R2 · kol-media" ⌄, top right). It becomes the window's: `ButtonSplit` with the fill at rest, both halves open the plain database-icon Menu.
- Acceptance: the explorer and the window draw the same bucket control, box for box.

### 6.4 The tools — SUPERSEDED for the explorer 2026-12-07 by plan-2026-12-06-media-explorer-back (Default is production's again; Kolbox is values over the same components) (the tools rebuilt as ButtonGroup by its W10)
- The explorer's tools (filter, search, image in one filled group; the views in another with a black pressed cell) draw as the window's header: search the expanding KOL search, the other tools plain icon buttons beside it, the views the window's ButtonGroup with its pressed look.
- Acceptance: the views group, its pressed cell and the search measure the same in both; 0 black pressed cells.

### 6.5 The dividers, the breadcrumb and the count line — SUPERSEDED for the explorer 2026-12-07 by plan-2026-12-06-media-explorer-back (Default is production's again; Kolbox is values over the same components)
- Dividers: the explorer's listing sits in its own bordered, rounded box under the toolbar. It becomes the window's: no box, the column lines run from the line under the tools down to the line over the breadcrumb row, meeting both.
- Breadcrumb: moves from above the listing to the row under it, as the window's, at the window's meta style (10, 12 gap round the slashes), every crumb but the last a link, the size button at its right.
- Count line: moves from under the box to the foot, as the window's, at 11, commas instead of middots (6.1).
- These rows are the slot bars of 2.1, shared with the window.
- Acceptance: the explorer and the window measure the same lines, the same breadcrumb row and the same count line, box for box; 0 bordered listing box.

### 6.6 The app's mark — SUPERSEDED for the explorer 2026-12-07 by plan-2026-12-06-media-explorer-back (Default is production's again; Kolbox is values over the same components) (the display title, no mark)
- The explorer's title is the text "KOL-R2B2". It draws kol-identity's `r2b2` mark (`<IconIdentity name="r2b2" />`), as fxr's head draws its own.
- Acceptance: the title is the mark; 0 text title.

### 6.7 Focus after the window closes
- Closing the Media window hands focus back to the Media button, and that programmatic focus draws the ring. `Modal.jsx`'s ModalWindow restores focus with `focusVisible: false`, so a returned focus never rings.
- Acceptance: open the window from the Media button, close it by Escape, by the close and by a press outside: 0 rings on the Media button each time.

### 3.3 The preview's width and the tags field (his review, 2026-12-06) — TALK
- Too wide: kolbox's `.kol-column-browser-preview-fill > .kol-column-browser-preview { width: 100% !important }` (3.2) dropped 9.1's cap, so a document's preview runs the whole free width. The preview keeps 9.1's cap (the preview column's width, centred in the free space); only the picture grows within it.
- The tags field: an outlined field with a 12 search glyph and "Add a tag". It becomes Finder's plain tags field: no glyph, the KOLBOX input at the value style, same height as the fact rows.
- Acceptance: on a wide window the preview measures the preview column's width, centred; the tags field has 0 glyphs and the KOLBOX input's fill and radius.

## Built 2026-12-06 (his "build this and solve what's missing")
- 2.1 bars (window: header, breadcrumb row, foot each 40, 16 left / 8 right, lines between), 3.1 walk, 3.3 cap and plain tags field, 5.1 MediaPlayer in the window and Get Info, 6.1 to 6.7, W4 vector ground, header 16/8, Space on an open folder. Gates 0. Pictures `_local/trash/_media/screenshots/001-before-888/055` to `061`.
- Then: rows and grid meet the bars too (`.kol-media-well`). MediaViewer has `variant` gallery, window, inline; FileQuickLook is its window alias; the Media window's preview is the inline variant. Left: ColumnBrowser's preview column still draws its own media (its renderPreview and dims hooks), and the Figma drawing.

**Folded 2026-12-06:** what is left (2.1 Slot, the explorer preview) moved to plan-2026-12-06-media-one-build.
