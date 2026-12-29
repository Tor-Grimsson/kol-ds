# Plan — TG Rot is the default, and Figma's font modes exist in code

**Raised:** 2026-12-03, after the Special Gothic swap was looked at on the showcase. Points verbatim: P1 "wayyy to big, look at ui.kolkrabbi.io ... complete failure on your part to diff the sizes?" P2 "look how narrow it can be, this is very similar to" (his Font Book picture of Special Gothic at width 75, weight 400, beside the live site). P3 "we still have the Right Grotesk slot right? because we could test /Users/kolkrabbi/dev/projects/kol-ds-ui/public/fonts/tg-typefaces/TGRotVF.ttf". P4 "I showed you how special gothic shoudl be , was that not clear?" P5 "tgrot should default not special gothic, becuase tgrot is taking the pervious space of the default right grotesk." P6 "Then we make all 4 that figma has available in code." (his four: Special Gothic, TG Rot, Inter, Malromur).
**Status:** BUILT 2026-12-03. Published: kol-theme 0.251.0, kol-styleguide 0.31.0, kol-brand-template 0.5.1. Figma: `kol-typography` modes are TG Rot (default), Special Gothic, Inter, JetBrains Mono, Malromur. Not met: 3.1's Header line on the real Atoms Header (a util instance, it follows after his publish; a stand-in on `_trash` measures +1.7% and +1.3% against code). Known differences: Figma's named cuts are narrower than code for Narrow (82 against 87.4, 5 to 8% narrow) and Compact (100 against 112.6, 9 to 12% narrow); Figma draws Special Gothic's cuts at width 100; the four re-added modes have new ids, so another file that pinned an old one falls back to the default after the publish; `font/set/sans` still names Special Gothic in every mode. Mode findings in code (wraps, the wordmark at 375 in three modes, tracking tokens nothing reads yet) are in `docs/documentation/01-foundations/15-type-ramp.md`. His steps: publish the library, then accept the update in util.
**Shape:** W › phase › list.
**Laws carried:** code and Figma stay one-to-one, and a Figma mode column is copied row for row, no choosing; a style is one ramp step + one weight + one font, never a size of its own; the consumer serves font files; every file in `public/` is loaded by code (`pnpm validate:public`); a published path or name that goes away is a retirement on the ledger; nothing is deleted, what leaves goes to `_local/retired/NNN-<what>/`; Tailwind first; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## Where it stands (read 2026-12-03)

- The slot: the three family tokens Right Grotesk held, `--kol-font-family-sans-narrow`, `-sans-compact` and `-sans-tight`. Since kol-theme 0.250.0 they name Special Gothic, with the Tight cut at weight 500, which draws 43% wider than Right Grotesk Tight Medium did (hero line at 100px: 1051 against 734). At his setting, width 75 and weight 400, it is 964.
- TG Rot (`public/fonts/tg-typefaces/TGRotVF.ttf`, his own typeface, already served): width 64 to 172, weight 100 to 900, named cuts at widths 64 (Condensed), 82 (SemiCondensed), 100, 136 and 172, each in seven weights. It covers every weight Right Grotesk was asked for.
- Figma, collection `kol-typography`: five modes, `Special Gothic` (first, the default since today), `Inter`, `JetBrains Mono`, `Malromur`, `Right Grotesk` (last). A mode swaps the whole font set: the five `font/sans*` rows, the `font-style/*` and `font-weight/*` rows, and `tracking/*` (only Inter's is not zero). The values are saved in `_local/trash/002-special-gothic/typography-modes.json`.
- Code has no font mode at all: one set of family tokens, and since today an opt-in file that restores Right Grotesk.
- In the working tree, not published: the Tight face scaled to 70% (`size-adjust`) and the two stepped-down sizes put back. Phase 1.2 replaces it.

## The cause

Figma treats the font as a mode of the system: one collection, one column per font. Code treats it as one hard-wired set, so every font he wants to see has meant rewriting the default, and the last rewrite was closed on "no wraps" and not on "sets as Right Grotesk did". The fix is the same shape Figma already has: the default column is the font that fills Right Grotesk's place, measured against it, and every other column is a mode in code.

## W1 — TG Rot takes Right Grotesk's place as the default

### 1.1 — The matching width and weight per cut (P1, P5)

- For each cut and weight Right Grotesk was used at (Tight Medium, Narrow Medium, Compact Regular and Medium, and the old `BlockType` cuts at 100, 300 and 900), one script sets the same lines in both fonts at the same size and finds the TG Rot width and weight whose advance width is nearest. The lines are real ones: the showcase hero, the top bar wordmark, a heading and a paragraph of the brand guide.
- Cap height and x-height are measured the same way, so a height difference is a known number before anything is built.
- The result is one table in `docs/documentation/01-foundations/15-type-ramp.md`: cut, Right Grotesk file, TG Rot width and weight, width difference, cap height difference, and whether the width lands on a named cut (64 or 82) or between two.
- Acceptance: every cut and weight in use has a row with both differences as numbers; a cut TG Rot cannot match within 2% in width is listed as not matched, with the nearest value.

### 1.2 — The default theme names TG Rot (P5)

- In `packages/theme/kol-typography.css` the three slot tokens point at three pinned faces of TG Rot (`'TG Rot Narrow'`, `'TG Rot Compact'`, `'TG Rot Tight'`), each at its width from 1.1. `sans` (Inter), `sans-neutral` (Inter), `mono` and `float` do not change.
- The two sizes stepped down for Special Gothic (`.kol-sans-display-01`, `.shell-wordmark-label`) go back to what they were, and the 70% scale comes out. `BlockType` and `typographyCuts` are rebuilt on TG Rot's real cuts.
- The Special Gothic faces stay in the theme: they are the `Special Gothic` mode of W2. The opt-in file `kol-typography-right-grotesk.css` stays as it is until 2027-01-02.
- Acceptance: with no mode set, 0 text nodes in the slot on the five test pages compute to Special Gothic or Right Grotesk; at 375, 768 and 1440 the hero and the wordmark measure within 2% of the same text on `ui.kolkrabbi.io` in width, with 0 new wraps and 0 overflows; the cap height difference equals the number in 1.1's table.

## W2 — Every Figma font mode exists in code

### 2.1 — One attribute, one column per mode (P6)

- The root takes one attribute, `data-font`, beside `data-theme` and `data-accent`. No attribute is the default, TG Rot. The values are the other columns: `special-gothic`, `inter`, `malromur` and `jetbrains-mono`. He named four; Figma has `JetBrains Mono` as a fifth column, and it is built too so the two sides stay one-to-one.
- One file in kol-theme, `kol-typography-modes.css`, imported with the theme. Under each attribute value it sets the family tokens to that Figma column, row for row, and the tracking tokens where the column has them (Inter). No class changes.
- The `Special Gothic` mode is as he showed it (P2, P4): the Tight cut at width 75 and weight 400, Compact at 81.7, Narrow at 75.
- The faces a mode needs are declared in the theme and load only when a mode uses them: Special Gothic (there), Inter and JetBrains Mono (there), Malromur from `/fonts/tg-typefaces/TGMalromurRomanVF.ttf` and its italic.
- Acceptance: for each of the five modes, every family and tracking token's computed value equals the Figma column for its row (script, 0 differences); every face the mode names has loaded; with no attribute set the computed fonts are byte-equal to 1.2.

### 2.2 — The switch in the showcase (P6)

- The showcase's settings menu (the gear in the top bar) gets one "Font" row with the five modes, kept between visits the way the theme choice is.
- Acceptance: picking each mode changes the hero's computed family to that mode's; the choice is still set after a reload; with nothing picked the page is the default.

### 2.3 — Each mode looked at

- For each mode the five pages of the earlier test (showcase home, type specimen, Button, studio-hub, brand guide front) are captured at 375, 768 and 1440, dark and light, and looked at. Measured per mode: text nodes that wrap to more lines or overflow against the default.
- Where a mode's font cannot give a weight a class asks for, it is listed with what it falls to, from the `font-has/*` rows.
- The findings go in the type ramp doc as one table: mode, wraps, overflows, weights missing.
- Acceptance: every mode has its captures and its row; the Special Gothic mode's hero beside his Font Book picture, looked at once.

## W3 — Figma follows the same order

### 3.1 — `Right Grotesk` becomes `TG Rot`, first in the list (P5)

- In `kol-typography` the `Right Grotesk` mode is renamed `TG Rot` and moved first, so every page that sets no mode shows it, as code does. Its font rows name TG Rot, and its `font-style/*` rows name TG Rot's own cuts (for example `Medium Condensed`), so the narrow cuts draw narrowed, which a width axis behind a variable could not.
- A cut whose width from 1.1 falls between two named cuts takes the nearer one in Figma; the difference is written in the table. Code keeps the exact width.
- The `Special Gothic` column's Tight rows take style `Regular` (weight 400), matching 2.1.
- Acceptance: a frame with no mode set resolves `font/sans-tight` to TG Rot; the Atoms Header title measures within 2% of the same title in code; bound-node counts in the collection are the same before and after; the mode list reads TG Rot, Special Gothic, Inter, JetBrains Mono, Malromur.

## W4 — Out to the consumers

### 4.1 — Publish, with the consumer note

- kol-theme (BREAKING: the default heading and display font is TG Rot; the consumer serves `/fonts/tg-typefaces/TGRotVF.ttf`; `data-font` is new), kol-styleguide for `BlockType`, and any other package touched. The shipped-packages page, `03-typography.md`, `15-type-ramp.md` and ARCHITECTURE's font line are updated in the same change.
- His steps: publish the library, then accept the update in util.
- Acceptance: the registry returns 200 for each new tarball; the showcase on the published versions shows TG Rot with no mode set and each of the four other fonts under its mode.
