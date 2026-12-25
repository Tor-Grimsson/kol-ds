# Plan — The style pages of the rebuilt library

**Raised:** 2026-12-23, him, on the old library's Colors page (`n48kE2bJtrFjl7wxst30xH` `3546:3325`) and its Sizes + effects page (`1453:66453`). Points verbatim: P1 "for me its not neccessary to import everythign to this file, I only want some table like this for color, type and effects" P2 "the only odd one of styles is typography but Im not married to this layout." P3 "can we settle this part first? then move to atoms?" P4 "Im reading that you will basically just use tables and swatches and text styles? no other elements?" P5 "check util first, I can put whatever in util thats needed and publish before we do this part" P6 "you remember how figma files are built? Cover page divider page then ➤ <name> and ↳ <name> pages ?" P7 "currently we have a plan that is too large I want each step to be a plan, this being one"
**Status:** W1, W2 and W3 built 2026-12-23, each acceptance line read and met; the rebuild file is unpublished. Since: `Effect row` added to the audit's table rows; `ui/tooltip` added to `color` (#1e1e1e in both modes, his yes), a row on the Colors page and the tooltip tiles bound to it, so `color` is 60 and the file 167. The four `color/shadow` variables got their names in the code (kol-theme 0.304.0, unpublished: `--kol-shadow-color-float`, `-float-near`, `-rail-up`; menu is the existing `--kol-app-well`), his yes. Closed 2026-12-23; the atoms are the next plan.
**Shape:** W › phase › list.
**End state, for his review:** `docs/operations/10-figma/09-style-pages.md`. Names and values: `docs/operations/10-figma/08-variables.md`.
**Files:** the rebuild `pkH8n7uJB7rIZltD92GtFk`. Util `l0tvnukIzRz2TzVCfmJhav`.
**Laws carried:** his yes before any Figma edit, however small; the KOL Figma law; only util parts on a page, no local copy; no new variable, group, collection or style; he publishes, never an agent; one Figma agent at a time, in the background.
**How a phase closes:** on its measurable acceptance line. One look and one audit when the plan closes.
**Comes from:** `plan-2026-12-23-library-rebuild.md`, split by step (P7). The atoms are the next plan.

## W1 — The rows util lacked (P5)

### 1.1 — Effect row and the Type row switch — ✅ built 2026-12-23, published by him
- `Effect row` (set `126:302`): Style, Light, Dark, Value, Variable; Light and Dark are slots on `Role row`'s grounds; the row is 128 high.
- `Type row` (`1:204`) has a `variable` switch, off by default, showing a Variable cell.
- **Acceptance:** both resolve as library parts from the rebuild file.

## W2 — The page list (P6)

### 2.1 — Pages — ✅ built 2026-12-23 (8 pages; Cover `17:76` on page `0:1`)
- The file's pages, in this order: `Cover`, `---`, `➤　Styles`, `　　↳　Colors`, `　　↳　Typography`, `　　↳　Effects`, `---`, `_trash`. The one empty page becomes `Cover`.
- `Cover` holds util's `Cover`, `type=Library`.
- **Acceptance:** 8 pages, names and order equal to the list, read by script; 1 `Cover` instance on the cover page.

## W3 — The three pages (P1, P2, P4)

### 3.1 — Colors — ✅ built 2026-12-23 (page `17:4`; 8 frames, 59 rows, 118 of 118 chips bound and in the right mode)
- One doc frame for each group of `color`, in order: surface, fg, oq, accent, status, ui, focus, shadow. Each is util's `Header`, a head `Role row`, one `Role row` for each variable, `Footer`.
- Each row: the variable's name, a chip bound to it in the Light cell and in the Dark cell with the value beside each, the code's token in Variable. Each cell sets the `color` collection's mode.
- **Acceptance:** 8 frames and 59 rows; 118 of 118 chips bound to a `color` variable, 0 raw fills; each cell's value text equals the variable's value in that mode; 0 layers on the page that are not a util instance or its override.

### 3.2 — Typography — ✅ built 2026-12-23 (page `17:5`; 2, 48 and 16 rows; 16 of 16 samples styled)
- Three doc frames. Fonts: 2 `Type row`. Ramp: 48 `Token row` in four blocks of twelve, the Specimen slot empty. Text styles: 16 `Type row` with the `variable` switch on, `ui` then `hw`.
- A text style row: its name, one sample line set in that style, the ramp step with size over line height, weight and tracking, and the code's class.
- **Acceptance:** 3 frames; 2, 48 and 16 rows; 16 of 16 samples carry the text style their row names; 48 of 48 ramp values equal the `ramp/*` variable; 0 layers that are not a util instance or its override.

### 3.3 — Effects — ✅ built 2026-12-23 (page `17:6`; 5 rows, 10 of 10 surfaces styled, 0 shadows cut)
- One doc frame: `Header`, a head `Effect row`, one `Effect row` for each of `shadow/float`, `shadow/menu`, `shadow/modal`, `shadow/tooltip`, `shadow/rail-up`, `Footer`.
- Each row: the style's name, a plain surface carrying the style in the Light slot and in the Dark slot, its offset, blur, spread and the `color/shadow` variable it reads, and the code's token.
- **Acceptance:** 5 rows; 10 of 10 surfaces carry the effect style their row names; each surface's fill is bound to a `color` surface variable; 0 shadows cut by a cell, read from each surface's shadow reach against its cell's bounds.
