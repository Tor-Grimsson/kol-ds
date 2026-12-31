# Plan: the controls to his Figma pictures, and the eight gaps (2 of 3)

**Raised:** 2026-12-31, his review with eighteen Figma references and kol-fxr's ticket `SwitchXsAndRowStatesFromLabs`. Cut out of `plan-2026-12-31-one-window-one-output.md` on his word. It runs after that plan has closed. The eight gaps from the fxr audit joined it the same day, on his word ("why not take it with plan 2?").
**Status:** BUILT 2026-12-31, the whole loop. Not released: that is on his word after he has seen the pictures.
**Shape:** W › phase › list.
**Laws carried:** the design system owns the UI. An app holds no UI: it hands in data and callbacks. One component with content in it, never one component per content. A count is read from the code, never from names. A theme is values only. A renamed or replaced part keeps its old name working for one release, with a ledger row. Nothing is deleted. A part that changes gets its showcase page and its inventory row changed in the same phase. No Figma library work here. A change of look is named as one in the changelog.
**How a phase closes:** on its acceptance line, read once by the agent that built it. No checks, no validate, no test scripts, on his word 2026-12-31. The pictures he looks at are the only run.

## The references

Kept in `_local/tmp/611-figma-references/`. They are read at two pixels to one.

| Picture | What it shows | Where it is used |
|---|---|---|
| `segment-direction` | A choice of two. The picked cell goes darker than its track, touches the track's edge with no padding, and has a border | 1.1 |
| `check-off`, `check-hover`, `check-on` | A checkbox: hover fills it a little, on is the accent with a white tick | 1.2 |
| `switch-off`, `switch-hover`, `switch-pressed`, `switch-on`, `switch-in-table` | A switch: a 1 px border, a wide oval knob, a lighter fill on hover and again on press, the accent when on. In a table it stands beside its value | 1.3 |
| `menu-preferences` | Settings as a menu: ticks at the start of each row, groups parted by lines | 2.1 |
| `filter-menu-empty`, `filter-menu-picked` | A filter: checkboxes at the end of each row, a Clear all button at the foot, the closed button takes the accent and shows what is picked | 2.1 |
| `easing-curve`, `easing-spring`, `easing-list` | A curve in a frame: Curve or Spring, the drawing, its number under it, and a list of presets each with its own small curve | 3.1 |

## W1: Three controls

The values are measured from the pictures and are written in the theme, so every app gets them. Before and after of each, on one sheet.

### 1.1 The choice of two or three

- His words: "nice toggle could work for button group, it goes the other way, doesnt have any padding, just the border".
- `TabsRow variant="track" choice` is that control in KOL. Its picked cell is lighter than the track and stands 2 px inside it. It becomes darker than the track, flush with its edge, with a border.
- **Closes when:** the picked cell's box is the track's own height, its fill is darker than the track's, and it has a 1 px border, read from the page.

### 1.2 The checkbox

- Hover fills the box a little. On is the accent with a white tick. Today on is white with a black tick.
- **Closes when:** the three states read those fills from the page.

### 1.3 The switch, and the small one from fxr's ticket

- A 1 px border, an oval knob, a lighter fill on hover, again on press, the accent when on.
- `xs` is smaller than `md`. fxr's ticket: "the toggle is uneccessarily big. thats a general statement about fxr desktop". Every size but the phone's is 28 by 16 today.
- Figma's own switch is 32 by 16, which is bigger than ours, so the look is taken from the pictures and the size is not.
- **Closes when:** `xs` measures smaller than `md`, and off, hover, pressed and on read four different fills.

## W2: Menus

### 2.1 Settings and filters in a menu

- The part for both references is `MenuSelect`: a button that opens rows that tick. `MenuDropdown`'s own `multiple` was retired to it on 2026-12-20, so nothing new goes on `MenuDropdown` for this.
- `Menu`'s tick row gains the tick at the end as a checkbox, and `Menu` gains a foot for one button (Clear all).
- A `MenuSelect` with something ticked takes the accent and can say what is ticked.
- From fxr's ticket, on `Menu` and so on every form of it: a heading over a group is drawn when the list is free of its trigger, and a row has a slot after its name for a mark.
- **Closes when:** the `MenuSelect` page shows the preferences menu and the filter menu from the references, and the `MenuDropdown` page shows a free list with two named groups and a row with a mark after its name.

## W3: The curve and the rows

### 3.1 The curve frame

- His words: "nice bezier frames".
- `Bezier` gets one setting that hides the three mirroring buttons, and the kinetic panel's path pad uses it. The tried version is in `_local/retired/432-kinetic-custom-path-points/`.
- The easing frame from the references is `Bezier` in a popover with a choice, a number field and a list of presets. It is an example on the `Bezier` page made of existing parts, not a new part. The spring is drawn only if `Bezier` can draw it as it is; if not, the reason is written here.
- The spring is not drawn. `Bezier` edits points and handles; a spring is one value that shapes the whole curve. The Spring side is there and off.
- **Closes when:** `KineticPanel.jsx` holds no pad of its own, and the `Bezier` page shows the easing frame.

### 3.2 The rest of fxr's ticket

- A colour row and an export row can be picked and dragged: `selected` and a grip on `ColorInputRow` and `FieldPair`, from the sort and grip parts KOL has.
- `CanvasFrame` scales its layer in the same paint as its box.
- **Closes when:** both rows show picked and grip on their pages, and no frame of a recorded zoom shows the picture off its box.

## W4: The eight gaps from the fxr audit

His words: "you think fxr has 220 unique components that we dont ship?". No. The audit counts places in the code. Read again on 2026-12-31, most are wrappers, repeats and dead code, and these eight are what KOL is missing. Rows and pictures: `docs/operations/10-figma/17-fxr-audit.md`.

An existing part gains a setting wherever one is near. A new part is made only where the line below says so, and the reason is written here. Each phase first opens the KOL part it names and confirms the gap is real; a gap that is not real is struck with the reason.

### 4.1 Rows and blocks

- **The settings row.** `RailTweaks` draws a setting from a list. It gains a motion dot, a lock, a button back to the default, and rows for a shape, a picture and a point pair. fxr writes this row in Labs, FX, Morfx and the type lab.
- **The picture block.** A picture with Upload, Library and Remove. fxr has it three times. It is `Output` with a `ButtonGroup`, so it is a row of `RailTweaks` and not a part of its own.
- **The insert list.** Groups of rows to press or drag on to the canvas. fxr has it twice. `TreeRow` is the row already.
- **The file head.** The file's name with its menu, and the Saved line. KOL draws it inside `DeckScreenChrome` and again inside `TypeScreenChrome`, and fxr a third time. One part, used by all.
- **Closes when:** each of the four stands on a showcase page, and `DeckScreenChrome` and `TypeScreenChrome` draw the one file head.

### 4.2 Tiles and private blocks

- **The tile grid.** Two or three columns of pick tiles. KOL keeps one inside `LineSwellSettings`, `WindowLineSwell` and `WindowAssets`; fxr writes it again five times. One grid, used by all.
- **Blocks KOL has and does not export:** the Off and On choice, the About text, the from and to fields, and the roll buttons. Each is exported from where it stands, and not written again.
- **Closes when:** the three KOL files draw the one grid, and the four blocks are in `packages/component/src/index.js`.

### 4.3 Marks on a canvas

- **Lines and boxes:** snap lines, the distance between two layers, the drag to select box, the line of a path being drawn. fxr draws them in the editor, in Decks and in the type lab.
- **Points and handles:** `PathNodeOverlay` draws round points for one path. It gains square and diamond marks and takes many paths.
- **Closes when:** one showcase page draws every mark on this list over one picture.

## Not in this plan

- fxr's side of the eight gaps: it swaps its copies when this is released, and drops the wrappers and dead code.
- The Figma library's masters for the new states: `plan-2026-12-31-figma-after-his-look.md`.
- The release. These change how every app looks, so they go out on his word after he has seen the before and after, and `SwitchXsAndRowStatesFromLabs` closes with it.

## The loop

- [x] 2.1 The menus
- [x] 3.1 The curve frame
- [x] 3.2 The rest of fxr's ticket
- [x] 1.1 The choice
- [x] 1.2 The checkbox
- [x] 1.3 The switch
- [x] 4.1 Rows and blocks
- [x] 4.2 Tiles and private blocks
- [x] 4.3 Marks on a canvas

It ends with one report and one sheet: each control before and after, beside its Figma picture.

## Who does what

Agents on Opus.

| Lane | Who | Phases, in order | Owns |
|---|---|---|---|
| A | one `kol-build-agent` | 2.1, 3.1, 3.2 | `Menu`, `MenuSelect`, `MenuDropdown`, `Bezier`, `KineticPanel.jsx`, the rows, `CanvasFrame` |
| B | one `kol-build-agent` | 1.1, 1.2, 1.3 | the three controls' values in the theme, their pages, the before and after sheet |
| C | one `kol-build-agent` | 4.1, 4.2, 4.3 | `RailTweaks`, the two screen chromes, the tile grid, `PathNodeOverlay` and the canvas marks |
| D | the main thread | `catalog.js`, the changelog lines, the docs, every report read against its line | the rest |

A, B and C run at the same time and share no file: A is the menus and rows, B is theme values, C is the gaps. An agent is not stopped in the middle of its work.

## What the review found, 2026-12-31

1. The filter and the settings menu were planned on `MenuDropdown`. The part is `MenuSelect`.
2. The menus' closing line named no page. It names two.
