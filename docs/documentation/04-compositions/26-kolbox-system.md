---
title: Kolbox style
type: reference
status: active
created: 2026-11-18
updated: 2026-12-27
description: The Kolbox Style, its look part by part
aliases:
  - kolbox
  - kolbox look
  - kolbox system
  - groovebox
sources:
  - packages/theme/kol-design-tokens.css
  - packages/theme/kol-type-ui-classes.css
  - packages/theme/kol-components-atoms.css
  - packages/theme/kol-components-molecules.css
  - packages/theme/kol-components-organisms.css
  - packages/theme/kol-components-shell.css
  - apps/kolbox/src
  - .kol/llm-context/plan-2026-11-18-kolbox-system.md
tags:
  - domain/compositions
  - domain/editor
related:
  - "[[../01-foundations/01-tokens|Tokens]]"
  - "[[../03-components/families/02-editor|Editor family]]"
  - "[[../01-foundations/09-sizes|sizes]]"
  - "[[../01-foundations/03-typography|typography]]"
  - "[[11-shell-system|shell system]]"
  - "[[29-chassis|Chassis]]"
  - "[[../10-products/02-chassis/INDEX|Chassis product]]"
  - "[[../10-products/02-chassis/01-overview|Chassis overview]]"
---

# Kolbox style

Kolbox is a Style: it changes values (colours, type, widths, radii) and never the layout. The frame fxr, Folio and chess stand in is the [[29-chassis|Chassis]]; start there to build a screen.

Its colours can be taken without its type, and its type without its colours:

The three attributes, their values and the hooks that set them are on [[29-chassis|Chassis]], Three switches.

Kolbox's type on Classic's colours is `data-theme-variant="kolbox" data-theme-colors="classic"`.

The parts, pictured in both Styles: [[../03-components/families/02-editor|Editor family]].

| Look | Word | Theme | Widths | Type | App |
|---|---|---|---|---|---|
| kolbox | `variant="kolbox"` | `data-theme-variant="kolbox"`; colours alone, `data-theme-colors="kolbox"` | [[../01-foundations/09-sizes\|sizes § Kolbox widths]] | `kol-kolbox-*` roles, [[../01-foundations/03-typography\|typography § Kolbox roles]] | `pnpm editor` with Settings › Style Kolbox |

**Kolbox** is KOL's third look, after the default and float (out since 2026-11-27): the editor, Labs and Morph chrome in the
groovebox style (Figma `SgfHBi22F7tYO7GHIorUbv`; his editor design is node 149:26890). Docked rails 240 wide on a
warm ground, 24 controls (`--kol-ctl`, one token), Inter 12 labels, a solid accent for the armed tool and the lit menu row, and one floating
surface for everything that floats (`.kol-overlay-surface`, the dock's shadow). It moved from `apps/kolbox/src/ui` into
the packages in five batches (plan-2026-11-18-kolbox-system W31.2, 2026-11-18); the map of all 97 parts the sizing
read is `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/068-kolbox/kolbox-migration/batch-5.md`.

**The word.** `variant="kolbox"` on the component whose twin it is, never a second component. A theme sets colors and
the two families; the look carries what a theme cannot (heights, widths, structure). A part with no look of its own
takes no variant (Avatar, ButtonGroup's layouts, OriginPicker, useMediaQuery). Each part joins the package its KOL twin
already lives in: kol-component for most, kol-shell for the dock, the transport, the phone nav, the file browser frame
and the document title.

**Its sub-looks are KOL's words.** kolbox's own `variant` values moved to the props KOL already has: heights to
`size`, a button's role to `tone`, lit to `pressed`, a readout to `readout`, a section's title and actions to
`label` and `end`, selected to `active`. The tables head each batch file in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/068-kolbox/kolbox-migration-retired/`.

## Parts

The parts, by family.

| Family | Parts (kolbox's name → KOL's) | Where | Batch |
|---|---|---|---|
| Type | kolbox's eleven steps → `kol-ui-title` … `kol-ui-meta` | kol-theme | 0 |
| Controls | Toggle → `Switch`, Checkbox → `Checkbox`, Button and IconButton → `Button` (`iconOnly`), SplitButton → `ButtonSplit` and `ToolSplit`, IconGroup → `ButtonGroup variant="icons"`, Kbd and Keys → `Kbd`, `KbdKeys`, Link → `Link` (new), XYPad → `XYPad`, OriginPicker → `OriginPicker` (no variant) | kol-component | 1 to 3 |
| Fields | Input → `Input`, Textarea → `Textarea`, Slider → `ControlSlider`, LabeledControl → `LabeledControl`, PropertyRow → `FieldPair`, Tabs → `TabsRow`, AlignmentRow → `AlignmentGrid`, GroupLabel → `DividerLabel` (new) | kol-component | 2, 3 |
| Floating | Menu → `Menu` (+ `MenuScroll`, new), MenuDropdown → `MenuDropdown`, DropdownStepper (new), Tooltip → `Tooltip`, Popover → `PopoverPanel` (its shell `ModalShell`, its layer `PopoverLayer`), Modal → `ModalDialog`, the confirm and the prompt → `ModalProvider`, Toast (new), AccountChip → `AccountMenu` | kol-component | 4 |
| Color | ColorField → `SBSquare`, HueSlider → `HueStrip`, OpacitySlider → `AlphaStrip`, ColorWheel → `WheelTriangle`, SwatchGrid (new), SwatchStack → `SwatchStack`, FillRow → `ColorInputRow`, PopoverColor → `PickerFill` | kol-component | 2, 4, 5 |
| Rails | Rail → `Rail`, RailHeader → `RailHeader` (`size` md, sm), RailSection → `LabeledControlSection`, ListRow → `TreeRow` (`size` xs, sm, md, lg) | kol-component | 5 |
| Editor chrome | Shell → `ChassisEditor`, ToolDock → `ToolRail` (its cell `ToolSplit`), ToolbarTransport → `Transport`, MotionTimeline → `TimelineDock`, RailPhone → `PhoneNav`, the top rail's document title → `RailHeader`, ModalSearch → `CommandOverlay`, BindDot → `ParamBindDot` | kol-component, kol-shell | 5 |
| Home | Browser → `CatalogFrame`, BrowserTitleRow → `SectionText`, FileGrid → `CatalogGrid`, FileCard → `ContentCard`, FileList with its head and rows → `Table` | kol-component, kol-shell | 5 |

What is kolbox's own, in the editor engine since C3 (plan-2026-11-19-kolbox-whats-left, 2026-11-19): kol-fxr's
`src/editor/` (in `packages/design-editor/src/editor/kolbox/` here until 2026-11-29, when the editor left KOL). `ui/`: the rails' contents (`LeftRail`, `RightRail`), the menus
that hold one app's rows (`MenuMain`, `MenuFile`, `MenuEffects`, `MenuVector`, `MenuBoolean`, `MenuBlendMode`,
`MenuZoom`), the engine's popovers (`PopoverEffect`, `PopoverEffects`, `Stroke`), the glyph glue (`Icon`, `Tag`)
and the confirm bridge (`ask.js`); beside it `search/`, `app/` (Settings, the narrow gate, the providers, the phone's
bottom bar `PhoneNav`, the shell's states `chrome.js`, the rails' drag `RailResize.jsx`), `files/`, `editor/` (the inspector, layers, windows, export, the generator, Tune), `labs/`,
`morph/`, `randomiser/`, `pages/` (Editor, Labs, Morph, Randomiser), the screens' host `KolboxView.jsx` and the sheet
`kolbox.css`. kol-fxr mounts them.
Home and Library are host pages, not the engine's: their one copy is in kol-fxr's `src/editor/`
(`pages/Home.jsx`, `pages/Library.jsx`, `home/`, `library/`, `ui/HomeRail.jsx`), gathered in `src/kolbox-pages.js`
and handed to the editor as its `pages` prop. Each is built from the package parts above.

## Rules carried

- **Rails dock.** A kolbox `Rail` is a frame at the edge: the panel fill, its edge line drawn over its own edge, 240
  (49 collapsed). No role, scrim or resize: those are the default look's.
- **One floating surface.** Every part that floats (menu, popover, window, toast, tooltip, the dock, the search modal)
  takes `.kol-overlay-surface`; where it draws a line, the line is the quiet strong line (`--kol-kolbox-line-strong`).
- **One control height, 24** (`--kol-ctl`, [[../01-foundations/09-sizes|sizes § Kolbox widths]]; 28 until 2026-11-19, his ruling "they should all be 24 not 28"). Every control reads it: buttons of every tone and the icon button, the top rail's mode tabs (in a 32 track), the split button, the joined group and its cells, inputs, dropdowns, the tab track, sliders and their value fields, toggles, checkboxes, the color row, the labelled row. Not controls, and kept: menu and tree rows (24), the Home rail's rows and the tooltip (28), the dock's cells (36, for 20 glyphs).
- **The rail's one grid** (plan-2026-11-19-kolbox-whats-left R3.1, his "right rail is misaligned"). Every row of a
  rail section sits on one set of tracks, set once by `LabeledControlSection variant="kolbox"` inside a `Rail` as
  `--kol-field-pair-cols` and read by `FieldPair variant="kolbox"` (and `ColorInputRow variant="kolbox"` with
  `actions`, which lays out through it):

  | Track | Width (240 rail, 16 in) | x from the rail's left | Holds |
  |---|---|---|---|
  | field 1 | 76 | 16 to 92 | `first`; a `LabeledControl` label (76) |
  | gap | 8 | | |
  | field 2 | 76 | 100 to 176 | `second`; `span` puts `first` over both (a fill, an effect row, a font) |
  | gap | 8 | | |
  | icon A | 16 | 184 to 200, centre 192 | the second-last trailing icon |
  | gap | 8 | | |
  | icon B | 16 | 208 to 224, centre 216 | the last trailing icon |

  `trailing` fills the icon columns from the right, so a lone icon is on B and a pair on A and B; the section head's
  actions, right-aligned 8 apart, land on the same two. A field ends on 92 or 176 whatever icons follow it; a
  `LabeledControl` row's control runs from 100 to the outer edge, 224, and a full-width button to 224. The tracks are
  his design's Stroke row (149:26890: 76, 8, 76, then icons at 168 and 192 in the 208 body), taken for every row; its
  Position (100 and 100) and Layout (88 and 88) widths went, and Appearance's 28 band under its row. Outside a rail
  `FieldPair` keeps two equal columns and the trailing's own width; `columns="own"` gives one row in a rail the same (2026-12-31).
- **The icon button lights a 24 frame** (the control height) on a 16 or 24 layout box; chevrons are 12 everywhere.
- **The dock's glyphs are 20, in the full ink** (R3.4, his "bigger icons"), in the 32 tiles (W16.3, 2026-11-20): the
  armed tool a rounded accent tile on its own, its chevron a separate 16 by 32 button 1 beside it, plain at rest and on
  the field fill when hovered or open, 8 to the next tool, the dock 48 high. The right rail's top is two rows as the reference's
  (W16.6): the account at the left, Preview and Export (the kit's primary, 32 high in Share's place) at the right; under
  them the zoom at the right (the editor only), plain text and chevron, the field fill on hover. No tabs.
- **Tones are contrasts, drawn with the fg wash** (W16.4 and W16.7, measured 2026-11-20). Fills, hovers and
  lines are fg stops over the ground; the oq ladder is ink only. Against the rail ground:

  | Token | Holds | Dark | Light |
  |---|---|---|---|
  | `--kol-ui-field` | field, hover, selected row, the chevron open, zoom hover | `fg-06`, 1.20 (Figma 1.19) | `fg-08`, 1.14 |
  | `--kol-ui-line` | the rails' edge, section rules, the switcher's divider | `fg-12`, 1.47 (Figma 1.43) | `fg-08`, 1.14 |
  | `--kol-ui-field-strong` | current tab, toggle track, secondary hover, slider track | `fg-24`, 2.17 | `fg-16`, 1.32 |
  | `--kol-kolbox-line-strong` | control outlines, menu and dock rules, the floating surface's line | `fg-24`, 2.17 | `fg-16`, 1.32 |

  The lit tile is the accent at 16 (1.44, Figma 1.43); the canvas grey is its own surface, `--kol-ui-canvas`
  (#393939, light #eeebe2). The editor's `field` and `border` roles read the field and the strong line. The shell is
  square at every junction (W16.2).
- **Effects are rows.** Morph, a text layer's weight axis morph, is added from Effects and listed there with its eye,
  minus and card (R4.2), a `morph` row in `layer.content` whose eye is the body's `axisOn`; its settings stay the text
  layer's axis fields. A file from before it (axisOn on, no row) shows the row and writes it on its first eye.
- **The armed tool is solid accent** on the accent's ink; a lit toggle is the accent tint; a lit menu row is solid
  accent.
- **A rail section with no rows is its head alone**: padding 16 all round a 16 head, 48 high (the title sits on a 16
  line, not the scale's 17, so every section's height is even). Closed is not empty: its title and the head's action
  glyphs keep the full ink, as every section head's do (R3.2, his "I thought text were white"). Its rule and the rail's edge line are
  `--kol-ui-line`.
- **Pages opens closed.** With the one page a file starts with, the left rail's Pages section is its title and a plus, 48 high; the plus adds a page, and from then on the list and the search are there.
- **A chevron is a 12 box holding a 6 x 3 glyph at 1.25px.** The set's chevron spans 18 of its 24 grid, so it is drawn
  at 8 inside the 12 box (`.kol-chevron`). MenuDropdown's caret and ButtonSplit's ⌄ draw it on the 1px non-scaling line
  of every other kolbox glyph (KolboxCaretOnePxLine, 2026-11-28).
- **The rail's document header** (`RailHeader variant="kolbox" size="sm"`) is 56 high: 8 above and below, 16 left, 12
  right, an 18 title row, 8, then a quiet 11 / 14 line (`subtitle`). Its title is `ButtonSplit variant="kolbox"
  tone="ghost"`: no fill at rest, both halves on the field while hovered or open, the hovered half a step lighter.
- **Text weight follows the mode.** Dark's UI text is white, so rows and controls draw at 300 and titles at 400
  (`--kol-ui-list-row-weight`, `--kol-ui-label-weight`, `--kol-ui-title-weight`, set in kolbox's dark block);
  light keeps 400 and 500. The document title stays 500 in both.
- **Two accents** (KolboxAccentBlueAndSecondary, 2026-11-28): the primary is the repo's blue (`#3b82f6` dark, `#1d4ed8`
  light, white ink), so a match to the reference blue needs no translating; the old yellow (dark) and rust (light) are the
  secondary, drawn by any base part given `accent="secondary"` ([[../01-foundations/02-color|color § The second accent]]).
- **Light is near neutral.** In light the top rail's mode track
  takes the ink at 2% over `--kol-surface-tertiary` and its current tab the ground (`--kol-ui-track`,
  `--kol-ui-track-active`). In dark the current tab is `--kol-ui-field` and the track has no value of its own.
  The dashboards card (`--kol-ui-card`) is the ink over the same surface, 2% in light and 4% in dark.
- **The color row** (`ColorInputRow variant="kolbox"`): a 14 swatch at radius 2, 6 in from the field's edge; no accent
  line on the field while typing or picking; `hidden` (the paint's eye is off) dims the opacity value.
- **On the canvas** (the engine, so every app that mounts it): a frame's name is plain words, in the accent while the
  frame is selected, never a pill; a frame with no fill draws no edge line; a new frame's fill is `#ffffff`; the rulers
  and guides follow pan and zoom. Kolbox's own ruler look: no ticks, each number centred on its position, the text ink
  at 32 percent, weight 300, 2 percent tracking.
- **Seams still open**: `ColorInputRow`'s `picker` (a molecule cannot import the color popover organism), and kolbox's data shapes
  kept under the look (Menu's `groups`, the timeline's tracks in seconds). The batch file lists each. Kolbox's glyph names went 2026-11-19 (C9.2): its data carries the set's names and the kolbox parts take no `iconComponent`.

## The layout

Where each region goes and how it behaves is not the style: it is the [[29-chassis|Chassis]], for an app in any Style.
