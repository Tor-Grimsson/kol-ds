# Plan — Finish the button page, then bring the code level with it

**Raised:** 2026-12-20, his review of `/demo/button` from Dropdown to LabeledControl, pictures 581 to 600. Points verbatim on each phase.
**Status:** W0 to W6 built on the demo page; W7 folded into one review at the end on his word ("I should just review when the code is ready"); W8: 8.1, 8.2 and 8.5's own rows in the code (Dropdown `text`, `multiple` reads "Grotesk +1", `iconOnly` gone, MultiSelect deprecated into a headed Menu, Combobox renamed `InputSuggest`, Input and Textarea `primary`, SegmentedField `valid` and bridge, `--ui-success` the blue's green); 8.3 and 8.4 in work.
**Shape:** W › phase › list.
**Laws carried:** the demo page changes first and the code only after he has seen it and said yes ("the reason we have the page is to demo so I can see BEFORE CODE CHANGE!"). The fewest variants and examples. The base is solid, the hover is a layer of the foreground. No publish and no Figma in this plan.
**How a phase closes:** on its measurable acceptance line. The browser look happens once per W, the full check once, at the end.

## The finds behind it

| What he saw | Cause |
|---|---|
| Tight menu corners, "when did it change? fxr is not like this" | kol-theme 0.298.0, 2026-12-19, gave a Dropdown's list the corner of its field: 4, with 1 px at the sides. fxr's pictures are the Menu: 12 corners, 8 inside. The demo page made it 8 and 4, which is still not the Menu. |
| The list opens under the bottom of the window, cut off | `Menu.jsx` turns opening upwards off when the list hangs from its trigger: `flip: !fused`. It shrinks the list to the space left. |
| Textarea outline is filled | `.kol-textarea` always draws the field's fill. `outline` only adds the line. |
| Dropdown secondary is lighter than Button secondary | The demo page gave it `--kol-ui-field-strong`, 16%, where Button has 12%. |
| Ghost Dropdown looks disabled | Its word is 64% white and stays so on hover. Button's ghost goes to full white. |
| The valid green | `--ui-success` in the dark theme is `#B8BB26`, a yellow green. |

Uses across all repos, atlas not counted: Dropdown `iconOnly` 0, MultiSelect 0 outside the showcases, Dropdown `multiple` 1 (SettingsPanel), Combobox 1 (the tag field in the media library), Textarea `outline` 0 outside a story.

## The colors, dark

Every grey fill is white laid over the rail's ground, `#282828` (`--kol-surface-secondary`). The canvas is `#212121` (`--kol-surface-primary`).

| Look | Rest | How | Hover | How |
|---|---|---|---|---|
| primary | `#353535` | `#282828` + 6% white | `#414141` | + 6% white |
| secondary | `#424242` | `#282828` + 12% white | `#4D4D4D` | + 6% white |
| inverse | `#FFFFFF` | solid | `#D6D6D6` | + 16% black |
| accent | `#0C8CE9` | solid | `#096AB1` | + 24% black |
| outline | no fill, line `#444444` | | `#2E2E2E` on the canvas | + 6% white |
| ghost | no fill | | `#2E2E2E` on the canvas | + 6% white |
| danger | `#3D2D2C` | solid | `#49302E` | + 6% red |

A hover is never stored as a solid: the table gives what the layer comes out as.

## W0 — The three lists that pick ("we have 3 rouge dropdowns we dont know what to do with")

What the three are, each on its own terms:
- **Dropdown with `multiple`**: one button and one list; several rows can be ticked and the list stays open. The button says how many, "2 picked". Used once, the settings panel.
- **MultiSelect**: one button whose list is laid out in columns, each column a separate setting with one pick in it, as size, weight and style side by side. The button reads every column's pick, "Large, Bold, Italic". Used in no app.
- **Combobox**: a text field with a list under it that filters as you type; you pick one row or keep what you typed. Used once, the tag field in the media library.

### 0.1 — Search how the design systems handle them
- First his link: https://ui.shadcn.com/docs/components/base/dropdown-menu (rows that tick, rows where one is picked, submenus).
- His pictures 601 to 607 from that page, for the proposals: submenus, rows that tick (with icons, a disabled row, a heading), one-of rows with a check (with icons), an avatar that opens a menu, and one menu with groups, headings, icons, shortcuts, submenus and a red row. All are the one Menu with different rows, at 12 corners with lines edge to edge.
- Read how Radix, React Aria, Base UI, MUI, Mantine, Ark UI, Shadcn, Apple's and Google's guidelines and Figma itself handle each of the three: is it a part, a setting, or left to the app; what it is called; what the button shows; keys and screen readers (WAI-ARIA listbox, combobox and menu patterns).
- Also how they show a list long enough to scroll, and many settings in one button.
- Written up in `docs/documentation/06-research/10-picking-lists.md` with the sources and its row in the INDEX, then one proposal for each of the three, said to him plainly. DropdownGroup, his idea, is weighed there.
- Acceptance: the doc names each source with its link; each of the three has one proposal with the systems that do it that way.

### 0.2 — The rulings — decided 2026-12-20 on his word ("work until plan is DONE")
- Dropdown `multiple` stays a setting on Dropdown. Rows tick, the list stays open, the button reads the first pick and a count, "Grotesk +1".
- MultiSelect goes. Several one-pick settings in one button are a Menu with headed groups.
- Combobox stays its own part; every system read keeps it apart from the field. Its list is the Menu's panel.
- No DropdownGroup. Groups are headed rows in one list, from Dropdown's `options` (`{ heading }` rows), as now.

## W1 — Press a part, see what it is

### 1.1 — The rail shows the one part he pressed ("its not super helpful unless you can focus something")
- Pressing any part on the page selects it: a purple frame around it, and only that part in the rail. The press still does its job, so a Dropdown also opens.
- The rail shows fill, line, text and icon color, corner, height, padding and text size, with the variable's name. It is read from the pressed part, so sliders, knobs and swatches work without a list of their own.
- Moving over it, opening it or typing in it adds a row with what changed. The row stays when the pointer goes to the rail.
- Escape, or a press on the empty page, goes back to the sections.
- Acceptance: in 5 parts (Button, Dropdown, Input, ControlSlider, Swatch) the rail's values equal the computed ones, and a Dropdown's hover and open rows are still there with the pointer on the rail.

### 1.2 — The long color lists go ("its not good to overflow")
- The lists added under each part today go out of the rail. The link between the section in view and the rail stays.
- Acceptance: color rows in the rail with nothing selected: 0.

## W2 — Menus

### 2.1 — Every list is the Menu ("all the menus are still wrong, super tight corner radius ??")
- One panel for Menu, Dropdown, Combobox's list and the menus in the pickers: 12 corners, 8 inside, the canvas's ground, 4 corners on a row, the line from edge to edge.
- The picked row is blue when the list opens, as it is now on the page.
- Acceptance: corner, inside space and ground read the same on the Menu, a Dropdown at each size and the picker's format list.

### 2.2 — A list stays in the window ("not viewport awware since it opened below the fold")
- With too little room under it, it opens upwards. It shrinks and scrolls only when neither side has room.
- Acceptance: a Dropdown 60 px from the bottom of the window shows all its rows above it.

## W3 — Dropdown

### 3.1 — The looks
- secondary becomes `#424242`, as Button.
- ghost and text have their word in full white at rest, since it is the picked value. ghost gets the 6% layer on hover; in text the chevron goes from 64% to full.
- Acceptance: secondary's fill equals Button's; no Dropdown's word is under full white.

### 3.2 — `multiple` is shown with the looks ("how can it not be appropriate to include the variant in the section dedicated to explain the component?")
- `multiple` is a row of its own in the set, under `text`, and is listed under variant in the rail, as ToggleGroup already does. It is drawn closed, "Grotesk +1", and with its list open beside it, two rows ticked.
- In the code it stays the setting `multiple`, so it works in every color.
- `scrolls` and `iconOnly` go off the page. The examples are the four sizes.
- Acceptance: seven rows in the set, four examples, `multiple` in the rail's variant line.

### 3.3 — What nobody uses goes
- Dropdown's `iconOnly` goes; an icon that opens a list is a Button with a Menu.
- MultiSelect goes, with its examples in both showcases.
- Acceptance: uses of either in the packages and the apps: 0, each with its row in the retirements.

## W4 — Textarea ("this is not filled and outline")

### 4.1 — It looks like Input
- The first look, `primary` after 4.3, is `--kol-ui-field`, as the primary Button. outline has no fill. Hover is Input's thin line, typing is the blue line with no fill.
- Disabled goes off the page.
- Acceptance: fill and line equal Input's in both looks at rest, hover and typing.

### 4.2 — The examples ("placeholder and rows?? what the fuck?")
- Both go. The four sizes stay, each drawn wider than the one before: 160, 184, 208, 240.
- The size never sets the width in the code; the place it stands in does.
- Acceptance: four examples, four widths.

### 4.3 — `filled` is called `primary` — ruled 2026-12-20: "filled be renamed primary, yes"
- On Input, Textarea and every part that takes their look. `filled` is still taken and warns once, with its row in the retirements.
- Acceptance: uses of `filled` as a look in the packages and this repo's apps: 0; an Input given `filled` draws as `primary`.

## W5 — Combobox stays ("i just dont like that name Combobox?")

### 5.1 — Its list is the Menu's — ruled in 0.2
- The earlier `<Input suggestions>` is dropped: the research found no system that folds it into the field.
- Its list takes the panel from 2.1 and opens upwards as in 2.2. Its doc says what it is in plain words: a field with a list that filters as you type.
- Acceptance: the tag field in the media library picks with the pointer, with the arrow keys, and keeps a new typed tag.

## W6 — SegmentedField

### 6.1 — A real green ("looks like piss puke?")
- `valid` takes `#16A34A` (`--kol-base-default-green-627`), the same step as our blue `#0C8CE9`. It is shown next to the blue and the red on the page.
- Acceptance: the code's characters read at 4.5 to 1 on their own fill; a lighter step of the same hue is used if this one does not.

### 6.2 — The same green everywhere — after 6.1 is seen
- `--ui-success` changes in the dark theme, so badges, progress, live dots and dashboards follow. The light theme's `#79740E` gets its partner of the same hue.
- Acceptance: parts drawing `#B8BB26` as success: 0. The palette's own green stays.

## W7 — He looks at the page

### 7.1 — One look
- W1 to W6 on the demo page, then his review of SwatchStack, LabeledControl, LabeledControlSection, ToolSplit and ToolRail, which he has not commented on.
- Acceptance: his yes. Nothing below starts before it.

## W8 — The code comes level with the page

Each phase moves the drawing into the package, takes the copy off the demo page, and changes the docs, the showcase page and the changelog with it.

### 8.1 — Colors
- The table above goes into `docs/documentation/01-foundations/11-color-lookup.md`, dark and light, read from the running page. 6.2 goes into the theme.
- Acceptance: every value in the table equals the one computed on a real Button.

### 8.2 — Menus, Dropdown, Textarea, Input, SegmentedField
- W2 to W6, with Input's `ghost` look and the blue line while typing in outline. The groups' bridge and `valid` go into SegmentedField.
- Acceptance: no demo overrides left for these parts.

### 8.3 — Sliders, knobs and their groups
- The knob looks, finishes, glow, range, scales and lights, the sliders' marks, ControlGroup's fields, and the value shown while turning. `dial` goes.
- The panel slider's sizes shift by one name, so monitor and mirror need a ticket at the publish.
- Acceptance: the demo page imports every knob and slider from the packages.

### 8.4 — Swatches and pickers
- The corners by size, the 2 px red line, the pickers' spacing, adding points to a Mesh, and Freeform in the picker and on the object. `ControlGradient` becomes `ObjectControlGradient`.
- This closes W6 of `plan-2026-12-20-freeform-gradient.md`.
- Acceptance: `_local/reference/parts` holds no copy of a picker, mesh or freeform file.

### 8.5 — What went gets its papers
- Every name that went has its alias and its row in the retirements, the six swatch classes removed earlier included: `.kol-swatch-grid-cell`, `.kol-swatch-none-marker`, `.kol-swatch-stack--compact`, `.kol-swatch-stack-chip--fill`, `--stroke`, `.kol-swatch-stack-none`.
- Acceptance: `validate-retirements` passes.

### 8.6 — The one check
- One look in dark and light at what changed, then the full `validate` once, on his yes. It closes W15 of `plan-2026-12-19-button-seven-looks.md`.
- Acceptance: it passes.

## PARKED

### P.1 — The publish — PARKED: `plan-2026-12-20-button-publish.md`, until he says so

### P.2 — Figma — PARKED: until he asks

### P.4 — Seen in review, not in this plan — PARKED: each waits for his word
- InputGroup's opacity field that scrubs like Figma's, ButtonExpand in the four search openers, the pickers' new names, tooltips on PickerFill's icon buttons.

### P.3 — Lines and folds drawn on the object — PARKED: the points work there; the line tool is only in the picker
