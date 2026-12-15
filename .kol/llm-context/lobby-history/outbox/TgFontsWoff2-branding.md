# TgFontsWoff2-branding → kol-branding

**Filed:** 2026-12-06 → **kol-branding**
**Entry:** `~/dev/projects/kol-branding/lobby/done/TgFontsWoff2-branding.md`
**Ledger:** `~/dev/projects/kol-branding/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed`, 2026-12-06 · synced 2026-12-06

## Why it went there
kol-theme 0.259.0 loads the TG fonts as woff2 from the Glyphs export; this repo serves the old ttf.

## What stays here
Nothing. The list of repos that serve the fonts is kept in `docs/documentation/01-foundations/03-typography.md` § Font files.

**Remainder here:** none

## ✅ RETURNED by kol-branding — 2026-12-06

🟢 `closed`. The four woff2 from `kol-foundry/tg-collection/web/` are in `public/fonts/tg-typefaces/` (hashes match the ledger) and kol-theme 0.259.0 runs in `apps/site`, `apps/lab`, `apps/workspace` and `apps/brand`. Playwright on brand and site: a TG Rot heading and an italic one load `TGRotVF.woff2` and `TGRotItalicVF.woff2`, no ttf. The old ttf stay, since kol-theme 0.259.0 still names them as the fallback. Entry: `~/dev/projects/kol-branding/lobby/done/TgFontsWoff2-branding.md`.

**Remainder here:** none
