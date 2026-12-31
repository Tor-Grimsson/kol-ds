# ColourOwnSwatches-fxr → kol-fxr

**Filed:** 2026-12-16 → **kol-fxr**
**Entry:** `~/dev/projects/kol-fxr/lobby/inbox/ColourOwnSwatches-fxr.md`
**Ledger:** `~/dev/projects/kol-fxr/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🔵 `filed` 2026-12-16

## Why it went there
plan-2026-12-16-colour-tokens 4.2: fxr ships no brand swatches; the user's saved palettes, the generator on hex only, a neutral new pattern, the folder star on the accent.

## What stays here
Nothing.

**Remainder here:** none until it returns

## ✅ RETURNED — 2026-12-16 · no bump

No brand swatches: pools.js keeps one seed pool on a neutral six; the pattern's swatches and random colours are the user's saved ones (kol.editor.swatches), else a rolled OKLCH pair; resolveCssVar gone from the generator; kol-brand-color.css and kol-color-handback.css no longer imported. Old files: src/editor/color/legacyColors.js turns the retired token names into their hex on open (checked: a draft with var(--kol-color-red-200) opened as #AD5038). The deck keeps its own greys (GREYS in slideDoc.js, defined on the slide), reading nothing from KOL. The folder star stays on --kol-accent-secondary, still yellow in the kolbox variant, until StarredColourRole gives it a role; the accent-primary swap would have made it blue.

**Remainder here:** none
