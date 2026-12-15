# Plan — One size name, one height and text, on every control

**Raised:** 2026-12-13, him, on kol-website's ticket SizeNamesAcrossComponents (`lobby/inbox/`). Points verbatim:
- P1: "that size, where does it come from? its different then see all" (the ticket, 2026-12-11)
- P2: "does that align with our plan? the theme migration?"
- P3: "can it be expaned easily to grab more outliers? ... buttons and dropdowns are controls and there are more control components"
- P4: "can yuo make a plan that conforms with our plan? our migration ?"
**Status:** CLOSED 2026-12-13. Built and published (kol-theme 0.277.0, kol-component 0.437.0). The estate step is done: kol-fxr's KolRelease0437Breaking names its changes, and kol-website's tickets closed with the version.
**Shape:** W › phase › list.
**Laws carried:** the migration's rules and test (`docs/documentation/00-overview/06-one-system.md`): one build, a Style is values only, height from the size ladder, text from a token a Style can set. His size rule (2026-09-03, `docs/documentation/01-foundations/09-sizes.md`): "xs sm md and lg all have height in pixels that has to match", "so button and dropdown can align and input and whatever else". Smallest change; another repo changes only by ticket; a catalog doc moves with its file; gates and publish only on his word.
**How a phase closes:** measurable acceptance line first, gates green on his word, then Playwright against his own words.

## What was read (2026-12-13)

- The ladder is `--kol-size-xs/sm/md/lg`: 24, 24, 24, 32 in both Styles (`packages/theme/kol-base-tokens.css` 276, 312). The text step is `--kol-ctl-text-*`, one size at every step (Default the ramp's l6, Kolbox the UI text).
- On the ladder already: Button, the icon button, the Dropdown trigger, the segmented strip, IconToggle, Input xs, sm and lg, the control shell (Textarea and the rest) at all four.
- Off it, reading the older fixed ladder (22, 24, 32, 40): Input `md` (32), IconFrame at all four, the playback bar's two icon buttons.
- On their own numbers: ToggleSwitch (8, 10, 14), Kbd, the tabs track. Not ruled whether these are sized controls or parts with their own scale.
- Input's text is its own: the component stamps `kol-mono-8/12/14/16` by size, and Kolbox sets 16px on `lg` (`kol-components-atoms.css` 2262). Button reads `--kol-ctl-text-*`.
- 42 components take a `size` prop; the reading above is from the CSS, not yet measured on screen.
- `09-sizes.md`'s token table still shows a Default ladder of 22, 24, 32, 40; the code is 24, 24, 24, 32.
- kol-fxr: 5 Inputs are medium (2 `size="md"`, 3 with no size and no `variant="kolbox"`) and would go from 32 to 24. The kolbox reference lists 32 as fxr's search field.

## W1 — The sweep (P3)

### 1.1 — Measure every sized control — ✅ 2026-12-13: 23 components measured both Styles, the table in `09-sizes.md` § Sweep; Textarea, ActionButton, ToggleSwitch, OptionRow, TabsRow, ValueField, the chips and Avatar marked their own with the reason
- Each of the 42 components with a `size` prop, at each size it takes, in both Styles: height and text size, read with `getComputedStyle` on the showcase.
- Each row gets one of three marks: on the ladder, off it, or not a ladder control (a part with its own scale, named with the reason).
- Acceptance: the table exists in `09-sizes.md` with a row per component and size, and every "off" row is named in W2 or W3.

## W2 — Input (P1, P2)

### 2.1 — Medium reads the step — ✅ Input and Button 24, 24, 24, 32 in both Styles
- Input `md` reads `--kol-size-md`, as its other three sizes do.
- Acceptance: Input and Button at xs, sm, md and lg compute one height each, in both Styles.

### 2.2 — Its text reads the control's step — ✅ Input and Button 12px on Default, 11px on Kolbox, at every size. The cause was shared: the control shell's md and lg grew from padding and stamped type, so the fix is in the shell and covers SearchInput, Stepper, ViewToggle and Textarea's text too. The stamps were dropped, not retired, they were one constant per file (before-copies in the session scratch)
- Input's value text reads `--kol-ctl-text-*` as Button does; the component's own `kol-mono-*` by size and Kolbox's 16px on `lg` go to `_local/retired/`.
- Acceptance: Input and Button at each size compute one font size and line height, in both Styles; the face still follows the Style.

## W3 — The other outliers (P3)

### 3.1 — The ones read today — ✅ IconFrame 24, 24, 24, 32; the playback bar's buttons the step
- IconFrame and the playback bar's icon buttons read the ladder.
- Acceptance: IconFrame and Button compute one height at each size in both Styles; the playback bar's buttons compute the step's height.

### 3.2 — What the sweep adds — ✅ SearchInput, Stepper, ViewToggle, IconToggle lg, Combobox's box; remeasured, no off row. ToggleSwitch, Kbd and the tabs track each named their reason, none put to him
- Every row W1 marks "off" moves to the ladder, same change.
- ToggleSwitch, Kbd and the tabs track are put to him only if the sweep cannot name why they have their own scale.
- Acceptance: the W1 table, measured again, has no "off" row.

## W4 — The books (ticket ask 2)

### 4.1 — What each step measures, and which a site uses — ✅ `09-sizes.md` tables corrected to the code, the site line, the sweep; the size lookup regenerated (its generator taught the new shell rule) and now reads all families agree
- `09-sizes.md`: the token table corrected to the code, each step's height and text in each Style, and the line that a site uses `lg` (32) where it wants the larger control.
- The size lookup regenerated; 06-one-system's State row for this moves to built.
- Acceptance: the page states the four heights per Style and the site step; no number in it disagrees with a computed one.

## W5 — Close — ✅ done 2026-12-13

### 5.1 — The estate
- A ticket to kol-fxr naming its 5 medium Inputs: 24 on the next kol-theme, `size="lg"` where it wants 32.
- A note on the ticket to kol-website: the footer row lines up, the Cart takes `size="lg"`.
- Acceptance: both are filed with the files named and the published version cited.

## Left out, on purpose

- The ladder itself. It stays 24, 24, 24 and 32 in both Styles (his "default can follow workbox", 2026-12-09); three names share a height and a site has two, 24 and 32. A further step is added when a site brings a real case for one, not here.
- Button's default size. It stays `md`; a site asks for `lg`.
- A second text size for large controls. One text step at every size is the ladder as it stands.
