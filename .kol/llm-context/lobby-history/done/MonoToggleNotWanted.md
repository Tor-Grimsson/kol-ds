# MonoToggleNotWanted — drop the mono switch; TG Rot Mono is the mono

**Staged:** 2026-12-14, from kol-website
**Versions seen:** kol-theme 0.286.0, kol-shell 0.166.0

## The ruling (user, 2026-12-14)

*"toggling mono font is not only stupid but a waste of fucking energy"*. Nobody picks a mono: not a visitor, not him. A switch for it is UI, storage and a code path that serves no one.

## The problem

- kol-theme makes TG Rot Mono opt-in (`:root[data-mono="tg-rot-mono"]`) and keeps JetBrains Mono the default `--kol-font-family-mono`.
- kol-shell 0.166.0 adds a Mono row to the settings window's Display section, a saved `kol-mono` word, and `useMono()` / `applyMono()`, which REMOVES `data-mono` from <html> whenever the saved word is missing or `jetbrains`. A consumer that sets the attribute itself has it wiped on mount.
- kol-website had to answer with an unlayered override in all six apps (`:root, :root[data-mono] { --kol-font-family-mono: 'TG Rot Mono', 'JetBrains Mono', monospace }` at the end of each `src/index.css`) to get TG Rot Mono to hold.

## The fix

- kol-theme: `--kol-font-family-mono: 'TG Rot Mono', 'JetBrains Mono', monospace` as the one default; retire the `data-mono` rule.
- kol-shell: retire the Mono row, `kol-mono`, `MONO_OPTIONS`, `useMono` / `applyMono` / `resetMono` and their exports.

## Definition of done

- [ ] With no attribute and no saved word, a `kol-mono-*` and a `font-mono` element compute `"TG Rot Mono"` first.
- [ ] The settings window has no Mono row; `grep -rn "data-mono\|kol-mono\|useMono" packages/` finds nothing live.

## 🟠 ADDRESSED — 2026-12-14

kol-theme 0.287.0 and kol-shell 0.167.0 (not yet published). `kol-typography-mono.css` sets `--kol-font-family-mono: 'TG Rot Mono', 'JetBrains Mono', monospace` on `:root` and the `data-mono` rule is gone. kol-shell's Mono row, `kol-mono`, `useMono`, `applyMono`, `readMono`, `resetMono`, `MONO_KEY` and `MONO_OPTIONS` are retired with their exports (`mono.js` to `_local/retired/220-kol-shell-mono-switch/`), and `useStyle` no longer stamps a mono. `grep -rn "data-mono\|useMono" packages/*/src packages/theme/*.css` finds nothing outside changelogs. Not checked in a browser, on his word. Closes on publish.

## ✅ RESOLUTION — 2026-12-15

Published: **kol-theme 0.287.0**, **kol-shell 0.167.0**. Checked in a browser on `apps/folio`: with no attribute on `<html>`, `kol-mono-14` and `font-mono` compute `"TG Rot Mono"` first in Default. In Kolbox `font-mono` does too, and `kol-mono-*` draws in Inter, by that Style's own rule since 2026-12-12, not by a switch. The settings window has no Mono row. Nothing in `packages/` reads `data-mono` or `useMono`.

- [x] both compute TG Rot Mono first (Default)
- [x] no Mono row, no live code
