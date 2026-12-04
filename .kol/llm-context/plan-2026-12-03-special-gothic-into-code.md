# Plan — Special Gothic into code

**Raised:** 2026-12-03. The kol-branding session's handover (relayed, not his own words): "copy Special Gothic into kol-ds-ui ... Put it in kol-ds-ui `public/fonts/special-gothic/`, then bring the Special Gothic text styles from Figma into code." His own word here: `/p`. Points: P1 the font file into this repo. P2 the Special Gothic text styles from Figma into code. P3, his own words: "we are gonna test special gothic as a Right Grotesk replacement, so make that an objective in the /p".
**Objective:** Special Gothic can be tested as the replacement for Right Grotesk across the system, switched on and off in one place, with nothing shipped changing until he rules.
**Status:** BUILT 2026-12-03. kol-theme 0.249.0 and kol-styleguide 0.29.0 published. The switch is off by default; the replacement itself waits for his ruling.
**Shape:** W › phase › list.
**Laws carried:** Figma is a view of code, and here design leads (the styles exist in Figma first, code copies them exactly, no choosing); a style is one ramp step + one weight + one font, never a size of its own (`docs/documentation/01-foundations/15-type-ramp.md`); packages ship raw source and the consumer serves the font files; ONE `public/`; every file in `public/` is loaded by code (`pnpm validate:public`); Tailwind first; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## Where it stands (read 2026-12-03)

- Figma library, node `2261:37816` "sans": the `sans` font set's text styles in Special Gothic over the 48-step ramp (D1 to D6, H1 to H6, T, U, L).
- Code: `packages/theme/kol-typography.css:778` has the ramp's 48 sizes and line heights (`--kol-ramp-size-*`, `--kol-ramp-line-height-*`); its comment says nothing reads them yet. kol-theme never names Special Gothic; `--kol-font-family-sans` is Inter.
- `showcase/src/demo-data/specimen.js:35` loads Special Gothic from Google Fonts (`SPECIAL_GOTHIC_CSS`), weight axis only.
- The file: `kol-branding/public/fonts/special-gothic/SpecialGothic-Variable.woff2` (117 K, width and weight axes). This repo's `public/fonts/` has no Special Gothic folder.
- The type ramp doc lists Special Gothic's tracking as "its own curve, to set".

## The cause

The ramp was built in Figma and the font was chosen there, but the code side stopped at the bare size tokens: no font file, no face, no family token, no class. So the one font the library's display and heading styles are drawn in can only be shown in code by a Google link on one page.

## W1 — The font is in the repo and the theme declares it

### 1.1 — The file and its face (P1)

- `SpecialGothic-Variable.woff2` is copied from kol-branding to `public/fonts/special-gothic/` (read from that repo, nothing changed there).
- kol-theme gets one `@font-face` for `'Special Gothic'` at `/fonts/special-gothic/SpecialGothic-Variable.woff2`, with the weight and width ranges read from the file's own axes (script reads `fvar`; no ranges typed by hand), `font-display: swap`.
- One family token beside the others in `kol-typography.css`. Name: `--kol-font-family-sans-gothic`, following `-sans-narrow`, `-sans-compact`, `-sans-tight` (decided for review; `--kol-font-family-sans` stays Inter, so no shipped surface changes font).
- `specimen.js` drops `SPECIAL_GOTHIC_CSS` and the page that added the link reads the theme's face.
- Acceptance: the file in `public/` is byte-equal to kol-branding's; `pnpm validate:public` exits 0; on the specimen page `document.fonts.check('16px "Special Gothic"')` is true with 0 requests to `fonts.googleapis.com` for Special Gothic; the face's weight and width ranges equal the file's axes (script, 0 differences).

## W2 — The Figma styles become classes

### 2.1 — Read the `sans` set, whole (P2)

- One read of node `2261:37816` and its text styles: for every style its name, ramp step, weight, width, tracking, case and any other set property. Written as one table in `docs/documentation/01-foundations/15-type-ramp.md` (the font's section), which is then the lookup for 2.2.
- Any style that sits on no ramp step, or carries a value the ramp does not have, is listed as it is, not rounded to a step.
- Acceptance: the table has one row per text style in the node (count equals Figma's count); every row names its step and weight.

### 2.2 — One class per style, reading the ramp tokens (P2)

- For each row of 2.1, one class in kol-theme (a new file `kol-type-sans-gothic-classes.css`, imported where the mono classes file is). The class sets the family token, the step's `--kol-ramp-size-*` and `--kol-ramp-line-height-*`, and the row's weight, width and tracking. No size is typed in a class.
- Class names copy the Figma style names one-to-one (`sans/h1` becomes the class for `h1` in this set); the exact prefix is fixed in 2.1 from the names found, so that a Figma style name and its class differ only by the separator.
- Tracking: if the Figma styles carry tracking per step, those values are the curve, written once as tokens (`--kol-ramp-tracking-gothic-*`) and the doc's "to set" row is filled. If they carry none, the classes set none and the row stays "to set".
- These are the first classes on the ramp, so the ramp comment at `kol-typography.css:778` ("nothing reads these yet") is corrected. The existing set classes are not moved in this plan.
- Acceptance: for every row, a text node with the class measures the same computed family, size, line height, weight, width and letter spacing as the Figma style (script over all rows, 0 differences); `pnpm validate` gates that cover the theme are green.

### 2.3 — Shown in the showcase, and looked at

- The type specimen page renders the set from the classes (the rows of 2.1), in place of its inline styles for this font.
- One side-by-side look per role group (Display, Heading, Text, Utility, Label): the Figma frame beside the page, dark and light.
- Acceptance: 0 inline `font-family` for Special Gothic left in the showcase; the five group screenshots match the Figma frames in line breaks and height (each block's height within 1 px).

## W3 — The test: Special Gothic in Right Grotesk's place (P3)

### 3.1 — What Right Grotesk does today, counted

- One read of the code: every family token that resolves to Right Grotesk (`--kol-font-family-sans-narrow`, `-sans-compact`, `-sans-tight`, and any other), every class that uses them, and the weights and cuts each one asks for. Written as one table in the type ramp doc: token, cut, weights used, classes, where it shows.
- For each cut (Narrow, Compact, Tight, regular) the average advance width at the weights in use is measured from the font files, and the Special Gothic width-axis value that gives the nearest advance width is measured the same way. The table gets that value per cut.
- Acceptance: every `font-family` in `packages/` that resolves to Right Grotesk is in the table (script count equals the table's row count); every cut has a measured Special Gothic width value, or is listed as outside the font's width range with the nearest end.

### 3.2 — One switch, the same swap as the Figma mode

- The library's `kol-typography` collection already holds the swap as a mode: column `Special Gothic` beside column `Right Grotesk` (his picture, 2026-12-03; his words: "so it shouldnt really matter if this just gets swapped?"). The code switch copies that column, row for row, and chooses nothing: `sans` Inter, `sans-compact`, `sans-narrow` and `sans-tight` Special Gothic, `sans-neutral` Inter, `mono` JetBrains Mono, `float` Inter, `pair/display` and `pair/text` Special Gothic.
- kol-theme gets one opt-in file, `kol-typography-gothic-test.css`, imported by nothing. Under `[data-font-test="special-gothic"]` on the root it sets the family tokens to that column. No class changes and no token changes outside that selector.
- Widths: the Figma column names one family for all three cuts, so the switch does the same at first (Special Gothic at its default width). The measured widths from 3.1 are a second value of the same attribute, `special-gothic-widths`, so both can be looked at.
- Weights: Special Gothic has 400 to 700. Every Right Grotesk use below 400 or above 700 from 3.1 is listed with what it falls to, so the gap is seen, not hidden.
- The showcase imports the file and gets one toggle in its dev row that sets the attribute. Off is the default.
- Acceptance: with the attribute off, the computed font of every text node on the showcase's type page is the same as before the change (script, 0 differences); with it on, every family token's computed value equals the Figma column's value for that row (script, 0 differences), 0 text nodes on the checked pages compute to a Right Grotesk family, and every face in use has loaded (`document.fonts` status).

### 3.3 — The test itself, looked at

- With the switch on and off, the same pages are captured in dark and light: the showcase home, the type specimen page, one component page with dense controls (Button), one app in the shell (studio-hub), and the brand guide front. Each pair is looked at side by side.
- Measured for each page: text nodes whose box overflows or wraps to more lines with the switch on (script count), and the height change of the page.
- The same swap in Figma: the library's pages `↳ Typography`, Atoms and Molecules are set to the `Special Gothic` mode on a copy of each page's first section in a new, plainly named section (his pages stay as they are), and looked at beside the code captures.
- The findings go in the type ramp doc as a short table: cut, what holds, what breaks (weight missing, width out of range, wraps). This is the material for his ruling; nothing is replaced in this plan.
- Acceptance: the five pages have both captures in both themes; the table lists every cut with its overflow and wrap counts; the default (switch off) build is byte-equal in computed fonts to before 3.2.

## W4 — Out to the consumers

### 4.1 — Publish with the consumer note

- kol-theme is published with a changelog entry that says the consumer serves `/fonts/special-gothic/SpecialGothic-Variable.woff2` (as it serves the other fonts), and that `kol-typography-gothic-test.css` is an opt-in test file. The shipped-packages page and the type ramp doc are updated in the same change.
- Code Connect or library changes: none; the library already holds the styles.
- Acceptance: the registry returns 200 for the new kol-theme tarball; a fresh install shows the new classes file in the package.
