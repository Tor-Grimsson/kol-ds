# Plan — Demo page fixes after review 618 to 643

**Raised:** 2026-12-20, his review of `/demo/button`, pictures 618 to 643. Verbatim: "this is so incomplete? why is it so hard to do a fucking component? page for dropdown??", "why are there 2 component groups? is this not the same component?", "this cant be a component I cant even input anything", "are these not the same fucki gthing 4 times?", "start with the size scale. clean up the mess."
**References:** his picture 643 (ten labelled sliders, the model LabeledControlSection); shadcn Dropdown Menu (627 to 635) and Textarea; Figma's comment box (618); shadcn File Tree (619).
**Status:** W0 to W5 built on the demo page 2026-12-20; W6 parked. Open: his review, then the package sync (MenuSelect, LabeledControlSectionLabel, comment box stays demo).
**Shape:** W › phase › list.
**Laws carried:** demo page first, package after his look; one grid per part; no state the part does not have; nothing deleted.
**How a phase closes:** on its measurable acceptance line. One look in dark and light when the plan closes; the full validate at the very end, on his yes.

## W0 — Two page rules, used by every phase below

### 0.1 — Sizes first
- DocFrame gets a `sizes` slot drawn above the grid; today examples only come after it.
- Acceptance: in Menu, MenuSelect and Dropdown the first thing under the header is the xs to lg row.

### 0.2 — A hover cell is the part's real hover
- A still hover cell forces the part's own hover values (`--kol-press-hover-bg`, `-image`, `-fg`, `-border`), as the Button section's `HOVER` does. No hand-made 6% wash.
- Acceptance: each still hover cell's computed background and colour equal those of the same part under a real pointer.

## W1 — InputSuggest

### 1.1 — Type in it, and beside the inputs (636, 637)
- Its cells pass `live`, since `Cell` freezes every cell not named `rest`.
- Its section moves after InputGroup; the nav follows the section order.
- Acceptance: typing in the placeholder cell opens its list; the nav reads Input, InputGroup, InputSuggest.

## W2 — Menu, then MenuSelect

### 2.1 — A Menu section
- The list itself: sizes first, then the still panel of row states (rest, lit, checked, unchecked, mixed, disabled, danger, submenu open), moved here from MenuSelect.
- Acceptance: a Menu section with four sizes and one row-state panel; MenuSelect has none.

### 2.2 — MenuSelect, one grid
- One grid: primary, secondary, outline, ghost, text by rest, hover, open, icon. The second grid and the disabled column go.
- Examples in shadcn's order: Basic (heading, lines, a disabled row), Submenu (two deep), Shortcuts, Icons, Checkboxes, Radio group, Destructive, Avatar, Complex.
- Intro says: a regular button that opens a menu. Dropdown's says: a picker that shows its value, as in an editor panel.
- Acceptance: one dashed grid of five by four; nine examples; the text hover cell has a transparent background.

## W3 — Dropdown

### 3.1 — A whole section (626)
- Sizes first; looks by rest, hover, open, the open cell the trigger's open look held still; lists open on a press.
- Examples: headings and lines, row icons, a disabled row, a long list that scrolls, in a LabeledControl row as an editor panel has it, and `text` inside a sentence.
- Acceptance: three grid columns, six examples, no page errors.

## W4 — Textarea

### 4.1 — No hover, real examples (621, 618)
- The two hover rules added today leave the theme (`kol-components-atoms.css:1263`, `:1264`); the grid is rest and typing.
- Examples: plain, under a label, and a comment box, the field with a row of actions inside its line (Figma's comment, shadcn's "with button"). The comment box is a demo example, not a new part.
- Acceptance: two grid columns; a pointer over a Textarea changes no computed colour; three examples.

## W5 — LabeledControl and LabeledControlSection

### 5.1 — Any control (638)
- LabeledControl's examples hold Input, Dropdown, Stepper, ControlSlider, Toggle, ButtonGroup and Textarea.
- Acceptance: seven different controls.

### 5.2 — One label column, controls to the edge (639 to 641)
- Rows use what LabeledControl already has: `horizontal`, one `labelWidth`, `align="fill"`. The Note's Textarea row too. The demo's fixed widths on the controls go.
- Acceptance: in the open section every label starts at one x, every control ends at one x, and the Note's label is beside its field.

### 5.3 — The heading as a part, and his sliders (643)
- `LabeledControlSectionLabel` is the heading on its own, on the demo first; the section's `label` prop draws it.
- Lead example: "Sliders" over ten rows, each a ControlSlider with its value field, as in 643.
- Acceptance: ten rows whose sliders start at one x and whose fields end at one x, under one heading.

### 5.4 — One look, shown once (642)
- The examples are one section with its props: `end`, `divided`, `collapsible`. The rail look is shown once, in a rail's width. The settings-window look leaves the page; it stays in the package for the settings window.
- Acceptance: every example heading and every row label on the page has one text size each.

## W6 — File tree — PARKED: sidequest, after W1 to W5
- As shadcn's File Tree (619): folders with a chevron and folder icon, files with a file icon, under an Explorer and Outline switch.
- Acceptance, when unparked: a folder that opens and closes, a file row, a selected row.
