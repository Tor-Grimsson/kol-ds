# Plan 96 step 2.2: library gaps, seven screens

Read only, 2026-12-06, second pass. Bill: `bill-editor-frame.json` (195 parts). Library `n48kE2bJtrFjl7wxst30xH`. Not drawn, skipped: Tooltip, InTooltip, Canvas, CanvasFrame, CanvasGuides, CanvasRuler, PanZoomViewport, SelectionOverlay. "(fxr copy)" parts are checked against the KOL set of the same name.

How it was checked:
- `kolbox` is a variable mode, not a property, so `variant=kolbox` is not a gap.
- Sizes under kolbox come from two sources: the library's instances on fxr's built screen `280:1533`, and each library master's bound size variables resolved in the kolbox mode. A size is a gap when it is more than 2 px off the bill.
- A prop with no property is a gap only when it changes the look in the code (`node_modules/@kolkrabbi/kol-component/src/`, kol-fxr `src/`).
- Boxes are x, y, w, h from the bill.

**37 gaps across seven screens: 20 on "Editor, frame selected" (below), 17 more on the other six (from "Editor, Export" on). A gap is listed once, on the first screen where it appears.**

# Editor, frame selected (`bill-editor-frame.json`)

## No live set (2)

- **EditorShell**: there is no map row and no live set. The only one is `_EditorShell kolbox` `2499:24761`, on library _trash and unpublished. Bill box [49, 0, 1391, 900].
- **LayerRow**: the map row `583:20270` is `_LayerRow`, unpublished, and there is no live LayerRow. The nearest live set is LayerStack/row `824:68319` (label, active). The bill has 2 rows, 224 by 24, at [57, 154] and [57, 186].

## Stale map rows: a live set exists under another id (3)

- **TreeRow**: the map row is `583:20231` (`_TreeRow`, unpublished); the live set is `2927:14211`.
- **ToolRailSlot**: the map row is `2323:11603` (`_ToolRailSlot`, unpublished); the live set is `2919:8189`.
- **FieldPair**: the map row is `1256:4770`, which no longer exists; the live set is `3060:51320`.

## Size under kolbox does not match the bill (2)

- **TreeRow** `2927:14211`: its only member is `list=true, size=lg`, fixed at 560 by 40 and bound to no variable. The bill row is 224 by 24 (the code's 24 row).
- **RailHeader** `1486:13691`: the master hugs to 348 by 14 and has no `size`. The bill's `size="sm"` is the document header, 240 by 64: title 22 high, the subtitle under it, padding 13 top, 9 bottom, 16 left and 8 right (RailHeader.jsx).

## Props that change the look and have no property (9)

- **Button** `8:32`, `tone="ghost"`: the ghost ground, with no fill at rest. There are 2 parts: File menu [59, 12, 60.7, 24] and its chevron half [120.7, 12, 24, 24].
- **Button** `8:32`, `tone="primary"`: the primary fill on the lg narrow button [1379.5, 8, 52.5, 32]. The set has no tone axis, so its default ground is drawn.
- **ButtonSplit** `1632:8621`, `tone="ghost"`: both halves are drawn ghost, filling on hover or open, at [59, 12, 85.7, 24].
- **ButtonSplit** `1632:8621`, `iconSize=32`: the Present split [1326.5, 8, 49, 32] draws its `play` glyph at 32 [1326.5, 8, 32, 32]. The default is 22.
- **Rail** `54:301`, `side="left"` and `side="right"`: side decides which inner edge carries the 1 px line (Rail.jsx RailDocked). There are 2 parts: [49, 0, 240, 900] and [1200, 0, 240, 900].
- **ToolRailSlot** `2919:8189`, `disabled=true`: the Crop glyph at 40 % (bill opacity 0.4, icon [925, 853, 22, 22]). The set's states are rest, hover, lit and active only.
- **TreeRow** `2927:14211`, `tree=true`: the code draws a 36 lead, with a 12 chevron at the left and a 16 type glyph at the right, 8 in. This is 2 parts; for example the chevron sits at [63, 160, 12, 12] and the glyph at [77, 158, 16, 16].
- **TreeRow** `2927:14211`, `depth=1`: a 24 indent per level (Rectangle at [57, 186, 224, 24]).
- **TreeRow** `2927:14211`, `expanded=true`: the chevron turned down, `chevron-down` 12 at [63, 160].

## Icons missing from Iconset `29:2` (4)

- `font-01`: ButtonSplit Text tool [748, 848, 49, 32], glyph [753, 853, 22, 22].
- `home-01`: rail switcher glyph [15, 107, 18, 18].
- `nav-settings`: rail switcher glyph [15, 867, 18, 18].
- `paint-drop`: Blend button [1408, 413, 24, 24], glyph [1412, 417, 16, 16]. The plan 78 playbook says paint-drop is the alias of `drop` (31:201), but no icon of that name is on the page.

## Not a gap, and why

- `variant=kolbox` (Button, Input, ButtonSplit, ButtonGroup, TabsRow, LabeledControlSection, Rail, RailHeader, RailSwitcher, FieldPair, ToggleCheckbox, ColorInputRow, Dropdown): kolbox is the variable mode the screens are set in.
- Button `pressed=false`: the rest look, which is the set's `state=rest`.
- Button `iconSize=16`: equals kolbox's `--kol-btn-icon` 16, the default.
- Button 16 by 16 (`size-4!`, 4 parts): a className size, which an instance resize sets.
- Input `hug=true`: the field sizes to its value, which is sizing in Figma.
- Input `iconLeft`: Input has the `leading` slot and `showLeading`.
- ColorInputRow `hidden=false` and `lit=false`: the default look.
- Dropdown `tone="grey"`: the unbordered field, which is the set's `outline=false`.
- RailSwitcher `markOpen=false`: the rest tile, the default look.
- TabsRow `size="md"`: the 32 track, which is the set's `sm=false`. The screen's TabsRow track is 136 by 32 against the bill's 134.3 by 32.
- ToolRailSlot `active=false`: the rest state.
- TreeRow `depth=0` and `dimmed=false`: no indent and full ink, the default look.

## Kolbox sizes that match the bill (within 2 px)

- Library instances on `280:1533` that match:
  - ButtonSplit md tool and action: 49 by 32.
  - Button lg narrow: 53 by 32 against 52.5.
  - Button sm iconOnly: 28.5 by 24 against 29.
  - AccountMenu: 47 by 24.
  - Avatar xs: 24 by 24.
  - TabsRow track: 136 by 32.
  - FieldPair: 215 by 24.
  - Input sm: 87.5 by 24.
  - ButtonGroup joined icons: 87.5 by 24.
  - ToggleCheckbox: 24 by 24.
- Masters resolved in kolbox:
  - Button sm iconOnly: 24 by 24 (`button/icon-sm`).
  - MenuTrigger sm: 24 high (`button/h-sm`).
  - IconToggle 2xs: 20 by 20.
  - ToolRailSlot: 32 by 32.
  - RailSwitcher: 49 wide.
- Not settled read only: the screen draws these from fxr copies or retired sets, and their masters hug with no bound size.
  - LabeledControlSection: 320 fixed, hugging 84; bill 240 by 41 to 121.
  - Rail: 380 by 640 fixed; bill 240 by 900, which an instance resize sets.
  - ButtonSplit sm tool: hugs 97 by 26 in the default mode; bill 85.7 by 24.
  - Dropdown sm: hugs 26 in the default mode; plan 95 bound it to 24 under kolbox.

# Editor, Export (`bill-editor-export.json`, 217 parts): 3 new

- **KolboxShell** (PanelShell in the code; `KolboxShell` is its deprecated alias): there is no live set. The bill draws an 880 by 656 panel with:
  - a header: py 8, pl 16, pr 8, the title, and a close Button sm ghost with `x`;
  - a scrolling body;
  - a footer: px 16, pb 16, right-aligned.
  The nearest live set is ModalShell `1332:11693` (header, body and footer slots, variant lift, bordered or settings, 640 wide), which is not this look.
- **Icon `x`**: there is no icon of that name on Iconset `29:2`. It is the shell's close button.
- **ToggleSwitch** `9:88`: the bill's kolbox switch is 36 by 24 (Frame fill). The set's members hug to 18 by 12 (sm) and 22 by 14 (md), with no size bound to a variable.
- Not gaps:
  - Dialog (ModalDialog) draws nothing of its own: it is PopoverLayer plus the shell.
  - PopoverLayer with `placement="center"` and `blocking=false` is a positioning layer with no dim, so it draws nothing.
  - LabeledControl `horizontal` and `labelWidth=160` are properties.
  - TabsRow kolbox (24 high) is `sm=true`.
  - Button `tone="primary"` is already listed under the editor.
  - Button `disabled=false` is the default look.

# Home (`bill-home.json`, 153 parts): 7 new

- **Breadcrumb**: the map row `569:19867` is `_Breadcrumb`, unpublished. The live set is `2910:7794` (size sm or lg).
- **Breadcrumb** `2910:7794`, size lg: it hugs to 18 high, bound to no size variable. The bill is 496 by 22.
- **Button** `8:32`, `iconSize=12` (3 parts, sm icon-only): the code draws a 12 glyph; kolbox's `--kol-btn-icon` is 16.
- **ButtonGroup** `21:174`, `tone="sunken"`: the selected cell sits on the sunken surface in fg-96, with no outer stroke (ButtonGroup.jsx). The set has no tone. Bill box 48 by 24.
- **Icon `rack-h`**: no icon of that name.
- **Icon `grid-2x2`**: no icon of that name (the set has `grid-two-by-two`).
- **Icon `settings-01`**: no icon of that name (the set has `gear`).
- Not gaps:
  - Menu `minWidth=224` and `offset` are layout.
  - MenuTrigger lg, `open`, `chevron` and `leading` are properties (32 under kolbox).
  - Button `radius="full"` is `round=true`, which exists at lg.
  - Button `pressed` and `disabled` are `state`.
  - Avatar `24`, `xs` and `ring` are properties.
  - AccountMenu `showName` is a property.
  - IconFrame `3xs` and `color` are properties; its glyph is a nested swap.
  - IconToggle xs is 22 by 22. Its `iconOn` is not drawn while `pressed=false`.
  - Dropdown `xs` is a property.
  - Input `preset="rail"` (8 at the sides) is what kolbox already binds (Input md `paddingLeft` 8).
  - Table `sort` draws the sorted column's arrow glyph, which is content.
  - Table is checked against `23:60`, the part's row of its three map rows.

# Home, main menu (`bill-home-menu.json`, 178 parts): 3 new

- **PopoverPanel**: the map row `1218:116` no longer exists. The live set is `1218:114`.
- **MenuHead** `2910:7745`: it hugs to 76 high (pad 8, gap 8). The bill head is 208 by 84.
- **Divider** `20:10`, `ink="oq"` (the code's MenuDivider): the rule is oq-08, while Divider's default ink is fg. The set has no ink property.
- Not gaps:
  - MenuDropdownItem is MenuRow (an alias); MenuRow `273:323` is live and 24 under kolbox. `iconLeft` and `kbd` are its `icon` and `kbd` booleans, and `lead=false` is the default.
  - MenuDivider draws only the Divider.
  - MenuList has no props.
  - Avatar md is 40.
  - Button `pressed=true` is `state=pressed`.

# Home, Search (`bill-home-search.json`, 177 parts): 1 new

- **Tag** `9:140`, tertiary: it hugs to 16 high (sm). The bill tags are 24 high (48, 35 and 31 wide).
- Not gaps:
  - PopoverLayer with `placement="over"` draws nothing.
  - OptionRow `1760:8765` at lg is 40 under kolbox (48 with a description). `hint`, `description` and `leading` are properties, and `as` is behaviour.
  - Tag `hash=false` is the label's text.
  - Input `autoFocus` is behaviour.

# All folders (`bill-all-folders.json`, 78 parts): 1 new

- **SectionText** `197:1153`: the code's kolbox head is 64 high, inset 32, with a 40 folder glyph before the headline. The set has no glyph, and its app variant hugs to 122. Bill box 1200 by 64.
- Not counted again: Button `tone="outline"` is one more value of the missing Button tone, already listed under the editor.

# Trash (`bill-trash.json`, 54 parts): 2 new

- **Button** `8:32`, `variant=tab` at `size=xs` (2 parts, 50 by 24 and 63 by 24): the tab members exist only at sm (70 by 26).
- **TabsRow** `9:123`, `variant=chip` with `size="xs"`: the set has only the `sm` boolean, so there is no xs chip rung. Bill box 118 by 32.
- Not gaps: Button `role="tab"` is behaviour. Breadcrumb lg is already listed under Home.
