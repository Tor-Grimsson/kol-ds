# Plan — Special Gothic replaces Right Grotesk

**Raised:** 2026-12-03, after the test built by `plan-2026-12-03-special-gothic-into-code.md`. Points verbatim: P1 "we are gonna test special gothic as a Right Grotesk replacement". P2 (his picture of the `kol-typography` modes) "so it shouldnt really matter if this just gets swapped?" P3 "no its variable, so you can tune the width to match those styles". P4 "fine ok whatever are you ready? /p".
**Status:** BUILT 2026-12-03. Published: kol-theme 0.250.0, kol-styleguide 0.30.0, kol-brand-template 0.5.0, kol-deck 0.4.2. Not met: 3.1's width line. Figma cannot carry a font axis through a variable-bound family, so the library draws the three cuts at width 100 (code draws 75, 81.7, 75). Kept: 9 Right Grotesk files in `public/fonts/right-grotesk/` for the VOYAGER stationery; the Public Sans link, since `.kol-sheet` still names it. His steps: publish the library, then accept the update in util so Header titles draw Special Gothic.
**Shape:** W › phase › list.
**Laws carried:** the Figma `Special Gothic` column of `kol-typography` is the mapping, copied row for row; code and Figma stay one-to-one; a published path or name that goes away is a retirement on the ledger with an alias period (`docs/operations/01-release/04-retirements.md`); nothing is deleted, what leaves goes to `_local/retired/NNN-<what>/`; the consumer serves font files; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## What the test showed (2026-12-03)

- Special Gothic's width axis runs 75 to 125, weights 400 to 700.
- Compact is matched at width 81.7. Narrow needs a little under 75 and sits at 75 (about 5% wide). Tight needs far under 75 and sits at 75 (about 30% wide).
- On the five pages tested with the tuned widths: 0 wraps, 0 overflows, 0 weight fallbacks. The top bar wordmark grows from 120 to 167 px.
- Right Grotesk is named 43 times in the packages (42 through the family tokens, 1 directly in `BlockType`), plus four Tailwind `--font-*` exposures nothing uses.

## W1 — The swap in the theme

### 1.1 — The family tokens take the Special Gothic column (P2, P3)

- In `packages/theme/kol-typography.css`: `--kol-font-family-sans-narrow`, `-sans-compact` and `-sans-tight` point at the three pinned Special Gothic faces (Narrow 75, Compact 81.7, Tight 75), which move from the test file into the theme. `--kol-font-family-sans-neutral` becomes Inter. `sans`, `float` and `mono` do not change. The unused Tailwind exposures `--font-display`, `--font-text`, `--font-serif` and `--font-narrow` follow the same column.
- The token names stay (`-narrow`, `-compact`, `-tight`): they name the cut's role, and no consumer class changes.
- Acceptance: every family token's computed value equals the Figma column for its row (script, 0 differences); 0 text nodes on the five test pages compute to a Right Grotesk family; the per-cut advance widths measure what the test measured (within 0.5%).

### 1.2 — Tight, where 75 is not narrow enough (P3)

- Tight is used for the largest display type, and at width 75 it is about 30% wider than today. Every Tight use from the test's table (hero, top bar wordmark, `kol-sans-display-*`) is checked at its real container at 375, 768 and 1440 wide.
- Where a line wraps or overflows that did not before, that class's size steps down along the ramp until it fits its container as before (the ramp has the step; no size is invented). Where it fits, nothing changes.
- Acceptance: at the three widths, 0 Tight text nodes wrap to more lines or overflow compared with Right Grotesk (script count over the showcase home, the brand guide front and the display specimen); every changed class still reads a `--kol-ramp-size-*` token.
- Decided for review, 2026-12-03: `.kol-sans-display-01` (the showcase hero) wrapped 2 to 3 lines at 375 and 1 to 2 at 768. It was on no ramp token (`--kol-text-display-01`, 56 / 80 / 96), so it took the ramp step at its size and stepped down: at 375 from H1 (56) to H2 (48); at 768 from D4 (80) through D5 and D6 (both still 2 lines) to H1 (56); from 1280 D3 (96), unchanged. `.shell-wordmark-label` (the top bar wordmark, 33px, on no ramp token) did not wrap but ran under the header's first glyph at 375: below 768 it stepped from 33 to H5 (32, still under) to H6 (28); from 768 it stays 33. No other Tight use wrapped or overflowed (`display-02` to `-04`); `display-03` and `-04` on the typography page grow past 375 inside their scrolling table, as `-01` and `-02` already did, and the page does not scroll sideways. The alias file restores both old sizes.

### 1.3 — Uses that name Right Grotesk directly

- `BlockType` (`packages/styleguide/src/BlockType.jsx:67`, weights 100, 300 and 900 from `typographyCuts.js`) and every other direct name in kol-styleguide, kol-icons, kol-brand-template, kol-framework, kol-brand, kol-resume and kol-deck are read one by one: a specimen that exists to show Right Grotesk's cuts is rebuilt on Special Gothic's real cuts (weights 400 to 700, widths 75 to 125); a use that just wants the heading font takes the token.
- Acceptance: 0 occurrences of `Right Grotesk` or `PPRightGrotesk` in `packages/*/src` and `packages/theme/*.css` outside the alias block of 2.1 (rg count); no weight outside 400 to 700 is asked of Special Gothic anywhere (script, 0).

## W2 — Right Grotesk leaves

### 2.1 — The faces and files retire, on the ledger

- The Right Grotesk `@font-face` blocks leave kol-theme and the files in `public/fonts/right-grotesk/` go to `_local/retired/`. The retirement gets its ledger row; for the alias period the theme keeps one opt-in file, `kol-typography-right-grotesk.css`, that restores the old faces and token values for a consumer that needs time.
- `PublicSansByLink` and the Public Sans Google link go the same way, since `sans-neutral` is Inter.
- The test file `kol-typography-gothic-test.css` and the showcase's "Font test" row are retired: the swap is the default, so the switch has nothing left to switch.
- Acceptance: `pnpm validate:public` exits 0 with no `right-grotesk` folder; 0 requests for a Right Grotesk or Public Sans file on the five test pages; the ledger row names the alias file and its end date.

## W3 — Figma and the consumers

### 3.1 — The library's default is Special Gothic

- In `kol-typography`, `Special Gothic` becomes the first (default) mode, so every page that sets no mode shows it. The three width values go into the collection as variables bound by the narrow, compact and tight styles, so Figma draws the same widths as code. The three `Special Gothic test` sections go to the file's `_trash` page.
- Acceptance: a frame with no mode set resolves `font/sans-tight` to Special Gothic; the Atoms Header title measures the same width in Figma and in code (within 1 px); the test sections are on `_trash`.

### 3.2 — Publish, with the consumer note

- One wave: kol-theme (BREAKING: heading and display font changes; consumers serve `/fonts/special-gothic/…` and may drop Right Grotesk), and every package touched in 1.3. The shipped-packages page, the type docs (`03-typography.md`, `15-type-ramp.md`) and ARCHITECTURE's font line are updated in the same change.
- His steps: publish the library; the consumer repos take the bump in their own sessions.
- Acceptance: the registry returns 200 for each new tarball; the showcase on the published versions shows 0 Right Grotesk text nodes.
