# Plan — Shadows and effects follow the Style and the mode, and the theme's leftovers

**Raised:** 2026-12-13, his questions: *"what about elevation and shadows, do they conform to the themes? what effects are there on the themse?"*, then *"sounds like you need to organise this to a /p plan"*.
**Status:** BUILT 2026-12-13, all seven W done, `pnpm validate` 50 gates clean; kol-theme 0.282.0, kol-component 0.444.0, kol-shell 0.164.1, kol-dashboards 0.23.2, kol-hardware 0.13.3. Open: his look at `/foundations/effects` (old beside new, `_local/trash/_media/screenshots/001-before-888/137-effects-before.png` and `138-effects-after.png`); the before column and `effects-before.json` leave when he says the new values stand.
**Shape:** W › phase › list.
**Laws carried:** the docs define (`docs/documentation/01-foundations/01-tokens.md`, `02-color.md`), so a token that changes is documented in the same change. A token that leaves gets its row in `docs/operations/01-release/04-retirements.md` and its alias window. No comments in code (`docs/operations/11-development-rules/01-no-comments.md`). Publish at the end of each W.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then Playwright pictures of a menu, a tooltip, a modal, a float window and a glass part in Default and Kolbox, light and dark, before and after.

## Where it stands (read 2026-12-13, kol-theme 0.281.0)

- **Elevation** is the surface roles (`--kol-surface-primary`, `-secondary`, `-tertiary`), and the Styles set them. The three `.elevation-*` classes only repeat those roles and nothing uses them; they leave with plan-2026-12-13-status-colours-one-set 5.3.
- **Part shadows that conform to the Style:** `--kol-tooltip-shadow`, `--kol-modal-shadow` and `--kol-menu-shadow` have a Default value on `:root` and a Kolbox value (`kol-components-molecules.css` 202, 213, 243, 254, 1982). None changes between light and dark.
- **The general scale does not:** `--kol-shadow-sm`, `-md`, `-lg`, `-xl` and `-inner` (`kol-design-tokens.css` 75 to 79) change by mode only, and in dark they turn into white glows (`rgba(255, 255, 255, …)`, 171 to 175 and the mirror at 210 to 214). Almost nothing reads them: `-lg` in 5 files, the others in 1 each.
- **`--kol-shadow-float`** (windows, and the menu's fallback) and `--kol-shadow-rail-up` are one value in every Style and mode.
- **Shadows typed in the parts:** `shadow-lg` 10 times, `shadow-2xl` once, one typed `shadow-[0_10px_15px_rgba(0,0,0,0.1)]`, 26 inline `boxShadow` in JSX, and 4 typed `box-shadow` values in the theme CSS. No Style or mode reaches them.
- **Not shadows:** 29 of the theme's 38 `box-shadow` rules draw a line or a ring from a role (`--kol-ui-line-strong` 8, `--kol-ui-line` 3, the swatch and focus rings). They already follow the Style.
- **Glass:** fill, blur, rim and shadow in a dark set and a light set (`--kol-glass-dark-*`, `--kol-glass-light-*`, `kol-design-tokens.css` 82 to 93). The set is picked by a class on the part (`.kol-float-glass-dark`, `.kol-float-glass-light`), never by the page's mode or Style.
- **Blur and filter:** `backdrop-blur-xl` typed twice and `drop-shadow` once in JSX; 7 `filter` or `backdrop-filter` rules in the theme CSS.

## W0 — The unused 179 out (from status-colours-one-set 5.3)

### 0.1 — Retired, and the scan kept as a gate
- The 179 the scan and the read agree nothing uses (120 classes, 59 properties; `_local/retired/413-notes-and-plan-drafts/240-theme-scan/sorted.md`, his *"ok"*) move out of `packages/theme` to `_local/retired/`, with a row in `04-retirements.md`. The `.elevation-*` classes are among them.
- The retirements gate's class baseline is rewritten in the same change (`validate-retirements.mjs --write-classes`).
- `scripts/scan-theme-unused.mjs` becomes `validate:theme-unused`; the aliases in their window, the ladder steps and utility state forms, and the documented type roles (`.kol-md-*`, `.kol-reader-*`) are named kept sets.
- Not checked: repos that exist only on the iMac.
- **Acceptance:** the scan lists 0 outside the kept sets; `pnpm validate` green; Chrome pictures of the showcase home, a component page and Folio in Default and Kolbox are unchanged before and after; kol-theme published.

## W1 — One shadow set, named by job

### 1.1 — The set and its values — built as proposed, ruled on the page
- Proposed: shadows are named for what casts them, as the three that already conform are: `--kol-shadow-float` (a window, a popover), `--kol-menu-shadow`, `--kol-modal-shadow`, `--kol-tooltip-shadow`, `--kol-shadow-rail-up`. The size scale (`sm` to `xl`, `inner`) leaves.
- Proposed: a shadow is black in both modes, stronger in dark; no white glow. Each of the five has a Default and a Kolbox value, in light and in dark.
- He rules the names, whether the size scale goes, and the dark values from the effects page (4.2), old beside new. The old scale stays as aliases, so a no costs one edit.
- **Acceptance:** every row of the set is on the page, old beside new, in the four pairs.

### 1.2 — Set by Style and mode
- The five are set on `:root`, the dark selectors and Kolbox's blocks, with the system-follow mirrors (`validate:mirrors` holds them).
- The size scale's five tokens become aliases onto the set for their window, with rows in `04-retirements.md`.
- **Acceptance:** Chrome reads each of the five in Default light, Default dark, Kolbox light and Kolbox dark, and each matches 1.1's ruled value; no shadow token computes to a white colour.

## W2 — No shadow typed in a part

### 2.1 — The 42 typed shadows read the set
- Each `shadow-lg`, `shadow-2xl`, typed `shadow-[…]`, inline `boxShadow` and typed CSS `box-shadow` is opened and sorted: a real shadow reads one of the five; a line or a ring reads its role; a value computed at runtime (a drag, a pointer position) stays and is listed.
- **Acceptance:** `rg` finds no `shadow-(sm|md|lg|xl|2xl)`, no typed colour inside a `shadow-[…]` and no literal colour in a `boxShadow` in `packages/*/src`; the runtime ones are named in this plan.

### 2.2 — The gate
- `validate:shadows` fails on a typed shadow in `packages/*/src` or a `box-shadow` in the theme that reads neither the set nor a role.
- **Acceptance:** the gate is clean and a planted `shadow-lg` fails it.

## W3 — Glass and blur

### 3.1 — What picks the glass — built as proposed, ruled on the page
- Today a part picks dark or light glass by class. A part over media needs dark glass whatever the page's mode, so a part's own choice is sometimes right.
- Proposed: glass follows the page's mode by default (`--kol-glass-*` set per mode), and a part over media sets its own mode the way a caption does (`.dark` on the part, `10-opacity.md`). Kolbox gets no glass of its own unless he rules one.
- **Acceptance:** the effects page shows glass in the four pairs, and a part over a picture in dark glass on a light page.

### 3.2 — Built as ruled
- The glass tokens are set by mode, the two glass classes become one, and the two typed `backdrop-blur-xl` read `--kol-glass-blur`.
- **Acceptance:** Chrome reads `--kol-glass-fill`, `-blur`, `-rim` and `-shadow` in the four pairs as ruled; `rg` finds no `backdrop-blur-` class in `packages/*/src`.

## W4 — The effects page (built first, before W1 changes a value)

His words: *"its impossible for me to visuualise any of this. showcase for effects would be the move?"*

### 4.1 — `/foundations/effects`, drawn from computed values
- A showcase page beside Color and Styles (`showcase/src/App.jsx` route, `nav/shell-nav.js` row): every shadow and the glass drawn live on a real part (a window, a menu, a modal, a tooltip, the rail, a glass chip over a picture), four across: Default light, Default dark, Kolbox light, Kolbox dark. Each tile shows the token's name and its computed value.
- A second section, Typed in parts, lists the shadows that bypass the tokens with the part that draws each, so W2's work is visible and shrinks to nothing as it lands.
- The values come from `scripts/extract-styles.mjs`, which reads the shadow and glass tokens in Chrome; `docs/documentation/01-foundations/20-effects.md` is written from the same data.
- **Acceptance:** the page shows a tile for every shadow and glass token in all four pairs with a value in each; `pnpm validate:styles` clean; a picture of the page as it stands today is in `_local/screenshots/` before W1 starts.

### 4.2 — Before and after on the page
- While W1 and W3 land, each tile draws the old value beside the new one, so he compares on the page instead of from hex values. The old column leaves when he says the new one stands.
- **Acceptance:** every changed token shows two tiles, old and new, in each of the four pairs; a picture of the page after W1 and W3 is in `_local/screenshots/`.

## W5 — The comments rule reaches the rest (from status-colours-one-set W6)

### 5.1 — `showcase/` and `apps/`
- `validate:comments` covers `packages/` and `scripts/` only. The same count, strip and proof (every changed file parses to the same code) run over `showcase/src` and `apps/*/src`, and the gate reads them too.
- **Acceptance:** `pnpm count:comments` reports 0 outside the allowed kinds in `showcase/` and `apps/`, counted before and after; `pnpm validate` green.

## As built (2026-12-13)

- W0: 173 left, not 179: eight of the 179 were aliases in their window on the ledger, now kept by the scan. Three more went in a second wave (read only by removed rules). 16 showcase pictures before and after are identical but for one anti-aliased pixel (`_local/trash/_media/241-w0-before-after/`). In `_local/retired/211-theme-unused/`.
- W1: Default light float, menu, modal and rail-up are softer (0.16 and 0.12 black), dark as before; Default tooltip stays none. Kolbox keeps its own menu, modal and tooltip, whose inset white rim is a highlight, not a glow; no outer shadow is white.
- W2: 16 typed shadows read the set; five are allowed, each with its reason in `scripts/validate-shadows.mjs`.
- W3: `surface="glass-light"` is page glass, `"glass-dark"` media glass; the old two classes are `/* alias */`. PlaybackBar's blur reads `--kol-glass-dark-blur-m` (16, was Tailwind's 24).
- W5: 2,722 comments out of `showcase/src` and `apps/*/src`, 690 files changed, every one parsing to the same code. Two junk fixture files in `apps/folio/src/fixture/data/documents/new/` do not parse and are skipped.
- `scripts/generate-lookups.mjs` was already broken (reads brand ramps from the old file); the lookup rows were edited by hand.
