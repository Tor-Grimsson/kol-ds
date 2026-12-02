# Plan — One component set: the kolbox and folio branches fold into the code

**Raised:** 2026-11-29, him. Points verbatim: P1 *"figma doesnt really matter does it, its more about the code agreeing? so where do we beginnin untangeling the knot?"*; P2 (2026-11-27, ARCHITECTURE §8) *"in DS we want just ONE set of components with themes"*; P3 (2026-11-24) *"folio should take kolbox theme"*; P4 *"I dont understand but I trust you and youll explain it after?"*.
**Status:** 1.1 and 1.3 built 2026-11-29, about 1.5 hours for the run, 1.4 Button built, about 1.5 hours. W1 published 2026-11-29 (kol-theme 0.230.0, kol-component 0.384.0, kol-shell 0.133.0). 1.5 re-sized. W2 Fields built and published 2026-11-29 in 3 runs, about 1.5 hours in all (kol-theme 0.233.0, kol-component 0.387.0). W3 built and published 2026-11-29 in 3 runs, about 1.5 hours (kol-theme 0.236.0, kol-component 0.390.0, kol-shell 0.134.0); the one Menu is in it. W4 built and published 2026-11-29 in 2 runs, about 45 minutes (kol-theme 0.238.0, kol-component 0.392.0, kol-shell 0.136.0). W5 built and published 2026-11-29 in 1 run, about 30 minutes (kol-theme 0.239.0, kol-component 0.393.0): the branch grep sums to 0 across packages. W6 built and published 2026-11-29 in 1 run, about 30 minutes (kol-theme 0.240.0, kol-component 0.394.0, kol-shell 0.137.0). ALL SIX Ws CLOSED: 11 runs, about 7 hours. Old names are aliases until 2026-12-29 (`_tmp/2026-11-29-one-set-fold/w6-renames.md`). For his review: AppFloatNav now has six variants (`toolbar` and `phone` added) against the 2026-10-30 ruling of four.
**Shape:** W › phase › list.
**Laws carried:** one set of components, a theme is values only, a component never asks which theme it is in (§8). Kolbox is a theme, never a part name. `variant` is a different job, never a look. Nothing is deleted: a folded branch goes to `_tmp/2026-11-29-one-set-fold/`. A prop or export that goes stays accepted as an alias on the 30-day ledger, so kol-fxr and the other consumers keep resolving. Code only, no Figma writes; the library follows after (`plan-2026-11-29-kolbox-in-the-library.md`, now waiting on this plan). Code builds go to kol-build-agent, one check at the end of each run. Finished, checked work publishes the same turn.
**How a phase closes:** measurable acceptance line first, the gate covering the change green, then Playwright on the component's showcase preview in the default theme and the kolbox theme, light and dark, looked at by me. P4: each closed phase gets five plain lines for him: what the part was, what it is now, what he would notice.
**Time:** the audit's figure was about 140 hours. W1 took 2 runs of about 1.5 hours each plus about half an hour of follow-ups. Re-sized on that rate (1.5 hours a run, 4 to 5 parts a run): W2 Fields 4 runs, about 6 hours. W3 buttons, menus and overlays with the Menu rebuild 4 runs, about 6 hours. W4 rails and shell 3 runs, about 4.5 hours. W5 tables, lists and content 2 runs, about 3 hours. W6 the names 1 run, about 1.5 hours. Left: 14 runs, about 21 hours.

**The source:** `_tmp/2026-11-27-theme-audit/audit.md`. 97 rows: 62 kolbox, 35 folio. Its "Editor only" rows are gone since the editor left on 2026-11-29. On most markup rows the audit's suggestion is "adopt for everyone": the kolbox build is the complete one.

**The pattern, the same in every phase:**
1. The surviving markup becomes the only markup (mostly the kolbox build).
2. Every number and colour the branches differed by becomes a neutral property (`--kol-btn-h`, not `--kol-kolbox-btn-h`). The default theme sets it on `:root`; the kolbox theme sets it under `[data-theme-variant="kolbox"]`, the switch that already exists.
3. The `variant === 'kolbox'` and `'folio'` return paths and the `.kol-*--kolbox` and `--folio` selectors go to `_tmp/`. `variant="kolbox"` and `variant="folio"` stay accepted and do nothing.
4. Folio rows follow P3: folio wears the kolbox theme, so a folio branch is dropped unless the audit marks it worth keeping as an option.
5. A row the audit calls a different job becomes a real variant under a plain name, built on the audit's suggestion and listed for his review, never asked first.

**Why this order:** Button, Dropdown, the modals and the search modal are built on Tooltip, Menu and the panel shell. Fold the ground first and each part above it is a smaller job.

---

## W1 — The ground, and the proof

### 1.1 — Tooltip (P1, P2) — ✅ built 2026-11-29
- The measured tooltip (stays inside its rail, wraps, no double tip) is the one Tooltip. The CSS-only folio hover tooltip goes.
- `InTooltipKolbox` becomes `InTooltip`; the old name is an alias.
- **Acceptance:** `grep -cE "variant === ['\"](kolbox|folio)['\"]"` on the Tooltip code in `packages/component/src/utilities/Popover.jsx` returns 0; `grep -c "kol-tooltip--\(kolbox\|folio\)" packages/theme/*.css` sums to 0; the Tooltip preview renders in both themes with 0 console errors.

### 1.2 — Menu (P1, P2) — MOVED to W3: the default Menu is the engine under Dropdown, MultiSelect, ContextMenu, MenuFilter, Card and AccountMenu (trigger, search, fused mode, composed rows, float stacking), not an old `items` list. Folding it is a rebuild that takes Dropdown and MenuList with it. Found by the 1.1 run, Menu.jsx untouched
- `MenuKolbox` (groups, check, shortcut, submenu flyouts, typeahead) is the one Menu. The old `items` API keeps working by being mapped onto one group. `MenuFolio` goes.
- **Acceptance:** `Menu.jsx` has one return path (0 matches of the grep above); every existing Menu preview and every `items` caller in `packages/*/src` and `apps/*/src` renders, 0 console errors.

### 1.3 — The panel shell (P1, P2) — ✅ built 2026-11-29 (`PanelShell`; one `.kol-modal-dim--folio` selector waits for W3's CommandOverlay)
- `KolboxShell` (header, scroll body, footer) is the one shell under PopoverPanel, ModalShell and ModalDialog. Exported as `PanelShell`, my pick for his review; `KolboxShell` stays as an alias.
- ModalDialog keeps movable and blocking for everyone; folio's own dim layer goes.
- **Acceptance:** 0 matches of the grep in `Popover.jsx`, `ModalShell.jsx` and `Modal.jsx`; confirm and prompt open and close on Enter and Esc in both themes.

### 1.4 — Button (P1, P2) — ✅ built 2026-11-29 (default theme measures the same per size as before; kolbox 24 high, 0/12, radius 4, 11/16. Kolbox's inverted tone draws as its primary so one OK button is right in both themes)
- One markup: the auto tooltip on icon-only buttons and the 24 hover layer for everyone. Height, padding, radius, type, icon size and tone fills from `--kol-btn-*`. Folio's trailing glyph and keep-focus become props.
- **Acceptance:** 0 matches of the grep in `Button.jsx`; `KOLBOX_TONES` and `FOLIO_TONES` are gone from the file; a default-theme Button measures the same height, padding and radius as before the fold, and a kolbox-theme Button measures 24 high, 12 padding, 4 radius.

### 1.5 — Re-size the rest — ✅ 2026-11-29
- From W1's real hours, W2 to W6 get their run counts written into this header before any of them starts.
- **Acceptance:** the Time line above carries a number per W.

---

## W2 — Fields
**Run 1 of 4 — ✅ built and published 2026-11-29** (kol-theme 0.231.0, kol-component 0.385.0): Input, Textarea, FieldPair, LabeledControl, Kbd. About half an hour. Decided for review: select-all on first press for every Input; `useFieldCommit` commits only on a changed value; `variant="kolbox"` keeps Input at `sm` and Textarea at the browser's rows.
29 rows: Input, Textarea, FieldPair, LabeledControl, Slider, QuantityInput, ToggleSwitch, ToggleCheckbox, XYPad, ColorInputRow, ColorSwatch, SwatchGrid, SwatchControls, AlignmentGrid, ParamBindDot, the spectrum controls, Kbd.
- Adopted for everyone: commit-and-step on Input (`useKolboxField` becomes `useFieldCommit`), slot FieldPair, `controlFirst`, the editable Slider readout and stops, the typed QuantityInput, the full ColorInputRow.
- Real variants, for his review: SwatchControls' fill-and-stroke stack, AlignmentGrid `layout="strips"`, the read-only colour line.
- **Acceptance:** 0 matches of the grep across the 17 files; the 13 values rows measure the same in the default theme as before.

**Run 2 of 4 — ✅ built and published 2026-11-29** (kol-theme 0.232.0, kol-component 0.386.0): Slider, QuantityInput, ToggleSwitch, ToggleCheckbox, XYPad. About half an hour. Decided for review: QuantityInput's kolbox build is `controls="field"`; the Slider readout commits on Enter or leaving; the checkbox is keyboard reachable in every theme.

**Runs 3 and 4 — ✅ built and published 2026-11-29** (kol-theme 0.233.0, kol-component 0.387.0): ColorInputRow, ColorSwatch, SwatchGrid, SwatchControls, the spectrum controls, AlignmentGrid, ParamBindDot. About 25 minutes. W2 is closed: 0 matches of the grep across the 17 Fields files. New variants for his review: ColorInputRow `joined` and `variant="readonly"`, SwatchStack `variant="compact"`, AlignmentGrid `layout="strips"`.

## W3 — Buttons, menus and overlays, the rest
ButtonGroup, ButtonSplit, AccountMenu (`compact`), TabsRow, TabsDocument, FindBar, MenuBar, Dropdown, DropdownStepper, CommandOverlay, ShortcutsOverlay, ReadingContents, SelectionOverlay, Toast.
- **Bridges to remove** (left by W2 run 4 so kolbox callers see no change): ~~ParamBindDot's `THEME_WORDS` bridge that opens `Menu variant="kolbox"` for a caller passing `variant="kolbox"` or `"folio"` (goes with the Menu fold)~~ ✅ removed 2026-11-29 (W3 run 1, the Menu fold; the theme words keep `align` at `start`); ~~AlignmentGrid `layout="strips"` passing `variant="kolbox"` to ButtonGroup's icon group (goes when that build gets a plain name)~~ ✅ removed 2026-11-29 (W3 run 2: the icon group is `variant="icons"`).
- **Acceptance:** 0 matches of the grep across these files; the search modal opens, filters and closes in both themes.

**Run 1 — ✅ built and published 2026-11-29** (kol-theme 0.234.0, kol-component 0.388.0): the one Menu (the default engine plus kolbox's groups, check, shortcut, flyouts, typeahead), MenuList, MenuRow, Dropdown, DropdownStepper, ParamBindDot bridge removed. About 45 minutes. Decided for review: Dropdown keeps two builds picked by the plain boolean `fused`; three `--kolbox` hook classes stay on the markup for kol-fxr, on the ledger, and go in W6.

**Run 2 — ✅ built and published 2026-11-29** (kol-theme 0.235.0, kol-component 0.389.0, kol-shell 0.134.0): ButtonGroup, ButtonSplit, AccountMenu, TabsRow, TabsDocument, FindBar, MenuBar, the AlignmentGrid bridge removed. Every kolbox and default preview measures the same as before in both themes, light and dark. Decided for review: plain builds ButtonGroup `icons` and `track`, TabsRow `track`, AccountMenu `compact`, MenuBar `rail`; ButtonSplit picks its shape by `onMenu` and `iconOnly`; TabsDocument's default is now the one strip (Folio's was); `kol-tabs--kolbox-sm` stays on the markup as kol-fxr's hook, on the ledger.

**Run 3 — ✅ built and published 2026-11-29, W3 closed** (kol-theme 0.236.0, kol-component 0.390.0; kol-shell unchanged): CommandOverlay, ShortcutsOverlay, SelectionOverlay, ReadingContents, and the last `.kol-modal-dim--folio`. W3 is closed: 0 matches of the grep across its files. Every default and kolbox preview measures the same as before in both themes, light and dark; the search modal opens, filters, moves, runs and closes in both. Decided for review: CommandOverlay keeps two builds, the grouped one asked for by `groups` or `mode="commands"`; ShortcutsOverlay `variant="search"`; SelectionOverlay `variant="corners"`; Folio's ReadingContents parts are optional props. Toast had no branch and is unchanged. Bridge left: the grouped search modal passes `variant="kolbox"` to TreeRow until W5.

## W4 — Rails and shell
Rail, RailHeader, RailSwitcher, LabeledControlSection, EditorShell, StatusBar, ToolRail, ToolRailSlot, AppFloatNav (transport; the phone nav as a real variant), DocumentCapsule (`breadcrumb`), CatalogPage, CatalogGrid, TimelineDock.
- **Acceptance:** 0 matches of the grep in `packages/shell/src` and the rail files in `packages/component/src`.

**Run 1 — ✅ built and published 2026-11-29, 2026-11-29** (kol-theme 0.237.0, kol-component 0.391.0, kol-shell 0.135.0 prepared): Rail, RailHeader, RailSwitcher, LabeledControlSection, StatusBar, ToolRail, ToolRailSlot. 0 matches of the grep in their files; every default and kolbox preview, AppFloatNav's transport, EditorShell kolbox and apps/folio `/new` measure the same as before, light and dark. Decided for review: plain builds Rail `mode="docked"`, RailHeader `docked`, LabeledControlSection `variant="rail"`, ToolRail `variant="dock"`; one neutral family `--kol-rail-*`; Folio's bare Rail and toolbar row are drawn in apps/folio itself; `kol-section--kolbox` and `kol-section-title--kolbox` stay read as kol-fxr's hooks, on the ledger.

**Run 2 — built and published 2026-11-29, 2026-11-29** (kol-theme 0.238.0, kol-component 0.392.0, kol-shell 0.136.0 prepared): EditorShell, TimelineDock, AppFloatNav, DocumentCapsule, CatalogPage, CatalogGrid, and the lobby ticket TooltipUnderOpenLayer. 0 matches of the grep in `packages/shell/src` and the run's component files; every default and kolbox preview measures the same as before, light and dark; the layer timeline and the toolbar transport play, scrub and take keys. Decided for review: plain builds EditorShell `docked`, TimelineDock `layers`, AppFloatNav `variant="toolbar"` and `variant="phone"`, DocumentCapsule `breadcrumb`, CatalogPage and CatalogGrid `browser`; `folio` draws the plain build on all six; the open-layer list sits apart from the keyboard stack.

## W5 — Tables, lists and content
Table (the `columns` mode is the one Table; the file list becomes `FileTable`), TreeRow, ContentCard (`file`), SectionText (`pageHeader`), CodeBlock, Figure, Link.
- **Acceptance:** 0 matches of the grep in these files.

**Run 1 — built and published 2026-11-29, 2026-11-29** (kol-theme 0.239.0, kol-component 0.393.0 prepared; kol-shell unchanged): Table, FileTable, TreeRow, ContentCard, SectionText, CodeBlock, Figure, ColorPickerPopover (the sweep), and CommandOverlay's rows on TreeRow `list`. The grep sums to 0 across `packages/*/src`. Link had no branch. Decided for review: Table `variant="list"` beside default and simple; TreeRow `list`; ContentCard's record card picked by `file`; SectionText `pageHeader`; CodeBlock `header`; Figure's image build picked by `src`; ColorPickerPopover `variant="panel"` and `"swatches"`; Folio's tree rows, table of books, cover card and section heads are drawn in apps/folio; `kol-tree-row--kolbox` stays on the row as kol-fxr's hook, on the ledger.

## W6 — The names
- The 34 `--kol-kolbox-*` and 26 `--kol-folio-*` properties that are left become neutral properties set per theme. `data-kolbox-overlay`, `-menu` and `-popover` lose the theme word. `KolboxGlyph` gets a plain name, alias kept.
- **Acceptance:** `grep -rcE "variant === ['\"](kolbox|folio)['\"]" packages/*/src` sums to 0; `grep -rc "\-\-kolbox\b\|--folio\b" packages/theme/*.css` sums to 0; the only `kolbox` left in `packages/theme` is inside `[data-theme-variant="kolbox"]` blocks and the alias list.

**Run 1 — built and published 2026-11-29, 2026-11-29** (kol-theme 0.240.0, kol-component 0.394.0, kol-shell 0.137.0 prepared): 23 `--kol-kolbox-*` and 15 `--kol-folio-*` properties, 7 attributes, 30 classes, 2 theme files and `KolboxGlyph` take plain names; every old name in a marked alias block until 2026-12-29 (ledger, Theme names). Handover table for kol-fxr: `_tmp/2026-11-29-one-set-fold/w6-renames.md`. Decided for review: the `--kol-ui-*` family for the tool UI's values and type roles, `--kol-reader-*` and `data-reader-*` for Folio's paper palette and its type roles, `kol-overlay-surface`, `kol-icon-hairline`, `kol-chevron`, `IconGlyph`; the unused `folio` theme variant kept only in the alias block.
