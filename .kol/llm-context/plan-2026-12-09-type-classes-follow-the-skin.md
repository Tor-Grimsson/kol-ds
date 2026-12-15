# Plan — The mono and helper type classes follow the skin

**Raised:** 2026-12-09, his review of the showcase's home page on Kolbox. Point verbatim: P1 "all these use mono, but we are in workbox. so ??" (the dashboard cards, the inspector, the colour picker, the wall's labels).
**Status:** W1 built 2026-12-12 (kol-theme 0.277.0, unpublished), and on his "yes" the same token on every other mono: 87 CSS rules and 44 JSX uses (kol-component 0.437.0, kol-shell 0.157.0, kol-dashboards 0.20.0, kol-workshop 0.55.0, kol-framework 0.84.0, unpublished); AsciiCursor, Folio's Writer and the reader's mono setting keep mono. W2 dropped on his word 2026-12-12: "nothing says something has to stay mono, its just depending on the styleset right?". Open: W3, the publish and the estate.
**Shape:** W › phase › list.
**Laws carried:** themes are values only (ARCHITECTURE 8); one build per control; Tailwind first; never touch copy; nothing removed, the loser goes to `_local/retired/`; a catalog doc moves with its file; another repo's code changes only by ticket; REPO LAW (ARCHITECTURE 11): gates run last, on his yes.
**How a phase closes:** measurable acceptance line first, gates green on his yes, then the browser against his own words.

## What is true today (read 2026-12-09)

- A skin sets a face for controls, rows and the UI text roles: `--kol-ctl-font`, `--kol-ui-row-font`, `--kol-ui-title-font`, `-section-`, `-label-`, `-help-`, `-body-`, `-document-font` (`kol-base-tokens.css:290` Default mono, `:324` Kolbox sans). A part that reads them switches.
- The two older families do not read a skin: `.kol-mono-8` to `-20`, `.kol-mono-display-02`, `-03`, `.kol-mono-heading-03` and `.kol-helper-8` to `-20` (`kol-type-mono-classes.css`) each write `font-family: var(--kol-font-family-mono)`; the helpers add weight 500 and 0.10em tracking.
- Use across `packages`, `apps` and `showcase` JSX: `kol-mono-*` 610 uses in 230 files, `kol-helper-*` 476 uses in 198 files. In `packages` alone the top five are `kol-mono-12` 202, `kol-helper-12` 168, `kol-helper-10` 84, `kol-mono-14` 66, `kol-mono-10` 26. The role classes (`kol-ui-*`) are written 9 times.
- So on Kolbox every part still on those families draws mono: the dashboards, the inspector, the colour picker, the wall's card labels.
- Cause: the family's face is a fixed font, not a value a skin sets. The fix is a value, not 428 files.
- Nothing marks a use that means mono (code, a path, a hex value, a number column, a key cap) apart from one that only wanted the house text. The same class carries both.

## W1 — The families read the skin

### 1.1 — Two faces a skin sets — ✅ built 2026-12-12: the classes read the tokens with the mono and their own tracking as fallback, so Default is unchanged (measured: helper-8 0.8px, helper-12 0.72px, mono JetBrains); Kolbox draws Inter at the same sizes
- New tokens beside the others: `--kol-type-text-font` (the `kol-mono-*` family) and `--kol-type-label-font`, `--kol-type-label-ls` (the `kol-helper-*` family). Default: mono, mono, 0.10em. Kolbox: the sans, the sans, `--kol-ui-text-ls`.
- The fifteen classes read them in place of the fixed font and tracking. Sizes, line heights and weights stay each class's own.
- Acceptance: `grep -c "font-family: var(--kol-font-family-mono)" packages/theme/kol-type-mono-classes.css` is 0; on `localhost:5170/` on Kolbox a `kol-mono-12` and a `kol-helper-10` element compute Inter, and on Default JetBrains Mono.

### 1.2 — Sizes on Kolbox — ruled 2026-12-12 as recommended (his "lets fucking finish it")
- Kolbox's UI text is 11 on 16; `kol-mono-12` is 12 and `kol-mono-14` is 14. Recommendation: the classes keep their sizes, only the face and tracking move. A part that should be the 11 UI text is moved to its role class when it is touched, not here.

### 1.3 — The uppercase labels on Kolbox — ruled 2026-12-12 as recommended
- The helpers are read as uppercase eyebrows (ANALYTICS, POSITION, SPECTRUM). Kolbox's own labels are sentence case at weight 500. Recommendation: on Kolbox a helper keeps its uppercase and loses the wide tracking, so the words stay as written and nothing in a part changes case by skin.

## W2 — What means mono stays mono — DROPPED 2026-12-12 on his word: the Style decides, nothing is marked

### 2.1 — One class says "this is mono" — TALK
- Cause: a use that means mono has no name, so 1.1 would turn code, paths, hex values and number columns into Inter.
- New class `.kol-mono` (the face alone: `font-family: var(--kol-font-family-mono)`), written after the families so it wins. A part adds it where the content is mono by meaning. Recommendation on the name: `.kol-mono`, since Tailwind's `font-mono` is not KOL's face.
- Acceptance: the class exists; a `kol-mono-12 kol-mono` element computes JetBrains Mono on Kolbox.

### 2.2 — The uses that mean mono are marked
- An audit, by content, of the 610 and 476 uses: code and tokens (`CodeBlock`, inline code, token and prop tables), paths and file names with sizes, hex and number inputs, number columns and counts, timecodes, key caps, the install line.
- Each such use gains `.kol-mono`; every other use is left alone and follows the skin.
- The audit is a table in this plan before any edit: file, line, class, what the text is, keep or follow. He reads it first.
- Acceptance: the table's "keep" rows all carry `.kol-mono` (a count that matches the table); on Kolbox the home page's card labels, titles and captions compute Inter, and the hex field, the stat numbers and the install line compute JetBrains Mono.

## W3 — The books and the other repos — on his word

### 3.1 — Books
- The typography doc (`01-foundations/03-typography.md`) says what the two families are now: the house text and the house label in the skin's face, with `.kol-mono` for content that is mono by meaning.
- Changelog for kol-theme, BREAKING (look) on Kolbox; Default draws the same.

### 3.2 — The estate
- kol-fxr, folio, media and any Kolbox app change on their next theme bump. A ticket to each names 1.1 and `.kol-mono`, after the publish.
- Gates run here, last, on his yes.
