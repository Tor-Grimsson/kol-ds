# Plan — The tracker to green

**Raised:** 2026-12-13, after the system tracker went live; he took the suggestion: *"sure I guess"*.
**Status:** DONE — 2026-12-13. 639 of 639 on, 0 failing, 0 unknown. W3 published (kol-component 0.442.0, kol-shell 0.163.0).
**Shape:** W › phase › list.
**Laws carried:** progress is read from `docs/documentation/00-overview/08-system-tracker.md` and nowhere else; each phase names its tracker numbers before and after. A fix keeps the look in both Styles unless he rules otherwise (pictures before and after). Editing a file with a catalog doc updates the doc. Publish at the end of each W.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green (the tracker gate included), then Playwright pictures of the touched parts in Default and Kolbox, before and after.

## Where it stands (2026-12-13, after the face check was corrected)

529 of 640 on, 78 failing, 33 unknown, and per the review those numbers are still partly the check's faults. The suggestion before this plan, a sweep of 45 parts typing the mono face, was wrong: the check failed a part's own font variable with the mono as Default's fallback even where Kolbox sets that variable, which is the system's own pattern. Corrected in `extract-system.mjs`; 5 parts really fail face.

Of the 78 failing, 40 fail only because they still accept `variant="kolbox"` as an alias. The other 38 fail a law in their own code.

## The review (2026-12-13, read against the flagged lines)

1. **The check is still wrong in four places, so the counts below it were not facts.** The draft took the tracker's lists as the work. Reading every flagged line shows otherwise; W0 is new and comes first, and every count in W1 is restated after it.
2. **Colour: 6 of the 11 are not typed colours.** ContentText, ScreenLanding, CloseButton and AppCarousel mix role tokens (`color-mix(in srgb, var(--kol-surface-…) …)`), which reads the roles. ColorPickerPopover's `#000000` is a value it edits, not paint. SelectionOverlay's is commented as ruled. Real: OverlayShapeHandles `#fff`, StudioDetail and TiltBento black scrims, PresentFrame `#000`, ChessBoard `text-[#166534]`.
3. **The line numbers can point into comments.** The check tests comment-stripped code but reports the first match in the raw file (Input.jsx:250, SearchInput.jsx:224 and ContentText.jsx:93 are comment lines). A tracker that names the wrong line is not usable for W1.
4. **Most of the 33 unknowns are the check's blind spots, not open questions.** A class built from the size (`kol-icon-frame-${size}`) is not in `styling.json`'s class list, so IconFrame, IconToggle and Tag, ladder parts themselves, read as unknown. A `size` that is a pixel number (Knob, LED, ChessPiece, DonutChart, the loaders) is not the size ladder at all and is n/a. The draft's W2 did this last; it belongs in W0.
5. **Failures are per file, fixes are per cause.** One constant in MenuItem.jsx fails four components; one line in RightRail.jsx fails five. W1 lists causes, and the acceptance counts components.
6. **The text law stands.** `validate:control-type` passing does not contradict it: that gate reads callers passing a type class, the law (06-one-system § Test) names a `kol-mono-*` stamped by size as the fail.
7. **"At least 567" was a guess.** Dropped; W0 ends with the real number and W1's acceptance is stated against it.

## W0 — The check corrected first

### 0.1 — Four faults in `extract-system.mjs`
- A `color-mix` whose colours are all `var(--kol-*)`, `transparent` or `currentColor` reads the roles: pass. A colour held as data (a default value in a picker, a prop default) is not paint: only `className` and `style` paint is tested.
- The reported line is the match in the code that was tested: comments are blanked to spaces, not removed, so line numbers hold.
- Classes built from the size (`kol-x-${size}`) are resolved against the theme's rules for every step before the height and text laws are read.
- `size` that defaults to a number, or is typed as px, makes the sized laws n/a.
- A ruled exception is a named list in the script with the ruling beside it (SelectionOverlay's chip, AsciiCursor's face), never a silent pass.
- **Acceptance:** every remaining fail, opened at its reported line, shows the thing the law forbids (all of them read, not sampled); IconFrame, IconToggle and Tag are on; no unknown is a pixel-sized part; the new totals are written into this plan and the history row.

- BUILT 2026-12-13 (W0): the check now blanks comments in place (lines hold), passes a `color-mix` of roles only, resolves `kol-x-${size}` classes, counts only a component's own rules (every kol-* class in the selector its own; code, kbd, samp and pre inside are mono by job), reads `09-sizes.md` § Sweep's "its own" rulings, ignores a typed ternary as paint, and tests the ladder only on a control on its steps (a pixel scale, a named size, a part with nothing to press, or one sizing an own-scale part is n/a, each said on its row). ScreenLanding's `black` in a mix was a real typed colour, not a role mix as the review said. Every remaining fail was opened at its line: all 48 are a `THEME_WORDS` list or a `variant === 'kolbox'` read.

## W1 — The real failures, by cause (counts restated after W0)

### 1.1 — Colour typed in place (5 expected)
- OverlayShapeHandles (`#fff` handle fill), StudioDetail and TiltBento (black scrims, the scrim token), PresentFrame (`#000` stage), ChessBoard (`text-[#166534]`): each becomes the role or token it stands for.
- **Acceptance:** the colour law fails for 0 components; the pictures match in both Styles, or the change is shown and said.

### 1.2 — Theme-era classes (2 causes, 7 components)
- `kol-kolbox-surface` on one line of `packages/shell/src/RightRail.jsx` (five components share the file) and `kol-card-kicker` in ExhibitLinkCard (ContentText's hit is a comment; W0 clears it or shows the real line). Each takes what replaced it.
- **Acceptance:** the classes law fails for 0.

### 1.3 — The mono face no Style sets (5)
- Kbd (`--kol-kbd-font`, the one variable Kolbox does not set), SectionSplit, ModalColorModes, CurveEditor, MenuItem; and the face half of the rail parts in 1.2. Each reads a type role or a variable Kolbox sets.
- **Acceptance:** the face law fails for 0; under Kolbox their text computes the sans.

### 1.4 — Text size stamped by size (7 causes, 10 components)
- The size maps in ButtonGroup, Dropdown, MenuItem.jsx (one constant, four components), MultiSelect, ToggleSwitch, Avatar and OptionRow name a `kol-mono-*` or `kol-helper-*` class; each reads `--kol-ctl-text-*` for its step, as Button does.
- **Acceptance:** the text law fails for 0; each part's text size per step is unchanged in Default (measured before and after).

### 1.5 — Fixed corner, height or padding (9)
- OriginPicker, RailHeader, SearchInput, TreeRow, FileTable, Input, OptionRow, PresentFrame, TabsRow type a px value; each reads the variable for it, with today's value as the fallback.
- **Acceptance:** the geometry law fails for 0; computed sizes unchanged in both Styles.

- BUILT 2026-12-13 (1.1 to 1.5): colour 5 components on tokens (StudioDetail had two more scrims; ChessBoard's coordinates take the board theme, its green-white light-square label `#166534` → `#0a682a`); classes 7 off by 3 lines; face 5 (Kolbox sets `--kol-kbd-font`; section split and CurveEditor read `--kol-type-text-font`; MenuItem cleared with Kbd); text 10 (Dropdown, MultiSelect, ButtonGroup, MenuItem read `kol-control-*`; ToggleSwitch, Avatar, OptionRow, TabsRow are 09-sizes' own scale); geometry 9 (Input and SearchInput `h-lh`, the rest spacing steps; OptionRow and TabsRow own scale). Pictures before and after in both Styles: `_local/trash/_media/237-tracker-to-green/`, the visible changes in `_local/trash/_media/screenshots/001-before-888/135-tracker-to-green-before-after.png` (Kolbox's face on the curve field, keys and split caption; the chess labels; the menu trigger's face; the bare search field 2px shorter, its line box now its line).

### 1.6 — Publish
- The packages touched, with changelogs; the tracker's history row names this plan.
- **Acceptance:** published; every component W0 left failing for a law other than variant is on.

- BUILT 2026-12-13 (1.6): kol-theme 0.279.0, kol-component 0.441.0, kol-shell 0.162.0, kol-chess 0.14.0, kol-workshop 0.57.0; the history row names this plan.

## W2 — What W0 could not decide

### 2.1 — The leftover unknowns ruled
- Whatever is still unknown after W0 is a sized part with no ladder in it. Each is read: it joins the ladder (a fix, W1's way) or is ruled not a control and listed as an exception with the reason.
- **Acceptance:** unknown is 0.

- BUILT 2026-12-13 (2.1): unknown 0. ButtonGrip's least height moved to `--kol-size-*`. Ruled not ladder controls, in the script's `RULED_SIZE` and on their rows: CodeBlock (a code block, its size is padding and type), Breadcrumb (a line of links), ParamBindDot (an indicator dot), OriginPicker (a grid of cells).

## W3 — The alias dropped — ✅ built and published 2026-12-13 (kol-fxr plan 99)
- When kol-fxr closes NoVariantKolbox, `variant="kolbox"` leaves every component (BREAKING), the 40 variant-only failures go on, and the ledger row closes.
- **Acceptance:** the variant law fails for 0; the tracker reads its total minus W1's and W2's leftovers.
- PUBLISHED 2026-12-13: tracker 639 on, 0 failing, 0 unknown; all 46 gates green after the props gate caught four dead `variant` props (AccountMenu, ParamBindDot, RailHeader, DocumentCapsule), dropped. kol-component 0.442.0, kol-shell 0.163.0.
