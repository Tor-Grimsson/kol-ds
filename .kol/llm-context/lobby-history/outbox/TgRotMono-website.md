# TgRotMono-website → kol-website

**Filed:** 2026-12-14 → **kol-website**
**Entry:** `~/dev/projects/kol-website/lobby/done/TgRotMono-website.md`
**Ledger:** `~/dev/projects/kol-website/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` 2026-12-14 (synced 2026-12-14)

## Why it went there
kol-theme 0.285.0 loads the new TG Rot and declares TG Rot Mono; this repo serves neither file.

## What stays here
Nothing. The list of repos that serve the fonts is kept in `docs/documentation/01-foundations/03-typography.md` § Font files.

## Answer
Fonts served from kol-website's `public/fonts/tg-typefaces/` (hashes match), kol-theme 0.285.0 in six apps, kol-shell 0.166.0 in five; the data-mono switch verified. One thing seen: kol-theme's `@theme { --font-mono }` is fixed to JetBrains Mono, so Tailwind's `font-mono` does not follow the switch.

**Remainder here:** none
