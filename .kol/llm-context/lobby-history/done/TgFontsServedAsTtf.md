# TgFontsServedAsTtf — why the theme loads TG Rot and TG Malromur as ttf, not woff2

**Staged:** 2026-12-06, from kol-website
**Change:** none yet. A question; the answer decides whether there is one.

> **⛔ Do not start this ticket.** It is a question for the user and the DS session to talk through. Read it, answer it in the resolution if you know the reason, and wait for the user's word before changing any CSS or font file.

## The question

kol-theme 0.258.0 points its `@font-face` rules at ttf files, while woff2 copies of the same fonts sit in the same folder in every consumer:

- `kol-typography.css:29`, `:37`, `:45`, `:53`, `:61` — `url("/fonts/tg-typefaces/TGRotVF.ttf") format("truetype")`
- `kol-typography-modes.css:40`, `:47` — `TGMalromurRomanVF.ttf`, `TGMalromurItalicVF.ttf`

kol-website's `public/fonts/tg-typefaces/` holds `TGRotVF.woff2`, `TGMalromurRomanVF.woff2` and `TGMalromurItalicVF.woff2` beside them, and the other TG faces are woff2 only. woff2 is the web standard and the smaller file. The comments in both files explain the widths and axes but not the format.

Is the ttf deliberate (a variable-axis or fvar reason, a build that reads the file), or left over from the TG Rot swap in 0.251.0?

## Definition of done

- [ ] The reason is written in the resolution, or it is stated that there is none.
- [ ] Any change only on the user's word.

## 🟡 Read — 2026-12-06, the answer (no change made; waits on his word)

No deliberate reason. The font-modes plan (`.kol/llm-context/plan-2026-12-03-font-modes-tg-rot-default.md`, 2026-12-03) named `TGRotVF.ttf` because it was the file "already served" in this repo: `public/fonts/tg-typefaces/` here holds only the three ttf files (TGRotVF 152780 bytes, Malromur Roman 115532, Italic 135356), no woff2. Malromur followed the same folder. woff2 carries the variable axes as well as ttf does, so nothing in the fonts needs the ttf.

Proposed, on his word: add the three woff2 here, and point each `@font-face` at the woff2 first with the ttf after it, so a consumer that only serves the ttf still loads.

## ✅ RESOLUTION — 2026-12-06

No deliberate reason: the ttf were hand-copies; the Glyphs export `~/dev/projects/kol-foundry/tg-collection/web/` holds the woff2. On his word: kol-theme 0.259.0 loads `TGRotVF.woff2`, `TGRotItalicVF.woff2` (TG Rot's drawn italic, new), `TGMalromurRomanVF.woff2` and `TGMalromurItalicVF.woff2`, each with the ttf after it as a fallback. Measured on the showcase: only woff2 requested, the same widths as the old ttf on three headings, the italic face loaded. The file list, creation dates, ledger hashes, the repos that serve them and the update steps: `docs/documentation/01-foundations/03-typography.md` § Font files. Remainder at kol-website: bump to 0.259.0 (its folder already holds the four woff2); the ttf can retire.

