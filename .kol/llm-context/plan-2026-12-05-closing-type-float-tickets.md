# Plan — Closing: what the type plan, the float rename and the nine fxr tickets left open

**Raised:** 2026-12-05, him: "can we can a closing /p to adress all open". Sources: `plan-2026-12-04-type-in-figma-one-ramp-one-specimen.md` (its "Still open" line), the float fold (`_local/retired/132-float-fold/`), the nine fxr tickets of plan 94 (`lobby/inbox/`, all addressed, none closed).
**Status:** BUILT 2026-12-05, published the same day: kol-theme 0.252.0, kol-component 0.405.0, kol-shell 0.141.0, kol-dashboards 0.19.0, kol-styleguide 0.32.0, kol-icons 0.78.0, with kol-resume 0.2.1, kol-store 0.3.2 and kol-brand 0.2.1 (all nine read on the registry). 9 of 9 fxr tickets closed with receipts (Button's item 2 and TreeRow's 450 active weight ruled no, 2026-12-04). **Open, by name:** the Figma library publish, accepting it in util and removing the empty Styleguide page (his clicks in Figma); the three icons with no correct twin, `layer-autolayout`, `layer-section` and `no-paint`, kept on their old drawing until he rules; 4.3, PARKED.
**Shape:** W › phase › list.
**Laws carried:** code first, Figma copies code and never chooses (LAW 21); one component set, a theme is values only (ARCHITECTURE §8); nothing is deleted, code to `_local/retired/`, Figma to `_trash`; a name that leaves keeps an alias and a ledger row; page setup is a guide (`PAGE-SETUP.md`), util parts without exception; one Figma worker at a time in the library; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## Closed by his word, 2026-12-05

- The hero on phones: stays two lines at 375. It steps 96, 80, 56 already; he sees no problem.
- `font/name` for TG Rot and Malromur: stays the short name.

## W1 — The names that still say the old thing

### 1.1 — Figma's float variables follow code's `app` names — ✅ built 2026-12-05

- Cause: code renamed the float style's tokens to `--kol-app-*`; the Figma variables that mirror them are still `float/*`, and the 16 `roles/app` styles still take their font from `font/float`.
- The Figma variables whose code token moved (h, t, px, ic, row, gap-ic, menu-r, list-r, window-r, inset, chev, label-w) are renamed `app/*`. Renames only, ids kept. The ones that mirror what code kept as float (`float/module-*`, `collapsed-h`, `fold-h`) stay.
- `font/float` is renamed to what code reads now (the sans family); the styles keep their binding through the rename.
- Acceptance: 0 Figma variables named `float/*` whose code token is `--kol-app-*`; bound-node counts per page equal before and after; 0 missing fonts.

### 1.2 — The sans set's token and file lose `-gothic` — ✅ built 2026-12-05

- Cause: `--kol-font-family-sans-gothic` and `kol-type-sans-gothic-classes.css` were named for Special Gothic; the set now follows the font mode.
- The token and the file take a name for what they are (the sans set). The old token stays as an alias and the old file as an import, each with a ledger row.
- Acceptance: 0 reads of the old token outside the alias; the five-mode capture of `.kol-sans-h1` equal before and after; `validate:retirements` lists both.

### 1.3 — The ui roles in Figma read the font code reads — ✅ built 2026-12-05

- Cause: nine `roles/ui` styles bind `font/set/ui` (Inter in every mode) while code reads the sans family, which a font mode changes.
- They are rebound to the variable that mirrors `--kol-font-family-sans`.
- `roles/ui/help-medium` goes (ruled 2026-12-05: "yes"). It has no class in code, now or retired, and one live layer on Molecules. That layer moves to `roles/ui/help`; its `_trash` uses are unbound to plain values first, as the 27 were; then the style is removed.
- Acceptance: for each of the nine, the resolved family equals code's computed family in all five modes (script, 0 differences); 0 styles named `help-medium`; 0 text nodes on a missing style; every `roles/ui` style has a `.kol-ui-*` class.

## W2 — Figma gets kolbox's type values

### 2.1 — The role variables that switch with the theme — ✅ built 2026-12-05

- Cause: code now carries each ui role's font, size, line height and weight as variables (`--kol-ui-<role>-*`), and kolbox sets its own for `value` (the sans, 11/16, 450) and three weights in dark; Figma holds the old mono 12 for the value.
- The theme collection gets the matching variables with the kolbox values; `roles/ui/value` binds to them. Only the variables that differ by theme are added.
- Acceptance: in the kolbox modes `roles/ui/value` resolves to Inter 11/16 at 450 and in the default mode to mono 12/16 at 400; the Input masters that show a value draw it; 0 missing fonts.

## W3 — The editor icons leave the folder named kolbox

### 3.1 — Sort the 32 in code (ruled 2026-12-05, on `_local/trash/_media/screenshots/001-before-888/002-kolbox-folder-all-32-icons.png`) — ✅ built 2026-12-05

- Cause: `packages/icons/src/kol-icon-set-editor/kolbox` is a folder named for a theme, and most of its drawings are wrong. His words: "kolbox icons are wrong"; "I crossed out what is wrong ... to be safe I think lets keep those i didnt cross out".
- Kept, moved into `design` under their own names (10): background-blur, brand-flow, collapse-all, export, flatten, layer-absolute, layer-blur, layer-text, paint-gradient, paint-video.
- Crossed out, leave the set to `_local/retired/` (22): adjust, drop-shadow, fill-style, inner-shadow, keyframe-add, layer-autolayout, layer-image, layer-rectangle, layer-section, layer-slot, layout-vertical, no-paint, paint-image, pen-tool, tool-crop, tool-frame, tool-hand, tool-image, tool-pattern, tool-pen, tool-select, tool-text.
- Each crossed name keeps resolving, pointed at the correct icon that already exists. The match is made by LOOKING at the drawings across the whole set, never by name ("you only diff against names, but names have changed"): each of the 22 is rendered beside its candidates and the pick is shown to him on one sheet. A crossed icon with no correct twin in the set is listed for him, and its name stays on the old drawing until he rules.
- Every old path and name keeps loading (fxr imports them), with ledger rows; `tags.json`, `cuts.json` and the icon inventory follow.
- Acceptance: the folder `kolbox` is gone from `kol-icon-set-editor`; all 32 old names still load through the icon loader (script, 32 of 32); 10 files moved unchanged (byte compare); each of the 22 has either a replacement shown on the sheet or a row on the no-twin list; the duplicates gate is clean; 0 fxr imports break (grep of kol-fxr against the alias list).

### 3.1b — `collapse-layers` and `collapse-all`, drawn as a pair — ✅ built 2026-12-05

- Tonight's `design/collapse-layers` is crossed out. It is redrawn from his picture (2026-12-05): three lines, a small down chevron beside the first line and a small up chevron beside the last, tight to the lines.
- His word, 2026-12-05: "collapse layers and collapse all should be related right? its just a matter of 1 vs 2 chevrons, so design them together". The two share one drawing: the same three lines, the same chevron shape and place; `collapse-all` has one chevron, `collapse-layers` two. `collapse-all` is one of the ten kept, so it is redrawn onto the shared base, not replaced.
- To the set's spec: 24 grid, 1.5 stroke, `currentColor`.
- Acceptance: with the chevrons taken out, the two files' line paths are identical (script); both shown to him at 16, 24, 32 and 48 beside his picture, in dark and light; he says yes.

### 3.1c — A strikethrough S icon — ✅ built 2026-12-05 (the set's `strikethrough` is already an S; nothing drawn)

- His word, 2026-12-05: "we need a strikethrough S icon". A new glyph in `typography`: the letter S with a line through it. The set has `typography/strikethrough` already: it is looked at first, and if it is not an S it stays and the new one is named beside it (`strikethrough-s`).
- To the set's spec, with its tags, inventory row and the Figma iconset in 3.2.
- Acceptance: shown to him at 16, 24, 32 and 48 beside the existing `strikethrough`, `underline`, `bold` and `italic`, in dark and light; he says yes; the duplicates gate is clean.

### 3.2 — The Figma iconset follows — ✅ built 2026-12-05

- The "kolbox" frame (`2614:1185`) goes; each icon sits in the frame of its group; the redrawn `play` family and `collapse-layers` from the tickets are added.
- Acceptance: 0 layers named kolbox on Iconset; the icon count per Figma frame equals the count per code folder.

## W4 — Found on the way, the same defect elsewhere

### 4.1 — Seven class renames that shipped with no alias — ✅ built 2026-12-05

- Cause: the 2026-11-29 fold removed theme classes without an alias; `kol-content-card--kolbox` was restored by a ticket, seven more were not (`kol-tree-row--kolbox-*`, `kol-table--kolbox`, `kol-section-text--kolbox`, `kol-codeblock--folio`, `kol-figure--folio`, `kol-color-popover-rule--kolbox`, `kol-color-picker--folio`).
- Each gets its alias rule and a ledger row, the same way; consumers are grepped first and only names a consumer uses are restored.
- Acceptance: every one of the seven a consumer uses computes the same as its replacement (script); `validate:retirements` lists them.

### 4.2 — Three fixes on what the tickets built (ruled 2026-12-05: "yes to 1 2 3") — ✅ built 2026-12-05

- Focus ring: kolbox draws none at all today. Fix: no ring on a mouse press, a ring when the control is reached by Tab (`:focus-visible`).
- Transport icons: `play` is 14 by 16 and larger than its neighbours. Fix: pause, stop and the rest of the transport row take the same footprint, and the carets share the triangle again.
- Avatar ring: its default colour changed for every theme. Fix: the ink at 40% under kolbox only (white in dark, dark in light, so it shows in both), the old line colour everywhere else.
- Acceptance: under kolbox, a Button, Input, menu trigger and group cell compute an outline after Tab and none after a click (script, 4 of 4 each way); every transport glyph's drawn box is equal within 0.5 (script on the paths); the Avatar ring computes the old line colour in the default, minimal and reader themes and white at 40% in kolbox dark and light.

### 4.3 — PARKED: the audit and the gates

- `pnpm validate` is red on 24 of 40 gates, older than these plans. The library audit has old errors on Atoms, Molecules and Organisms masters. Neither was caused here; each is its own plan.
- The `list-no-gap` exemption for `SpecimenSample` is one line in the kol-figma skill's `audit.js` in dotfiles: his file.
- The kol-website ticket `LibraryWebsitePagesOffLive` stays in the inbox on his word.

## W5 — Out

### 5.1 — Ship, then close — ✅ built 2026-12-05 (9 of 9 tickets closed; the library publish is his)

- His steps, in order: publish kol-theme (BREAKING: `--kol-ui-row-weight` changed meaning; kol-fxr reads it in four files and moves to `--kol-ui-list-row-weight`), kol-component, kol-shell, kol-dashboards, kol-styleguide, kol-icons. Then publish the library, accept it in util, remove the empty Styleguide page.
- Before the publish: the changelog entries are written (the float names, the content card alias with the word "removed", the row weight break), and kol-fxr is told about the four files through the lobby.
- After the publish: the nine tickets move from addressed to closed with the shipped versions; `02-shipped-packages.md` follows.
- Acceptance: 9 of 9 tickets closed with a version each; kol-fxr's receipt for each shows it; a second file using the library shows the three style groups with 0 detached styles.

### 5.2 — Close the plans — ✅ built 2026-12-05

- `plan-2026-12-04-type-in-figma-one-ramp-one-specimen.md` and this plan get their final status; the phase log (`docs/operations/09-phase-log/`) gets the entries; working pictures the two plans left in `_local/screenshots/` move to `_local/tmp/`.
- Acceptance: both plans read BUILT with no open line that is not PARKED by name.

## Run of 2026-12-05, on his go

- 1.1: 20 variables renamed `app/*` (`kol-color/float/well` too). Six stay float: `module-w`, `module-gap`, `module-w-wide`, and `chev-lg`, `label-gap`, `list-row` (no code token). The 13 sans `roles/app` styles bind `font/sans`; `font/float` is marked retired but layers on Atoms, Molecules and `_trash` still bind it directly. Snapshot: `_local/retired/412-figma-work/018-closing-figma/before.json`.
- 1.2: the token is `--kol-font-family-sans-set`, the file `kol-type-sans-classes.css`. 0 consumer hits. The retirements gate now sees a retired variable and a retired file.
- 1.3: nine styles on `font/sans`; `help-medium` gone (its one live layer was the Toast master's message, now 400); 359 styles.
- 2.1: `ui/value-font`, `ui/value-text`, `ui/value-weight` added; `ui/row-weight` is `ui/list-row-weight` and off `roles/ui/row`; the 10 sm Input masters read `roles/ui/value`. Open, goes with 3.2: `roles/ui/document` gets the title weight binding code has. The xs Input stays mono 8/12 in Figma: one style cannot carry kolbox's 11/16 too.
- 3.1: folder gone; 19 names aliased to existing icons, 10 kept moved; no twin for `layer-autolayout`, `layer-section`, `no-paint` (old drawings kept in `design`). Sheets `_local/trash/_media/022-closing-plan-pictures/003` to `006`. 3.1c: the set's `strikethrough` already is an S with a line, nothing drawn. Carets share play's triangle again (fxr: two caret uses draw about 1 unit larger).
- 4.1: only `kol-color-popover-rule--kolbox` had a consumer (kol-fxr `PopoverPaint.jsx`); restored. The other six: 0 uses, not restored.
- 4.2: the kolbox blanket rule is out (`_local/retired/133-kolbox-focus-blanket/`); rings draw on Tab only, as every theme. The Input keeps its field line. Transport row on play's box, loop, shuffle and seek left alone. Avatar ring: kolbox reads `--kol-fg-40`; that last swap is not measured in a browser yet.
- Owed: his eye on sheets 003 to 006 (now in `_local/trash/_media/022-closing-plan-pictures/`), then 3.2 (Figma iconset), then W5.
- 3.1b redrawn, same day: the three-line pair was wrong. Measured from Figma's own Layers icon in his screenshot (2 image px per px): FOUR lines 8 long, 1 thick, 3 apart; chevrons 5 wide by 3 tall, 1 px after the lines, the down one level with the first line, the up one with the last; 14 by 10 in all. At 1.5 times that is the set's 1.5 stroke: lines y 5.25, 9.75, 14.25, 18.75, x 2.25 to 12.75; chevrons x 15.75 to 20.25. `collapse-all` is the same with the down chevron only. Old pair in `_local/retired/137-collapse-pair-three-lines/`; picture `_local/trash/_media/screenshots/001-before-888/007-collapse-pair-measured.png`.
- 3.2, 2026-12-05 02:04 (playbook): the kolbox frame to `_trash` as `_kolbox`, 14 cells into Editor/design, `collapse-layers` added, 23 icons redrawn from the code SVGs; bounds equal code, counts per frame equal code (design 182, transport 28, triangle 15); audit 0 errors on Editor, Signal, triangle. `roles/ui/document` takes the title weight binding.
- W5, 2026-12-05: the nine packages published and read on the registry; `02-shipped-packages.md` follows. All nine tickets closed in `lobby/done/` with the version each, receipts returned to kol-fxr with what it does after the bump; Button's item 2 closed as ruled no. The working sheets 001 and 003 to 006 moved from `_local/screenshots/` to `_local/trash/_media/022-closing-plan-pictures/`; 002 and 007 stay. Phase log: `docs/operations/09-phase-log/2026-12-05-closing-plan.md`.
