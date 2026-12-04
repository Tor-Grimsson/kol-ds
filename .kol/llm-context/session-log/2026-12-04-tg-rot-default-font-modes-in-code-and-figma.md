# Session: TG Rot is the default font, and Figma's font modes exist in code

**Date:** 2026-12-04 (work done 2026-12-03)
**Agent:** Claude Fable 5.2 (main), with kol-build-agent and kol-figma-agent workers
**Summary:** The Special Gothic swap shipped 43% too wide; TG Rot now fills Right Grotesk's place as the default, and the five font modes of Figma's `kol-typography` exist in code behind `data-font`.

## Changes Made

### Files Modified
- `packages/theme/kol-typography.css` — the three slot tokens (`-sans-narrow`, `-sans-compact`, `-sans-tight`) name pinned TG Rot faces; the two stepped-down sizes are back; tracking tokens added.
- `packages/theme/kol-typography-modes.css` (new) — `data-font` values `special-gothic`, `inter`, `jetbrains-mono`, `malromur`; imported by `kol-theme.css` and `kol-core.css`.
- `packages/styleguide/src/BlockType.jsx`, `typographyCuts.js`, `TypeLab.jsx` — rebuilt on TG Rot's axes.
- `packages/brand-template/src/defaults.js` and `apps/brand-lab/src/drafts/kolkrabbi.js` — house type is TG Rot.
- `showcase/vite.config.js` — `host: true`, port 5170. `showcase/index.html` and `showcase/src/lib/ShellChrome.jsx` — the "Font" row in settings, kept in `kol-font`.
- `docs/documentation/01-foundations/15-type-ramp.md` — the per-cut match table and the mode findings table; `03-typography.md`, `01-tokens.md`, `02-shipped-packages.md` follow.
- `.kol/llm-context/plan-2026-12-03-font-modes-tg-rot-default.md` — BUILT.

### Features Added/Removed
- Published: kol-theme 0.251.0 (BREAKING, the consumer serves `/fonts/tg-typefaces/TGRotVF.ttf`), kol-styleguide 0.31.0, kol-brand-template 0.5.1. Before it the same day: kol-theme 0.250.0, kol-styleguide 0.30.0, kol-brand-template 0.5.0, kol-deck 0.4.2 (the Special Gothic swap).
- Figma `kol-typography`: modes are TG Rot (first, default), Special Gothic, Inter, JetBrains Mono, Malromur.

## Current State

### Working
- With no mode set the hero measures 714 px at 96px against 705 on `ui.kolkrabbi.io`; the wordmark is 120 px. Tight matches within 2%.
- Each mode switches from the showcase settings and survives a reload.

### Known Issues
- The real Atoms Header title in Figma shows the old font until the library is published and util accepts the update.
- Figma uses TG Rot's named cuts, so Narrow draws 5 to 8% narrow and Compact 9 to 12% narrow against code. A variable cannot hold a width axis. He said this is fine.
- The four re-added Figma modes have new ids; another file that pinned one falls back to TG Rot after the publish.
- In code: the hero wraps to two lines in Inter, JetBrains Mono and Malromur, and in Special Gothic at 768; at 375 the wordmark runs under the header icons in three modes; no class reads the tracking tokens yet; Safari not tested.
- `showcase/src/blocks/type-scale.jsx` labels Inter text "Special Gothic".

## Next Steps
1. His: publish the library, accept the update in util, and a push is due.
2. Replies to `dotfiles-0d` and `kol-branding-f9` are unsent; they go only on his "send".
