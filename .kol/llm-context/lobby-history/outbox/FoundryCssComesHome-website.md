# FoundryCssComesHome → kol-website

**Filed:** 2026-12-05 → **kol-website**
**Entry:** `~/dev/projects/kol-website/lobby/inbox/FoundryCssComesHome.md`
**Ledger:** `~/dev/projects/kol-website/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` by kol-website, 2026-12-05

## Why it went there
The foundry system is the site's; its CSS (`kol-components-foundry.css`, 304 lines) still ships in kol-theme, and the site's foundry copy is what uses it. The site takes the file into `apps/web` with one import line. Filed for plan-2026-12-05-brand-side-leaves-foundry-retires; ledger `docs/operations/01-release/04-retirements.md`, "Styleguide CSS".

## What stays here
kol-theme keeps `kol-components-foundry.css` until this closes, then drops it (a BREAKING minor); nothing in kol-ds-ui uses the file (the showcase's Specimen copy carries its three rules itself since 2026-12-05).

**Remainder here:** the drop of `kol-components-foundry.css` from kol-theme, once this closes

## ✅ RETURNED by kol-website — 2026-12-05

`apps/web/src/components/foundry/kol-foundry.css` (kol-theme 0.256.0, unchanged) is imported in `apps/web/src/index.css` after `./styles/blocks.css`, in `layer(components)`; the site runs kol-theme 0.256.0; foundry pages equal production. kol-theme can drop `kol-components-foundry.css`. Entry: `~/dev/projects/kol-website/lobby/done/FoundryCssComesHome.md`.

**Remainder here:** none — kol-theme 0.257.0 drops `kol-components-foundry.css` (2026-12-05); the file is in `_local/retired/148-foundry-css/`.
