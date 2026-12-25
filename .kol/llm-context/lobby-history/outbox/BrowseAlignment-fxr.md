# BrowseAlignment-fxr → kol-fxr

**Filed:** 2026-12-15 → **kol-fxr**
**Entry:** `~/dev/projects/kol-fxr/lobby/done/BrowseAlignment-fxr.md`
**Ledger:** `~/dev/projects/kol-fxr/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` 2026-12-15

## Why it went there
plan-2026-12-15-browse-alignment shipped the browse row, the top bar and the theme toggle in kol-shell 0.170.0 and kol-folio 0.13.0; kol-fxr still draws its own or pins the old versions.

## What stays here
Nothing.


## ✅ RETURNED — 2026-12-15 · kol-shell@0.170.0

Bumped to kol-shell 0.170.0, kol-component 0.451.0, kol-theme 0.289.0 and kol-folio 0.13.0. Home hands CatalogHome its controls as data (Tags and Type as filters, the sort, Trash's own sort there, onView), so the Dropdowns are filled and the switch is the track; no fused={false} in pages/Home.jsx. Home and Library draw kol-shell's BrowserTopBar (49 high, measured); fxr's is in _local/retired/127-browse-alignment/. The rail head is useThemeAction() in place of the bell; the phone's Settings Mode row goes through kol-framework's useTheme (the window's Mode row was KOL's already). Measured: the rail toggle, the Mode row and a reload agree on light and dark. kolbox.css now sources BrowseControls, BrowserTopBar, SectionSplit, Carousel, IconToggle and FileTable for Tailwind. Docs: 02-home-and-library/01-home.md.

**Remainder here:** none
