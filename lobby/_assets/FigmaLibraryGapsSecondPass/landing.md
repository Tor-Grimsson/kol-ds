# Plan 96 step 3.1b: what landed in the library

Read only, 2026-12-06 04:13. Library `n48kE2bJtrFjl7wxst30xH` (published as `❖ kol-ds-ui--library`), every set below `CURRENT` (published, unchanged since). Sizes are each master's bound variables resolved in `kol-color` mode `kolbox dark` (`2305:0`), checked against the first draw's readback (`readback-editor-frame.json`) where the screen uses the set. Icon names are checked through the code's own alias table, `@kolkrabbi/kol-icons/src/aliases.json`.

**Counts.** 37 gaps: 24 landed, 7 landed differently, 6 not done. With the three catch-up items: 26, 8, 6 of 40.

## 1. The 37 gaps

| # | Gap | Answer | Library against bill |
|---|---|---|---|
| 1 | EditorShell, no live set | landed | `3131:231` (Utilities), 1391 by 900, slots topbar, left, right, toolbar and more, `docked` true/false |
| 2 | LayerRow, no live set | landed differently | `3131:11509`, 224 by 24, `selected` true/false. It nests TreeRow `xs=true, tree=false`, so it has no tree lead (12 chevron, 16 glyph); eye and lock are 20 frames holding a 12 IconLoader, visible at rest, where the code draws IconToggle 2xs (20 by 20) at opacity 0 until hover; `selected=true` keeps TreeRow `active=false`, where the code passes `active` |
| 3 | TreeRow stale map row | landed | `figma/TreeRow.figma.js` points at `2927:14211` (fxr's `map.json` is older and still says `583:20231`) |
| 4 | ToolRailSlot stale map row | landed | `figma/ToolRailSlot.figma.js` points at `2919:8189` |
| 5 | FieldPair stale map row | landed | `figma/FieldPair.figma.js` points at `3060:51320`; min height `input/h-sm` 24 |
| 6 | TreeRow 24 high | landed differently | `xs=true, tree=false` is 224 by 24 (`ctl/24`); `xs=true, tree=true` is 224 by 32 (`ctl/32`). The bill's tree row is 24 |
| 7 | RailHeader sm, 240 by 64 | landed | set `3130:34791`, member `docked=true, sm=true` `3130:34784`: 240 by 64, padding 13, 8, 9, 16, title row 22 |
| 8 | Button `tone="ghost"` | not done | `8:32` has no tone; `variant` is default, nav, tab-filled, tab, field |
| 9 | Button `tone="primary"` (lg narrow Export) | not done | same; the Export button draws the default ground |
| 10 | ButtonSplit `tone="ghost"` | not done | `1632:8621` props size, iconOnly, variant (tool, action), filled, menuOpen, pressed; no tone |
| 11 | ButtonSplit `iconSize=32` | not done | the play glyph draws 22 (readback [1331.5, 13, 22, 22]) against the bill's 32 at [1326.5, 8] |
| 12 | Rail `side` | landed | `54:301` `docked` and `right` toggles; `3130:31984` and `3130:32351` are 240 wide (`rail-w/docked`) with a 1 px `line` |
| 13 | ToolRailSlot `disabled` | landed | `state=disabled` members, e.g. `3130:10152`, 32 by 32, root opacity 0.4 |
| 14 | TreeRow `tree=true` lead | landed differently | lead 36 with a 12 chevron and a 16 glyph exists, but the row is 32 high and padded 8 left: chevron at row x + 8 (code + 6), glyph at row x + 28 (code + 20) |
| 15 | TreeRow `depth=1` | landed differently | no `depth` property; the indent is a paddingLeft override on the instance (8 plus 24 a level), not a property a checker can read |
| 16 | TreeRow `expanded` | landed | `expanded` true/false; chevron-down when true |
| 17 | Icon `font-01` | landed | `font` `2619:1535`; the code aliases `font-01` to `font` |
| 18 | Icon `home-01` | landed | `home` `31:39` (alias) |
| 19 | Icon `nav-settings` | landed | `settings-sliders` `3135:877`, new (alias) |
| 20 | Icon `paint-drop` | landed | `drop` `31:201` (alias) |
| 21 | KolboxShell (PanelShell) | landed | `3131:110`, 880 by 656, header, body and footer slots; PanelShellHeader `3133:178` 42 high, padding 8, 8, 8, 16, close Button sm with `multiply`; footer padding 0, 16, 16, 16 |
| 22 | Icon `x` | landed | `multiply` `29:17` (alias) |
| 23 | ToggleSwitch 36 by 24 | landed | `9:88`: track `switch/w` 28 by `switch/h` 16, knob 12, px 4, hit 24, so 36 by 24 |
| 24 | Breadcrumb stale map row | landed | `figma/Breadcrumb.figma.js` points at `2910:7794` |
| 25 | Breadcrumb lg 22 | landed | `lg=true` `2910:7785`: size 13, line height 22, gap 16 |
| 26 | Button `iconSize=12` | not done | no property; sm iconOnly draws its IconLoader at 16 |
| 27 | ButtonGroup `sunken` | landed | `sunken` true/false; `3130:10164` icons sm 48 by 24 |
| 28 | Icon `rack-h` | landed | `rows` `30:232` (alias) |
| 29 | Icon `grid-2x2` | landed | `grid-two-by-two` `296:3496` (alias) |
| 30 | Icon `settings-01` | landed | `gear` `296:3532` (alias) |
| 31 | PopoverPanel stale map row | landed | `figma/PopoverPanel.figma.js` points at `1218:114` |
| 32 | MenuHead 84 | landed differently | `2910:7745` hugs 76 in the default mode (80 under kolbox, by the ticket's note) against 84. The rest is fxr's own `mb-1` on the Avatar (`src/editor/ui/HomeRail.jsx:141`), an instance margin, not the master |
| 33 | Divider `ink="oq"` | landed | `oq` true/false; `3129:2265` and `3129:2267` |
| 34 | Tag tertiary 24 high | landed differently | tertiary md `9:134` is 65 by 22, padding 4, 16, mono 12. The code's tags in kolbox's OptionRow are 24 high, padding 0, 8, radius 6, field fill, font inherited (`kol-components-molecules.css:3289`); bill widths 47.5, 34.9 and 31 |
| 35 | SectionText 64 head | landed | `pageHeader=true` `3130:12342`: 1200 by 64, padding 32, gap 16, a 40 glyph (`folder-open`) |
| 36 | Button `variant=tab` at xs | landed differently | `3129:2269` exists, 24 high (`button/h-xs`), px 12; but its label text is not bound to `label` and its icons not to `iconLeft` and `iconRight` (the default xs member's are), so a label set on an instance does nothing |
| 37 | TabsRow chip `size="xs"` | not done | `9:123` has only the `sm` boolean; no xs rung. Bill 118 by 32 |

## 2. FigmaAvatarTagButtonCatchUp

| Item | Answer | Library |
|---|---|---|
| Avatar icon in its middle | landed | `20:48` `icon=true` members, e.g. `3123:32764` xs 20 by 20 with a 12 IconLoader whose glyph swaps |
| Tag tertiary 24 high | landed differently | as gap 34: md is 22, padded 16, mono |
| Button lg narrow label bound | landed | `2897:1473` label layer `2897:1475` references `label`; the readback shows "Export" |

## 3. The first draw's misses, by cause

Screen `317:4374` in fxr--kol. "Follows" means the part is the right set and size but sits where a part above it pushed it.

| Miss (`check-editor-frame.json`) | Cause | Kind | Numbers |
|---|---|---|---|
| RailSwitcher not found, with its 5 glyphs (15,15; 15,67; 15,107; 15,147; 15,867) | **Corrected:** the set exists and is published, `RailSwitcher` `3064:14525` (Organisms) with `RailSwitcher/row` `3064:14524`. kol-ds-ui has no `figma/RailSwitcher.figma.js`, so the map had no row and the screen left it out | map | master 49 wide (`rail-w/docked-collapsed`), mark glyph at 15,15, rows on a 40 pitch from 67: matches the bill |
| MenuTrigger as Button (wrongSet); `chevron=true: Figma false`; box 73.3 against 81; its inner Button not found; its chevron colour (code white at 0.8, Figma #f6f6f6) | **Corrected:** the set exists and is published, `MenuTrigger` `2909:7875` (Molecules): sm min 24, pl 12, chevron pr 7, gap 3, a 12 chevron, label fg/80. No `figma/MenuTrigger.figma.js`, so no map row, and the screen drew a Button sm with a 14 iconRight | map, then drawing | Button sm: chevron 14 against 12, 81 wide against 73.3 |
| RailHeader's title cannot hold the file-name ButtonSplit; ButtonSplit [59, 12, 85.7, 24], its two Buttons and chevron not found | confirmed: `title` is a TEXT property inside a `title-row` frame, no slot | library | code title is ButtonSplit ghost 85.7 by 24 at x+10 |
| RailHeader's Minimize button [249, 12] against [257, 13] | the actions slot sits at padding-right 8; the code's button ends 16 from the rail edge | library | x 249 against 257, y 12 against 13 |
| LabeledControlSection heads, every section box and everything placed under them (Pages, Layers, Position, Layout, Auto layout, Appearance, Fill, Stroke, Effects, Export; FieldPair wrongSet twice; most of the 86 not found in the right rail) | confirmed: `1417:14004` has no kolbox-bound sizes; head drawn 24, items gap 12, no body inset, end slot flush right | library | head 24 against the code's 40 (head-only section 41); body inset 0 against 16 (FieldPair x 1200 and 240 wide against 1216 and 216); end buttons at the right edge (x 1416) against 8 in (x 1408); fold chevron at the right and visible against the left at opacity 0 (hover) |
| TreeRow and LayerRow boxes [57, 154, 224, 24] against [49, 164, 224 or 240, 32]; second row not found; tree glyphs at 63,160 and 77,158 not found | TreeRow tree rows are 32 (gap 6), plus the section's missing 8 inset; the screen also set LayerRow's nested TreeRow to `tree=true`, which LayerRow itself does not use | library | 32 against 24; row x 49 against 57; chevron + 8 against + 6, glyph + 28 against + 20 |
| `LayerRow.selected=true`, `TreeRow.icon=frame`, `TreeRow.expanded=true`: Figma false | follows: the rows sit 30 and 10 px off, so the checker paired the code's first row with Figma's second | follows | rows at y 124 and 164 against 154 and 186 |
| `TreeRow.active=true: Figma false` | LayerRow `selected=true` nests TreeRow `active=false`; the code passes `active` | library | |
| IconToggle 2xs eye and lock (4 parts and 4 glyphs) not found | LayerRow draws eye and lock as frames with a bare IconLoader, visible at rest; the code draws IconToggle 2xs at opacity 0 (hover only), allowed by 3.1c | library | 20 by 20 at row x + 182 and + 202 |
| Dock: 7 tool boxes and their glyphs off by 8 to 10 | two causes. The EditorShell toolbar slot sits 12 from the canvas bottom, the code's 20 (library). The code puts a 17 gap (two group breaks, after Text and after Hand) where the screen put 8; the dock row has no set (ToolRail is one of the 46 without one), so its gaps were drawn | library (y), drawing (x) | y 856 against 848; Text to Hand 57 against 66, Hand to Insert image 57 against 66 |
| Present glyph [1326.5, 8, 32, 32] against 22 | ButtonSplit has no 32 icon size (gap 11) | library | 22 against 32 |
| Zoom Dropdown chevron [1416, 54] against [1411.3, 54] | Dropdown sm's caret sits about 9 from the right edge, the code's 4 | library | x 1411.3 against 1416 |
| Colour: Dropdown chevron, code white, Figma #f6f6f6 | fxr's own className (`[&_.kol-dd-caret--kolbox]:text-text`) whitens it; an instance override | drawing | #ffffff against #f6f6f6 |
| Colour: Avatar `user` glyph, code white, Figma #f6f6f6 | Avatar's glyph strokes bind `oq/96` (#f6f6f6); the code's kolbox Avatar draws it white. The glyph is also 14 in the code against 12 | library | #ffffff against #f6f6f6; 14 against 12 |
| Icon `layer-autolayout at 1412,376: Figma plus` and its colour line | follows: the Auto layout section sits at y 289 against 363, so the checker paired its icon with the next section's plus | follows | |
| `AccountMenu.name=Account: Figma Tor` | the screen typed "Tor" into `name` | drawing | |
| Hand opacity: ToolRailSlot 0.4 | not a miss: the `state=disabled` master carries 0.4 on its root, as the code; the checker reads the instance's inherited opacity as hand-set | checker | |
| Constrain, Independent corners, Hide fill, Remove fill buttons 16 by 16 drawn 24 | the code sizes them with `size-4!`; the screen did not resize the instances | drawing | 16 against 24 |
| ToggleCheckbox [1216, 323, 24, 24] not found | the screen stretched it to 240 by 24 at [1200, 265] | drawing | 240 against 24 |
| ColorInputRow [1216, 534, 216, 24], its FieldPair and its eye and minus Buttons not found | confirmed: `3097:11114` has props hex, opacity, showOpacity, joined and no actions slot; fixed 240 | library | code 216 wide with two 16 buttons at x 1384 and 1412 |
| ButtonGroup icons 97 against 88 | follows: its FieldPair slot is 116 wide (no section inset) | follows | |

## 4. Ticket-ready: everything not "landed"

Library `n48kE2bJtrFjl7wxst30xH`, measured under `kolbox dark`.

1. **Button `8:32`: a `tone` (ghost, primary, outline).** Code: ghost draws no fill at rest (File menu [59, 12, 60.7, 24] and [120.7, 12, 24, 24]); primary fills the lg narrow Export [1379.5, 8, 52.5, 32]; outline on All folders. Library: no tone; `variant` default, nav, tab-filled, tab, field.
2. **Button `8:32`: `iconSize=12`.** Code: sm icon-only with a 12 glyph (3 parts on Home). Library: 16, no property.
3. **Button `8:32` `variant=tab, size=xs` (`3129:2269` and its siblings): bind the label and icons.** Code: 50 by 24 and 63 by 24 with labels. Library: 24 high, but the text has no `label` reference and the IconLoaders no `iconLeft` or `iconRight`.
4. **ButtonSplit `1632:8621`: a `tone` (ghost).** Code: both halves ghost, filling on hover or open, [59, 12, 85.7, 24]. Library: no tone.
5. **ButtonSplit `1632:8621`: icon size 32.** Code: Present `play` at 32 [1326.5, 8, 32, 32]. Library: 22.
6. **TabsRow `9:123`: chip at xs.** Code: `variant=chip size=xs`, 118 by 32. Library: only the `sm` boolean.
7. **TreeRow `2927:14211`: a 24 tree row, and the code's lead.** Code: `tree` row 224 by 24, chevron at x + 6, glyph at x + 20, no left padding. Library: `xs=true, tree=true` 224 by 32 (`ctl/32`), padding 8, chevron x + 8, glyph x + 28.
8. **TreeRow `2927:14211`: `depth`.** Code: 24 indent a level. Library: no property; padding override only.
9. **LayerRow `3131:11509`.** Code: TreeRow `tree=true` (chevron and glyph) at 24, `active` when selected, eye and lock as IconToggle 2xs 20 by 20 at opacity 0 until hover. Library: nests TreeRow `tree=false, active=false`; eye and lock are frames with a 12 IconLoader, visible.
10. **LabeledControlSection `1417:14004`: the kolbox section.** Code: head 40 (41 with the rule), body inset 16 (FieldPair 216 wide at x + 16), end slot 8 from the right, fold chevron left of the label at opacity 0 until hover. Library: head 24 on the screen, no body inset, end slot flush right, chevron at the right and visible; no size bound to a variable.
11. **RailHeader `3130:34791` sm: a title slot, and the actions inset.** Code: the title is a ButtonSplit ghost (85.7 by 24 at x + 10); the Minimize button ends 16 from the rail edge (x 249). Library: `title` is TEXT; actions at padding-right 8 (x 257), y 13 against 12.
12. **ColorInputRow `3097:11114`: an `actions` slot.** Code: 216 by 24 with eye and minus Buttons 16 by 16 at x 1384 and 1412. Library: no slot, fixed 240.
13. **EditorShell `3131:231`: the toolbar's place.** Code: the dock's bottom 20 above the canvas bottom (y 848 for a 32 row). Library: 12 (y 856).
14. **Dropdown `9:63` sm: caret inset.** Code: caret 4 from the right edge (x 1416 in a field ending 1432.1). Library: about 9 (x 1411.3).
15. **Avatar `20:48` `icon=true`: glyph ink and size.** Code: `user` at 14, #ffffff. Library: 12, `oq/96` #f6f6f6.
16. **Tag `9:140` tertiary in kolbox.** Code (in OptionRow): 24 high, padding 0, 8, radius 6, field fill, font inherited; 47.5, 34.9 and 31 wide. Library: md 65 by 22, padding 4, 16, mono 12.
17. **`figma/MenuTrigger.figma.js` and `figma/RailSwitcher.figma.js` in kol-ds-ui.** The sets exist (`2909:7875`, `3064:14525`) but no file names them, so no map row reaches them.
18. **MenuHead `2910:7745`** (fxr side, no library change): 80 under kolbox against 84; the 4 is fxr's `mb-1` on the Avatar, set on the instance.

Not library, for fxr's 3.1c: the dock's two 17 group gaps, the 16 by 16 resizes, ToggleCheckbox's 24 width, AccountMenu's name "Account", the Dropdown caret's white override, and the checker's hand-opacity rule (read the master's opacity before calling it hand-set) and its icon names (resolve through `kol-icons/src/aliases.json`).
