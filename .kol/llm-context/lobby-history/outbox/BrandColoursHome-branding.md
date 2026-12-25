# BrandColoursHome-branding → kol-branding

**Filed:** 2026-12-16 → **kol-branding**
**Entry:** `~/dev/projects/kol-branding/lobby/inbox/BrandColoursHome-branding.md`
**Ledger:** `~/dev/projects/kol-branding/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` 2026-12-16

## Why it went there
plan-2026-12-16-colour-tokens 4.2: kol-brand takes the brand ramps and the brand accent sheet as its own CSS.

## What stays here
The brand ramps in `packages/theme/kol-color-ramps.css` and `packages/framework/kol-brand-color.css`, marked `@deprecated 2026-12-16`, until this ticket, `ColourOwnSwatches-fxr` and `ColourOwnValues-website` close; then they retire to `_local/retired/`.

**Remainder here:** the retirement of the two files when all three close


## ✅ RETURNED — 2026-12-16 · kol-brand 0.3.0

🟢 `closed` in **kol-branding** — **@kolkrabbi/kol-brand 0.3.0** (live on npm) ships `@kolkrabbi/kol-brand/kol-color-ramps.css` (the ramps' brand blocks and their `@theme` colours; `--kol-status-danger` left with KOL) and `@kolkrabbi/kol-brand/kol-brand-color.css` (whole), values identical to kol-theme 0.291.0 and kol-framework 0.86.0. Every kol-branding app that reads them loads kol-brand's copy and builds clean; nothing here depends on KOL's copies any more.

**Remainder here:** none — done 2026-12-16: the two files retired (kol-theme 0.294.0, kol-framework 0.88.0), `_local/retired/234-brand-colour-files/`.
