# Plan — Menu parts, the atoms, and Figma

**Raised:** 2026-12-20 and 21, his reviews of `/demo/*` and of Figma's variables (pictures 677 to 690).
**Status:** 2026-12-21: closed. W1 to W4 done (4.2 waits: the unused parts, his word; old names BezierPathEditor, ColorPicker, ControlGradient are kept). W5 to W7 moved to plan-2026-12-21-showcase-figma.md.
**Shape:** W › phase › list.
**Laws carried:** nothing deleted in code; no disabled state on the demo pages or in Figma; state names from the code; the kol-figma LAW; Figma built by the kol-figma-agent in the library (n48kE2bJtrFjl7wxst30xH), never published (his click).
**The Figma rule, every part:** built on its tier's worked page, never on his showcase pages; one set, its grid only, no examples, no disabled; two values are a true/false; nested parts are real instances; colours only from W1's kept set.
**How a phase closes:** on its acceptance line. One look when the plan closes; the full validate at the very end, on his yes.

## Built
- Code: menu rows light on hover in any MenuList; `ground` on MenuPanel, Menu, MenuDropdown, InputSuggest; Dropdown is MenuDropdown (old name warns once).
- Demo: three pages; no disabled; eight more atoms; `_ButtonBase`, `_MenuRow`, `_MenuList`.
- Figma, Atoms-worked (3705:40235): the twelve atoms. Molecules-worked (3815:14144): 24 sets, menu parts, IconLoader, MenuSelect included. Organisms-worked (3819:20): PickerColor, LabeledControlSection, PickerFill, ObjectControlGradient. Iconset: five new icons. Node ids in the playbook, 2026-12-21 01:14 to 03:32.
- Figma colours: version "before colour cut 2026-12-21" saved; 29 removed.

## W1 — Finish Figma's colours

His words: "I just need th primary on primary the fg -scales oq scales etc etc ... I dont need any niceh shit". About 110 colours are still there: `_local/retired/412-figma-work/320-figma-parts/unmatched-colours.md`.

### 1.1 — The kept set, widened — ruled 2026-12-21
- His pick, all four: the whole oq scale (01 to 96), ui-field and field-strong, the focus ring, the two accent tints. Everything else of the ~110 is cut.
### 1.2 — The rest leaves
- Each remaining colour's layers rebound to the kept colour they show, then it is removed; one with no match is listed, not guessed. Size collections stay.
- Acceptance: 0 colour variables outside the kept set; 0 layers bound to a removed one; masters look the same before and after, dark and light.
### 1.3 — The stand-ins get their real colour
- ui/field-deep, the error and success tints, ObjectControlGradient's #D6D6D6 grey and the others the batches stood in for (playbook 02:01, 02:38, 03:32) bind to what 1.1 keeps.
- Figma's ui/field is white at 6% where the code is opaque #353535: set to the code's.
- Acceptance: no stand-in left in those lists.

## W2 — Match the code where Figma departed
### 2.1 — PickerColor and PickerFill sizes
- PickerColor's dropdown trigger 58 (is 76); PickerFill's stop rows 240 (are 208), gradient edge row 216, the old SliderStops master swapped for the current one.
- Acceptance: each measures the code's width ±1.
### 2.2 — The doc frames
- The audit's spacer frames on SegmentedField, the unstyled text (a text style for 12 on 18), the section strokes.
- Acceptance: 0 spacer-frame errors; text-unstyled warnings 0 on the worked pages.

### 2.3 — His rulings, written down (2026-12-21)
- The kolbox menu hover stays the accent, as the code: added to law 16 as a kolbox exception beside DeckSlideRow and OptionRow.
- PickerColor's colour strips keep clip off: their handle draws past the edge, as the code.
- `_ButtonBase`, Button and Toggle are his; they follow the code and are not touched ("stop fucking with my _ButtonBase ... followe code").
- Acceptance: law 16 carries the exception; the audit's row-selected-filled and clip-off-sheet hits on these are named as ruled.

### 2.4 — The audit learns the worked pages (ruled 2026-12-21)
- `audit.js` and `nesting-check.js`: a `_` set is a building block, not retired; Atoms-worked, Molecules-worked and Organisms-worked count as master pages.
- Acceptance: 0 instance-retired-master and 0 master-off-master-page on the three worked pages.

## W3 — MenuSelect into the code package

Ruled 2026-12-21. Today it lives only in the demo (`_local/reference/parts/button-group.jsx`) and in Figma (Molecules-worked); MenuDropdown's own warning already sends people to it.

### 3.1 — The part
- `packages/component/src/molecules/MenuSelect.jsx`, exported beside Menu and MenuDropdown, moved as the demo has it (props, JSDoc); the demo imports it from the package.
- Acceptance: `import { MenuSelect }` works; the demo's MenuSelect section draws the same, with no copy left in the demo file.
### 3.2 — Its docs
- A changelog line, its catalog entry in `families/01-core.md`, a showcase page `/components/menu-select` with the demo's examples.
- Acceptance: the showcase page loads with no error.

## W4 — Clean house before building more (code)

His words (2026-12-21): "I know the ds has 650 ish components, but we are almost fully on kolbox now, I wonder whats outdated and deprecated? coulf we clean house?" Today: 632 component files in 16 packages; 57 of them branch on the style; classic is used by apps tools, layouts and folio here, and by kol-website.

### 4.1 — The list
- Every exported part: who reads it (this repo's apps and the other KOL repos), whether it is an old name or deprecated, and whether its classic look differs from kolbox in structure or only in colour and type.
- Written to `_local/tmp/324-clean-house/parts.md`, one line a part.
- Acceptance: every export listed with its reader count and one of: kept, old name, unread, classic-structural.
### 4.2 — What goes — TALK
- He picks from the list; what goes moves to `_local/retired/` with its showcase page and Figma master, readers moved first.
- Acceptance: on his list; validate-retirements passes.
### 4.3 — Classic — TALK
- Kolbox is already the default; classic is opt-in. Proposed: keep classic where it is only colour and type (cheap, it is tokens), and drop the classic-only structure on the parts 4.1 marks, after the four users (tools, layouts, folio, kol-website) are moved to kolbox.
- Acceptance: on his ruling.

### 4.4 — Blocks: the two sidebars only (ruled 2026-12-21)
His words: "in Blocks the 2 sidebars are valid none other"; pictures 691 to 693.
- Login is a modal: it moves to ModalShell's page as an example (`examples/modal-shell/login.jsx`), with no desktop, tablet and phone switch.
- Settings window ("ugly in both desktop and mobile, doesnt use space well") and Media grid ("sounds like old and outdated"; Media keeps its own page) leave Blocks to `_local/retired/`.
- Acceptance: Blocks lists Sidebar to icons and Sidebar with sections only; `/components/modal-shell` shows Login with no breakpoint switch; the three old block addresses are gone from the nav.

## W5, W6, W7 — moved
To `plan-2026-12-21-showcase-figma.md` (his word, 2026-12-21).

## PARKED
- Code Connect for every kept set: any time; weighed against what is most needed when a W closes.
- Publishing the code and the library: his click. At publish, the packages that read MenuDropdown need their kol-component range raised.
