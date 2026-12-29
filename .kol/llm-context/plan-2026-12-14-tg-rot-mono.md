# Plan — The new TG Rot export, and TG Rot Mono on a path to demo

**Raised:** 2026-12-14, his words: *"in /Users/kolkrabbi/dev/projects/kol-foundry/tg-typefaces/typefaces-exports/desktop there are A. new export of tg-rot and B. brand new tg-rot-mono, which I see replacing jetbrains in the future. … Then we try to put mono on a path where we can demo it?"*
**Status:** BUILDING — 2026-12-14. W1 to W3 built (kol-theme 0.285.0, kol-shell 0.166.0); W4 parked. His word 2026-12-14 that both are exported: *"…/desktop/tg-rot both roman and italic VF files here for tg-rot and rot-mono …/desktop/tg-rot-mono … plan what we talked about"*.
**Shape:** W › phase › list.
**Laws carried:** the theme ships no font files and loads woff2 only; an app copies the files to `public/fonts/tg-typefaces/` (`docs/documentation/01-foundations/03-typography.md` § Font files); never delete (old files to `_local/retired/`); no comments; JetBrains Mono stays the mono until he rules the swap.
**How a phase closes:** measurable acceptance; `pnpm validate` and `pnpm validate:render` green; Playwright reads the computed face back.

Where it stands, 2026-12-14:
- The export moved: the Font files law names `~/dev/projects/kol-foundry/tg-collection/`; the files now sit in `tg-typefaces/typefaces-exports/` (`web/`, `desktop/`, `CHANGELOG.md`).
- A: the export's ledger has a 2026-12-13 entry updating TG Rot. In `web/tg-rot/` only `TGRotVF.woff2` is new (2026-12-13, `c074e3b22c00`, 72 KB → 91 KB); `TGRotItalicVF.woff2` is still the 2026-11-12 file (`7490cc97afab`). This repo serves the 2026-11-12 roman (`47a1681a5fcd`).
- B: TG Rot Mono, new 2026-12-12: `web/tg-rot-mono/TGRotMonoVF.woff2` (`bda905155fd0`) and `TGRotMonoItalicVF.woff2` (`fcbcf8627581`); desktop has Thin to ExtraBold with italics and both variable fonts.
- The mono today: `--kol-font-family-mono: 'JetBrains Mono', monospace` (`packages/theme/kol-typography-mono.css`). Default's whole UI type is mono, so the mono is most of what Default looks like; Kolbox uses it for code only.

## W1 — A: the new TG Rot, roman and italic — ✅ built 2026-12-14

### 1.1 — Copy, ledger, publish — ✅ built 2026-12-14: both files hash as the export; Font files table and path updated; kol-theme 0.285.0; tickets `TgRotMono-fxr`, `-website`, `-branding`, `-hq` with receipts (kol-atlas no longer serves TG)
- The export as read 2026-12-14: `web/tg-rot/TGRotVF.woff2` 2026-12-13 `c074e3b22c00`, `web/tg-rot/TGRotItalicVF.woff2` 2026-12-14 `f0bc211176e9` (desktop VF: `95f14d4ef4aa`, `075e1564702d`). The export's CHANGELOG stops at 2026-12-13, so the italic has no ledger line yet: the table takes the file's own date and hash, and the report says the ledger is behind.
- Copy both woff2 into `public/fonts/tg-typefaces/` (the 2026-11-12 files to `_local/retired/NNN-tg-rot-2026-11-12/`), update the Font files table (dates, hashes) and the export path the law names (`tg-typefaces/typefaces-exports/`), publish kol-theme, and file a ticket to each repo the law lists as serving the fonts, kol-fxr first.
- **Acceptance:** the served files hash `c074e3b22c00` and `f0bc211176e9`; the table carries both dates; the law names the new path; a page set in TG Rot italic computes the new file (Playwright reads the loaded FontFace); tickets filed with receipts.

## W2 — B: TG Rot Mono in the theme, off by default

How fxr deals with it: fxr serves the TG files itself (`public/fonts/`) and lists its render families in the text layer's picker (JetBrains Mono, Malromur, Inter and Google families: `kol-fxr/docs/documentation/09-type-layers/01-text-layer.md`). So the mono lands in KOL the same way TG Rot did (woff2 in `public/fonts/tg-typefaces/`, the theme's `@font-face`), and fxr gets a ticket to serve it and add it to its picker.

### 2.1 — The face and a switch — ✅ built 2026-12-14: off computes JetBrains Mono, `data-mono="tg-rot-mono"` computes TG Rot Mono, the face loads; gates clean; render failures only on the chess pages being rebuilt
- Mono export as read 2026-12-14: `web/tg-rot-mono/TGRotMonoVF.woff2` 2026-12-12 `bda905155fd0`, `TGRotMonoItalicVF.woff2` 2026-12-12 `fcbcf8627581`; add both rows to the Font files table.
- Add `@font-face` "TG Rot Mono" (roman and italic VF, woff2) beside JetBrains, copy the two woff2 into `public/fonts/tg-typefaces/`, and add one switch: `:root[data-mono="tg-rot-mono"]` sets `--kol-font-family-mono` to TG Rot Mono. Without the attribute nothing changes.
- **Acceptance:** with the attribute, every element using the mono token computes "TG Rot Mono"; without it, "JetBrains Mono"; R4 accepts both faces; 0 other changes in `pnpm validate:render`.

## W3 — The demo

### 3.1 — Where he can see it — ✅ built 2026-12-14: the Mono row flips the face and survives a reload (`_local/trash/_media/screenshots/001-before-888/355`); `/foundations/mono` loads with 0 errors (`354`); Default light and dark in both monos, Style read back (`386` to `389`)
- A Mono row in the settings Rail every app already has (`HubSettingsRail`): JetBrains or TG Rot Mono, saved like the Style, stamping `data-mono`. So the swap shows in any app, Default above all, where the whole UI is mono.
- A showcase specimen page for TG Rot Mono: weights, italics, the UI sizes (`kol-mono-10` to `-14`), code in `CodeCell`, and the two monos side by side.
- **Acceptance:** the settings row flips the computed face across a live app and survives a reload; the specimen page loads with 0 errors; pictures of Default light and dark in both monos.

## W4 — TG Rot Mono becomes the mono — PARKED: his word on the swap

- His aim, 2026-12-14: *"brand new tg-rot-mono, which I see replacing jetbrains in the future"*. The swap is `--kol-font-family-mono`'s default changing to TG Rot Mono, JetBrains kept as the fallback and as a settings choice; every repo that serves fonts gets a ticket, kol-fxr first (its text layer picker and its `public/fonts/`).
- **Acceptance (when unparked):** every Style's mono computes TG Rot Mono with no attribute; `validate:render` R4 clean; tickets closed in the serving repos.

