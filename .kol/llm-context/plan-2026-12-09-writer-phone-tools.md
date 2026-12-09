# Plan — The writer's tools on a phone

**Raised:** 2026-12-09, his ruling "hmmm at least write" (Write opens on a phone) and kol-fxr's walk at 390 that followed. Points verbatim: "Ds writer? do you have an idea how to?", "ok do you wanna plan it?". kol-fxr's finding: "Size, Style (weight) and Text colour cannot be reached. fxr's ToolRow wraps tools that don't fit out of sight, and More tools then lists the `more` rows that Write hands it from Rich's menus. Those rows … have no Size, weight or colour rows, so those three tools are lost at this width."
**Status:** PARKED 2026-12-09 on his word ("I dont trust you to do anything.. I need to see things. so lets just move past it."). Built and published before that: W1 and W2 (kol-folio 0.3.2, kol-component 0.428.0); kol-fxr swapped its writer chrome. Not confirmed: kol-fxr's rerun of Size and Style after the fix. His verdict on kol-fxr's recording of Write at 390: "an absolute abomination". It is the desktop writer squeezed into a phone (the page a strip, the document rail open under it, a three-stub tool row, More tools a full-screen list). W1 to W3 made tools tappable and did not make a phone layout. Nothing more is built here until he has seen a picture of it first.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §10 (the DS owns the UI, an app owns its engines); one build per control; never touch user-facing copy (the labels are the tool row's own: Size, Style, Text colour); no push until it is done.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## What is there today (read 2026-12-09)

- `packages/folio/src/Rich.jsx` draws the tool row's tools (`toolbar`, line 577) and hands its host the menus (`menus`, line 569) as flat rows: `[label, run, shortcut, checked]`, `'-'`, `{ heading }`.
- Size, Style and Text colour exist only as tool-row controls: `setSize` (537), `setStyle` (536), and the colour picker anchored to the colour button (`inkAt`, 593 to 600). `menus.format` has none of the three.
- The row that hides what does not fit, and its More tools menu, is drawn twice: `packages/folio/src/EditorChrome.jsx` `ToolRow` (23) and kol-fxr `src/writer/EditorChrome.jsx` `ToolRow` (32). Each has its own `menuItems` that turns the flat rows into menu items, and neither knows a row that opens a list.

## W1 — The three tools are in the Format menu

### 1.1 — Size and Style as rows that open a list
Answers: "Size, Style (weight) … cannot be reached".
- A row may open a list: `{ label, items: [rows] }`, beside the three shapes there are. `menus.format` gains `Size` (the tool row's 16 sizes, the current one checked) and `Style` (the open font's weights by name, the current one checked), built from the same options the tool row's two dropdowns use, calling `setSize` and `setStyle`.
- `menuItems` in `packages/folio/src/EditorChrome.jsx` passes a row with `items` through as a submenu (KOL's Menu already draws `{ label, items }`).
- Acceptance: at 390 wide, More tools lists Size and Style; picking `24 pt` sets the selection's computed font-size to 24px, and picking `Bold` sets its font-weight to 700. Yes or no, read by script. At 1280 the Format menu lists the same two rows and the tool row's dropdowns still work.

### 1.2 — Text colour as a row, its picker on screen
Answers: "… and Text colour cannot be reached".
- `menus.format` gains `Text colour`, which opens the same picker the button opens (`setInkOpen`).
- The picker is anchored to the colour button, which is out of sight on a phone. When the button is not drawn (its box has no size), the picker anchors to the tool row instead.
- Acceptance: at 390, More tools, Text colour opens the picker with its whole box inside the 390 by 844 screen (left ≥ 0, right ≤ 390, bottom ≤ 844); picking a colour sets the selection's computed colour to it. At 1280 the button opens the picker under itself as today (0 px moved).

## W2 — One tool row

### 2.1 — fxr draws the DS's writer chrome
The cause under W1's double work: the writer's chrome is drawn in two repos (§10).
- `packages/folio` exports the writer's chrome parts it already has: `ToolRow`, `menuItems`, `barMenus`, `CommandPalette`. kol-fxr's `FindBar` and `StatusBar` have no twin here; they are lifted into `packages/folio/src/EditorChrome.jsx` and exported.
- kol-fxr swaps its `src/writer/EditorChrome.jsx` to them, keeps its own `mainMenus` (it feeds fxr's main menu, an fxr part of its own shape) and `LibraryTree` (fxr's file system), retires its copy to its `_local/retired/`, and measures Write against its baseline.
- Acceptance: kol-fxr `src/writer/` holds 0 definitions of `ToolRow`, `FindBar`, `StatusBar` or `CommandPalette`; Write at 1280 differs from fxr's baseline only where the contract lists a look as on purpose; W1's two acceptance lines hold in fxr at 390 with no page errors.

## W3 — Check on a phone, in fxr

### 3.1 — The walk
- kol-fxr at 390: Home, More, Write; select a word; More tools, Size, 24 pt; More tools, Style, Bold; More tools, Text colour, pick one; Home in the bar.
- Acceptance: every step lands (the three computed values above), nothing drawn past 390 wide or 844 high, 0 page errors. A recording of the walk at 30fps is watched before it closes.

## PARKED

### P0 — A phone layout for Write — PARKED: his word 2026-12-09; anything proposed is shown to him as a picture before it is built
- Write is open on a phone in kol-fxr as it stands (his "at least write"), in the state his verdict describes.

### P1 — The reader in fxr — PARKED: his "lets park this for now, its not important" (2026-12-09)
- fxr needs only the reader, over its own file system. KOL's standalone reading page is kol-shell's `ReaderPage` (one centred column that scrolls, a left rail slot, On this page and an aside on the right, previous and next at the foot). His open questions, unanswered: one page or two, down or left and right, full screen, overlay.

### P2 — Monitor and Type on a phone — PARKED: his ruling was "at least write"
- Both stay gated under 768 in kol-fxr.
