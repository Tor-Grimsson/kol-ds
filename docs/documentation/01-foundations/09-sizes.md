---
title: Sizes
type: reference
status: canonical
created: 2026-09-03
updated: 2026-12-31
verified: 2026-09-03
description: One height per size, every family
aliases:
  - sizes
  - size-ladder
  - size-lookup
  - control-sizes
covers:
  - the four sizes and their pixel heights
  - the seven numbered heights
  - which families are padding-driven and which are pinned
  - the two glyph ladders and why they do not follow the box
  - what is deliberately exempt
sources:
  - packages/theme/kol-base-tokens.css
  - packages/theme/kol-components-atoms.css
  - packages/theme/kol-components-molecules.css
  - packages/component/src/hooks/glyphLadders.js
tags:
  - domain/tokens
  - domain/components
related:
  - "[[../10-products/02-chassis/04-phone|Chassis on mobile]]"
  - "[[19-styles|The two Styles]]"
  - "[[01-tokens|tokens]]"
  - "[[03-typography|type classes]]"
  - "[[../03-components/05-control-chrome|control chrome law]]"
  - "[[../04-compositions/26-kolbox-system|Kolbox style]]"
---

# Sizes: the lookup

Both Styles side by side, every value computed: [[19-styles|The two Styles]].

> **Values live in [[09-size-lookup|the lookup]]**: the heights, the glyph ladders, generated from the CSS by
> `pnpm lookups`. This page is the reasoning.

**A size is a HEIGHT.** `xs`, `sm`, `md`, `lg` name four pixel heights, and
every control family hits the same number at the same size: that is the whole
point of the scale. A Button, a MenuDropdown and an Input dropped into one row are
one box.

> **The rule, in the user's words (2026-09-03):** *"xs sm md and lg all have
> height in pixels that has to match"*, *"so button and dropdown can align and
> input and whatever else"*.

## The table

**24, 28, 32 and 40 since 2026-12-17** (plan-2026-12-16-small-kol-code 2.59, his question *"what do we use 22 for?"*): `xs` 24, `sm` 28, `md` 32, `lg` 40, shadcn's names. A control with no size is `xs`. Only a hardware panel keeps 22, as its own value (`.kol-hw-panel`). IconFrame keeps its own 22 and 24.

**`sm` is 24 since 2026-12-08** (his ruling: *"I think it makes more sense to unify either 24 or 26, not both"*, then *"lets unify to 24"*). It was 26 on Default while Kolbox's one control height was 24.

**Four real sizes since 2026-12-16** (plan-2026-12-16-small-kol-code 1.3): 22, 24, 32 and 40 in every theme. Apps use `xs` and `sm`; sites, sign-in screens and docs pages use `md` and `lg`. A control with no size is `sm`. From 2026-12-09 until then three names shared 24 and `lg` was 32.

| | **xs** | **sm** | **md** | **lg** |
|---|---|---|---|---|
| **Height**, both Styles (`--kol-size-*`) | **24** | **28** | **32** | **40** |
| Height on Default under a finger | 32 | 32 | 36 | 40 |
| Text (`--kol-ctl-text-*`) | Default 12, Kolbox 11 | 12 | 14 | 16 |
| Inset at the sides (`--kol-ctl-px-*`) | 10 | 12 | 14 | 16 |
| Radius (Kolbox) | 4 | 4 | 8 | 8 |
| Solo glyph (`--kol-glyph-solo-*`) | 16 | 16 | 20 | 24 |
| Adjacent glyph (`--kol-glyph-adj-*`) | 16 | 16 | 16 | 18 |

**`size={28}` is `sm` since 2026-12-17.** Button still reads `28` as `sm` and warns in development; `.kol-btn-28` stays in kol-theme for a part that names the class.

`--kol-ctl-*` is the fixed ladder for what is not a control.

## Showcase measures

**`md` (32) is the base on the showcase** (plan-2026-12-16-small-kol-code 2.31, his ruling: *"showcase is a website so our BASE level is around 32px for buttons"*). Compact (`xs`, `sm`) is its own set, for rails and settings parts.

| Measure | Value |
|---|---|
| Control and field | 32 high, text 14 |
| Compact (rails, settings parts) | 24 high, its own text |
| Label | 14, medium |
| Description and error under a field | 14, quieter |
| Smallest text | 12 |
| Corners | A control's corner is a quarter of its height, to the step of 4 at or under it: 22, 24 and 28 have 4, 32 and 40 have 8. 12 on cards, menus and windows, 16 on a Rail that slides over. Round parts stay round |
| Gaps | 8 inside a part, 16 between parts, 24 between sets of fields, nothing from 1 to 3 |
| Preview height | 288, 384 or 480, set by the example's `height` export and never changed by anything that opens; the part fills to 32 from the edges; a part taller than 480 scrolls in it; under 768 wide it is a least height and a wider part scrolls sideways |

## By number

**Seven heights, each named by its px** (plan-2026-11-18-kolbox-system W1.3: KOL had no step at 24 or 28, where
tool UIs sit). `--kol-ctl-22`, `-24`, `-26`, `-28`, `-32`, `-40` and `-44` in `kol-base-tokens.css`. A number
is the same on every pointer; the size names are what move to the touch step.

| Token | px | Size name |
|---|---|---|
| `--kol-ctl-22` | 22 | (the hardware panel; `xs` until 2026-12-17) |
| `--kol-ctl-24` | 24 | `xs` (`sm` until 2026-12-17) |
| `--kol-ctl-26` | 26 | (`sm` until 2026-12-08) |
| `--kol-ctl-28` | 28 | `sm` |
| `--kol-ctl-32` | 32 | `md` |
| `--kol-ctl-40` | 40 | `lg` |
| `--kol-ctl-44` | 44 | (the touch size) |

`--kol-ctl-xs`, `-sm`, `-md` and `-lg` read the number they equal (`var(--kol-ctl-22)` …), so a size's px is unchanged.

## Kolbox widths

The kolbox variant's own widths (his ruling 2026-11-18, plan-2026-11-18-kolbox-system 31.1b: kolbox's widths are kept and
written as the variant's). `kol-design-tokens.css`, beside float's window width.

| Token | px | What takes it |
|---|---|---|
| `--kol-popover-w` | 240 | `ModalShell variant="kolbox"`, so every kolbox popover (`PopoverPanel variant="kolbox"`): the color, stroke and effect popovers beside the 240 rail |
| `--kol-modal-w` | 480 | `ModalDialog variant="kolbox"`: a confirm, a prompt, the restore prompt |
| `--kol-rail-docked-w` | 240 | `Rail variant="kolbox"` (every kolbox rail: the editor's, Labs', Morph's, Home's and the file rail), and the names column of `TimelineDock variant="kolbox"` |
| `--kol-rail-docked-w-collapsed` | 49 | `Rail variant="kolbox" collapsed`: the left rail's strip of layer glyphs |
| `--kol-rail-row-h` | 28 | `NavRow size="sm"`: a Rail's place row |
| `--kol-window-media-w` | 820 | `MediaPicker`'s window |
| `--kol-window-media-h` | 656 | `MediaPicker`'s window |
| `--kol-popover-w-lg` | 320 | the style editor's popover |
| `--kol-search-popover-w` | 380 | Home's search popover |
| `--kol-command-w` | 576 | `CommandOverlay variant="kolbox"`: the search modal and the shortcuts sheet |
| `--kol-timeline-h` | 200 | `TimelineDock variant="kolbox"`, floated over the canvas's foot |
| `--kol-timeline-h-expanded` | 480 | the same timeline expanded (the real dock's most) |
| `--kol-timeline-h` | 200 | `TimelineDock layers`, every theme (plan-2026-11-29-one-set-fold W4 run 2; the kolbox token's value, which stays for its readers until W6) |
| `--kol-timeline-h-expanded` | 480 | the same timeline expanded |
| `--kol-ctl` | 24 (`var(--kol-ctl-24)`) | the kolbox control height, one place: `Button variant="kolbox"` (every tone, `iconOnly` and its hover frame), `ButtonSplit`, `ButtonGroup layout="joined"`, `Input` sm, `MenuDropdown`, `DropdownStepper`, `TabsRow` sm, `Slider`, `Switch`, `Checkbox`, `ColorInputRow`, `LabeledControl`'s inline row, `TimelineDock`'s time and zoom fields; apps/kolbox's `h-control` and apps/style's `--kolbox-control` read it. Was 28 (his ruling 2026-11-19: "they should all be 24 not 28") |

Kolbox heights that are not the control: menu and tree rows 24 (`xs`), the Home rail's rows 28 (`TreeRow` sm), the
tooltip 28, the top rail's mode track 36 (`TabsRow` md), the tool dock's cells 32, `Input` md 32 and lg 32, the
timeline's track rows 28, `Button` lg 32 (`--kol-btn-h-lg: var(--kol-ctl-32)`, labelled and icon-only, kol-component
0.396.0; his answer "32 becomes a control size").

Float's rails are 264 and 360 by law; these are the kolbox variant's, beside them, not a change to float. What stays an app
size in kolbox: the top rail (56), the tab windows (320), the Layer Effects window (820) and the generator window
(880 by 656, equal to ModalSettings'), each on a part that stays in kolbox.

## One build

**A control has one build since 2026-12-08** (his *"when I say built different thats what i mean, different padding, different icon size"* and *"we want things to match so theme changing isnt a problem"*; plan-2026-12-08-one-build-per-control). Height, padding, gap, glyph box, border width and hit area are the component's, the same on Default and on Kolbox. A skin sets colour, font, radius and its **density**, in one place:

| Token | Default | Kolbox | Read by |
|---|---|---|---|
| `--kol-size-xs`, `-sm`, `-md`, `-lg` | 24, 28, 32, 40 | 24, 28, 32, 40 | every control in the sweep below marked on the ladder |
| `--kol-ctl-text-*` | 12, 12, 14, 16 | 11, 12, 14, 16 | the text of every control on the ladder, Button's and the control shell's (Input, SearchInput, Stepper, Textarea) |
| `--kol-glyph-solo-*` | 16, 16, 16, 20 | 16, 16, 16, 20 | a Button's glyph alone |
| `--kol-glyph-adj-*` | 16 at every step | 16 at every step | a Button's glyph beside a label |
| `--kol-ctl-px-*` | 10, 12, 14, 16 | 10, 12, 14, 16 | a Button's inset at the sides |

**Mobile sizes** (`data-density="phone"`, Unreleased, 2026-12-29, his review P83 and P85, the agreed pictures `_local/screenshots/1101`, `1104`, `1109`, `1110` and `1113`). On any container, beside the root's `comfortable`, it sizes the controls inside and the windows (`[role=dialog]`, `.kol-panel-shell`) opened while one is on the page. The `size` a caller passes makes no difference there.

| Control | Height | Inside | Text | Corner |
|---|---|---|---|---|
| Button, split button, dropdown, date | 32 | 12 at each side (14 at the start of a split), 6 from icon to word, icon 16 | 14 on 20 | full |
| Icon button | 32 by 32 | icon 16 | | full |
| Joined icons (`ButtonGroup variant="icons"`), joined toggles | 32, an icon's cell 36 wide | one fill, a line of 1 between two, the end icons 2 in | 14 on 20 | full at the ends |
| Big button: `PhonePress`, a button in a stacked `ButtonGroup`, `className="w-full"` | 44 | 16 at each side, icon 20; 12 between two in a stack | 16 | full |
| Tabs in a bar (`ToggleGroup`, a tabs track) | 40 | 4 round the picked one, which is 32; what is left over is shared evenly round each word | 14 on 20 | full |
| Field, search, a dropdown under a form's own label (`LabeledControl size="md"`) | 44 | 16 at each side, 12 before an icon of 20, 8 to the word | 16 | full, a textarea 8 |
| Field between two arrows (`Stepper`) | 32 | 12 at each side, a line of 1 at each arrow | 16 on 20 | full at the ends |

Every text field's text is 16 on mobile, on every screen and in every size of field, because iOS zooms the page into a smaller one (Unreleased, 2026-12-31). Its unit keeps 14.

A finger's press is 44 all the same: `::after` reaches past the drawn box, never over a neighbour in a joined row. A menu row is 44 with an icon of 20, a list row 48, a small label 13 on 16, a chevron and a caret 12, a label column 96 and wrapping. The rules are one block in `kol-design-tokens.css`, beside `comfortable`. `pnpm validate:mobile-size` fails an app that sets its own corner or height on one of these. A page with no `data-density` keeps the 44 buttons a touch screen had. PhoneRail sets it on its head, tabs and body; PhonePage, PhoneRailPage, PhoneCatalog, PhoneTopBar and ChessPhoneSet set it on themselves. The shared text classes take the phone scale and its weights (450 and 600) under it; the tokens are on [[../10-products/02-chassis/04-phone|Chassis on mobile]]. `data-density="desk"` on a part inside takes it, and all it holds, out of the phone's sizes; kol-hardware's rack and module frames carry it on their own.

`--kol-ctl-*` stays the fixed ladder for everything else, the same in both skins. The one named exception is Tag: Kolbox's is fxr's control-height chip and Default's a four-size pill, so its box stays the skin's.

One tool holds it: the `skin-geometry` gate in `pnpm validate` fails on a geometry value inside a skin's rule.

## Sweep

Since 2026-12-17 the ladder's `xs` is 24 and `sm` 28 (the table above); the sweep below is the record of 2026-12-13.

Every component with a `size` prop, measured on the showcase with `getComputedStyle` on 2026-12-13 (plan-2026-12-13-one-size-one-height W1): height in px, Default and Kolbox the same unless written.

| Component | xs | sm | md | lg | Mark |
|---|---|---|---|---|---|
| Button, ButtonSplit, CloseButton | 22 | 24 | 32 | 40 | on the ladder |
| MenuDropdown, MultiSelect | 22 | 24 | 32 | 40 | on the ladder |
| Input | 22 | 24 | 32 | 40 | on the ladder (md was 32, its text 8 to 16) |
| SearchInput | | 24 | 32 | | on the ladder |
| Stepper | 22 | 24 | 32 | 40 | on the ladder (md was 32, lg 39) |
| Toggle, ToggleGroup | 22 | 24 | 32 | 40 | on the ladder, with 28 |
| Combobox | 22 | 24 | 32 | 40 | on the ladder (its box was 26, the field's line gap) |
| IconFrame | 22 | 24 | 32 | 40 | on the ladder (was the fixed 22, 24, 32, 40) |
| the playback bar's icon buttons | | 24 | 32 | | on the ladder (was the fixed 32, 40) |
| Textarea | 24 | 24 | 26 | 32 | its own: it grows with its rows, the step is its floor; text on the ladder |
| ActionButton | 28 | 32 | 36 | 40 | its own: its glyph plus padding, floating over media and code, never in a row with a Button |
| Switch | 24 | 24 | 24 | 24 | its own: the size is the indicator's (8, 10, 14), in a 24 row |
| OptionRow | 24 | 24 | 32 | 40 | its own: a list row, rows have their own heights |
| TabsRow | 48 | 48 | 48 | 48 | its own: a bar, `size` is not its height |
| Tag | Default 12, Kolbox 24 | 16, 24 | 22, 24 | 28, 24 | its own: the chip's sizes; Kolbox's one height is the named exception |
| Badge, Kbd | 16, 20 | 20, 16 | 24, 20 | 28, 20 | its own: a count and a key cap, sized to their text |
| Avatar | 20 | 32 | 40 | 56 | its own: a picture |

## Mechanisms

**The field's text box is one line of its type** (2026-12-13, plan-2026-12-13-tracker-to-green): Input and SearchInput set the inner `<input>` to `h-lh`, one line-height, so the step, the touch step and a panel move it with the type. It needs Tailwind 4.1 or later in the app.

Two mechanisms reach the same number. **Neither is free to drift from it.**

| Family | Class | How it gets there |
|---|---|---|
| Input, SearchInput, Stepper, Combobox | `.kol-control-*` | **pinned** at every step since 2026-12-13, no padding above or below at md and lg; a Textarea takes the step as a floor and grows |
| Button, with a label | `.kol-btn-*` | **pinned** height since 2026-12-08, no padding above or below |
| Switch (`primary` / `outline` shells) | `.toggle-switch--*` | **derived**, same padding |
| Button `iconOnly` | `.kol-btn-icon.kol-btn-*` | **pinned** square |
| IconFrame | `.kol-icon-frame-*` | **pinned** square |
| MenuDropdown trigger | `.kol-dd-trigger.kol-btn-*` | **pinned** height |
| SegmentedToggle | `.kol-seg--*` | **pinned** height |

**Derived** means the height falls out of `padding × 2 + the size's mono
line-height + the 1px ring`:

```text
xs   4 + 4 + 12 + 2 = 22
sm   3 + 3 + 16 + 2 = 24
md   6 + 6 + 18 + 2 = 32
lg   8 + 8 + 22 + 2 = 40
```

**Pinned** means a literal in the theme, because the box must not move with its
contents: an icon-only control has no line box to size from, and a strip of
cells must not grow with the tallest cell. A pinned number is only ever a copy
of the derived one. **If you change a padding or a mono line-height, the pinned
numbers move with it or the scale breaks.**

## Touch step

**On a coarse pointer the ladder is 32, 32, 36, 40** (ruling D5, 2026-09-29). Every text field on a
touch device must type at 16px or iOS zooms the page into it, and 16px text in a 26px `sm` box beside
12px buttons was the defect. So on touch **every** control types 16 / 22 and every box grows with it:
the derived math becomes `4 + 4 + 22 + 2 = 32` (xs, sm), `6 + 6 + 22 + 2 = 36` (md), `40` (lg).

The pinned numbers are tokens: `--kol-ctl-xs · -sm · -md · -lg` in `kol-base-tokens.css`, redefined
under `@media (pointer: coarse)`, and every pinned family reads them (icon-only squares, IconFrame,
dropdown triggers, segmented strips, `MenuItem`'s trigger, `SearchInput`'s square). **A new pinned
height is a token read, never a pixel literal.** `pnpm validate:render` measures rows at 390 on a
touch pointer, so a control left off the step fails R1.

## Glyphs

**Glyphs do not follow the box.** The two glyph ladders are their own scale and are read from
`packages/component/src/hooks/glyphLadders.js`, never transcribed at a call
site. The split is whether a label sits beside the glyph, not which component
you are in:

| Ladder | xs, sm, md, lg | For |
|---|---|---|
| `SOLO` | 12, 16, 20, 24 | an icon alone in a pinned square |
| `ADJACENT` | 10, 14, 16, 18 | an icon in a line box beside a label or value |
| `INSET` | 12, 14, 18, 22 | an icon alone in a cell that wants air round it (opt-in) |

`INSET` is about 56% of the pinned square, to the nearest even number, read through `insetGlyph(size)`. It is opt-in and
never a default: an ordinary icon-only button stays on `SOLO`. Two parts read it today: `RailSwitcher` (18 in its 32
tile) and the media explorer's tool groups, in both skins (14 in the 24 cell, 12 in the
sunken group's 20 cell); those are literals in kol-theme, as CSS cannot read the ladder. The explorer's header lock (an `IconFrame`) and its trash and settings buttons (icon `Button`s since 2026-12-08) read it too, 14 through `iconSize`.

**`iconSize` overrides either, and is almost always a mistake.** It pins the
glyph and leaves the box on whatever size the call site asked for, which is how
a 32px square ends up around a 14px `x`: the exact defect found in
`ShellDrawer`'s close on 2026-09-03. Change the size, not the glyph.

## Exemptions

| | Why |
|---|---|
| **Tag** (`ICON_SIZES` 10/12/14) | Chip scale is a smaller family than the control sizes, not a third opinion about them. |
| **ControlSlider** | A bare range row, not a pressable surface: one look, no variants. |
| **`.kol-icon-frame-plate`** | An affordance on a photo needs its own opaque plate; the box still takes a size. |

## Touch floor

**It starts at `sm`.** [[../03-components/05-control-chrome|The control chrome law]] puts a **24×24**
hit floor under every pressable control (WCAG 2.5.8 AA, 2026-08-26). `sm` (26),
`md` and `lg` clear it on their drawn size. **`xs` is 22 and does not**: it was
minted for instrument panels (the `kol-controls` rack, 2026-09-01), a pointer
surface, and the law's "the size scale already clears it" line simply predates
it.

So: `xs` is a fine-pointer size. If it is ever wanted on a touch surface the
remedy is the established one (a `::before` extent that lifts the hit box
without moving the drawn size, as `Switch` and the slider got in theme
0.51.0) but nothing ships that today and no consumer needs it.

## History

- **2026-11-18**: the kolbox variant's popover (240) and window (480) widths written as tokens (W31.2 batch 4).
- **2026-11-18**: the kolbox variant's rail (240, collapsed 49), search (576) and timeline (200, expanded 480) sizes written as tokens (W31.2 batch 5).
- **2026-11-19**: `--kol-ctl`, the kolbox control height, 28 to 24 in one token; every kolbox control reads it.
- **2026-11-29**: `--kol-timeline-h` and `-expanded` (200, 480), the layer timeline's heights for every theme (one-set fold W4 run 2).
- **2026-12-13**: every control on the ladder at every step, its text Button's (the sweep above): Input, SearchInput, Stepper and ViewToggle md 24 (were 32), their lg 32; IconFrame, IconToggle lg and the playback bar read the step; the per-size `kol-mono-*` stamps and Kolbox's 16px large Input went (plan-2026-12-13-one-size-one-height). The tables corrected to the 2026-12-09 ladder.
- **2026-12-12**: Input lg reads the step (`--kol-size-lg`, 32), so a large Input and a large Button are one height; it read the fixed `--kol-ctl-lg`, 40 (SizeNamesAcrossComponents, kol-website; plan-2026-12-12-two-simple-tickets W2).

- **2026-11-18**: the ladder named by number: `--kol-ctl-22` to `-44`, with 24 and 28 added and 44 the touch size
  (plan-2026-11-18-kolbox-system W1.3). xs, sm, md and lg keep their px. The radius row reads the numbered radius
  (`--kol-radius-2`, `-4`), the same 2 and 4.

- **2026-09-03**: the ladder conformed. Only `md` had lined up: icon squares
  and `IconFrame` read 20/28/32/36 and the MenuDropdown trigger 28/32/36, against
  22/24/32/40 for every padding-driven family. An icon button stood 2px *taller*
  than the Input beside it at `sm`, 4px *shorter* at `lg`. The pinned numbers
  were conformed to the derived ones: three families against two, and the
  derived height is the one that follows from the type scale rather than being
  chosen. Glyph ladders untouched. The MenuDropdown trigger also gained the `xs` pin
  it never had; it had been falling through to the button padding, which landed
  on 22 by accident.
- **2026-09-01**: `xs` added across every family (`kol-controls`).
- **2026-08-30**: the MenuDropdown trigger put on the icon squares (28/32/36)
  because it sat 4px short of the `IconFrame` beside it. That fixed one row and
  moved the disagreement to `sm` and `lg` everywhere else: the reason this page
  now states one number per size rather than one number per family.
