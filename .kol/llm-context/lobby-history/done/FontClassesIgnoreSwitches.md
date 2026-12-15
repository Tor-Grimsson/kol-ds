# FontClassesIgnoreSwitches — Tailwind's font classes skip `data-font` and `data-mono`

**Staged:** 2026-12-14, from kol-website (after TgRotMono-website closed)
**Versions seen:** kol-theme 0.285.0, kol-component 0.445.0, kol-shell 0.166.0, kol-framework 0.85.1

## The problem

The theme switches fonts through `--kol-font-family-*` (`data-font` modes in `kol-typography-modes.css`, `data-mono="tg-rot-mono"` in `kol-typography-mono.css`). Tailwind's font utilities are fed fixed names instead, so anything styled with them stays put when a switch is set.

1. `kol-typography-mono.css:46` `@theme { --font-mono: 'JetBrains Mono', monospace }`: `font-mono` ignores `data-mono`.
2. `kol-typography.css:595-598` `--font-display`, `--font-text`, `--font-serif` and `--font-narrow` are fixed to `'TG Rot'` / `'TG Rot Narrow'`: those classes ignore every `data-font` mode.
3. `--font-sans` is never set, so `font-sans` is Tailwind's default `ui-sans-serif, system-ui`, not `--kol-font-family-sans` (Inter). This is live today, with no switch set.
4. The packages lean on these classes: kol-component uses `font-sans` 10 times (GlyphCell, ModalColorModes, TypeScreenChrome, TypeInfoBoxes, LeftBar) and `font-mono` 5 times (AsciiCursor); kol-shell uses `font-sans` 9 times (AppLanding). With 3 they draw in the system font; with 1 they never take TG Rot Mono.
5. README still sends the TG files to `~/dev/projects/kol-foundry/tg-collection/` (the export is `tg-typefaces/typefaces-exports/web/`) and does not list TG Rot Mono.

Consumer side, for scale: kol-website's foundry app copies item 1 into its own `@theme` (`apps/foundry/src/index.css:14`); web uses `font-mono` 6 times and `font-display` 7, foundry `font-display` 8, record 1, web-cli `font-mono` 1. They follow the switches the day the theme does.

## The fix

- `@theme inline { --font-mono: var(--kol-font-family-mono); --font-sans: var(--kol-font-family-sans); --font-display / --font-text / --font-serif / --font-narrow: the matching --kol-font-family-* }` (inline, so the utilities resolve the variable at use, like `--color-surface-*` already do in `kol-color.css:526`).
- README paths and TG Rot Mono.

`kol-typography-right-grotesk.css:703-706` repeats item 2; left out since it leaves on 2027-01-02.

## Definition of done

- [ ] With `data-mono="tg-rot-mono"`, a `font-mono` element computes `"TG Rot Mono"` first.
- [ ] With no switch, a `font-sans` element computes `--kol-font-family-sans` (Inter), not system-ui.
- [ ] With `data-font="inter"`, a `font-display` element computes Inter.
- [ ] README names the `tg-typefaces/typefaces-exports/web/` export and TG Rot Mono.

## 🟠 ADDRESSED — 2026-12-14

kol-theme 0.286.0 (not yet published). `kol-typography.css` and `kol-typography-mono.css` map `--font-sans`, `--font-mono`, `--font-display`, `--font-text`, `--font-serif` and `--font-narrow` to `--kol-font-family-*` in `@theme inline`; display, text and serif read `--kol-font-family-sans-set` (the TG Rot role every `data-font` mode sets), narrow `--kol-font-family-sans-narrow`. README names the `tg-typefaces/typefaces-exports/` export and TG Rot Mono.

Checked: in the running layouts app, `font-sans` computes `Inter, sans-serif` with no switch, and `font-mono` computes `"TG Rot Mono", "JetBrains Mono", monospace` under `data-mono="tg-rot-mono"`. Neither running app uses `font-display`, so it was checked by compiling the theme through Tailwind: `.font-display` (and text, serif) emit `font-family: var(--kol-font-family-sans-set)`, which `data-font="inter"` sets to Inter (`kol-typography-modes.css:42`). Closes on publish.

## ✅ RESOLUTION — 2026-12-14

Published **kol-theme 0.286.0** (`+ @kolkrabbi/kol-theme@0.286.0`). The fix and evidence are under ADDRESSED above. The full set of checks was skipped on the user's word ("no checks just publish").
