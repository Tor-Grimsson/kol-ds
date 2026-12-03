# Plan — After the fold: the showcase and the library catch up

**Raised:** 2026-12-02, him. Points verbatim: P1 *"so we have work in figma and code?"*; P2 *"ok /p wrap to plan both"*. Follows `plan-2026-11-29-one-set-fold.md` (all six Ws closed and published).
**Status:** W1 and 2.1 built 2026-12-02, full build green. Library cleaned to a 0 audit on every page and LibraryWebsiteMetricsBehindCode built 2026-12-03. Open: his library publish, then close LibraryKolboxBehindCode and LibraryWebsiteMetricsBehindCode.
**Shape:** W › phase › list.
**Laws carried:** one set of components, a theme is values only (ARCHITECTURE §8). Kolbox is a theme, never a part name. Code wins over Figma; the library is a view of code. Nothing is deleted: code goes to `_tmp/2026-12-02-after-the-fold/`, Figma to `_trash` with a `_` name. Code builds go to kol-build-agent, Figma work to kol-figma-agent, one check at the end of each run. W1 and W2 touch nothing in common and run side by side.
**How a phase closes:** measurable acceptance line first, the gate covering the change green, then Playwright on the showcase (W1) or a script count in the library (W2), looked at by me.
**Time:** W1 one kol-build-agent run, about 40 minutes. W2 one kol-figma-agent run, about 20 minutes. Then his library publish.

---

## W1 — The showcase (code)

### 1.1 — Dead theme words in the previews and docs (P1) — ✅ built 2026-12-02 (40 files; tabs that showed a real prop renamed to it, for his review; originals in `_tmp/2026-12-02-after-the-fold/showcase-before/`)
- Cause: the fold made `variant="kolbox"` and `variant="folio"` do nothing, but 35 files in `showcase/src` still write them, 94 times (26 previews, 9 `.mdx` docs). They render, and they teach the wrong API.
- Remove each use. Where a preview existed only to show the kolbox look, it shows the same component once; the look comes from the theme switch (1.2).
- **Acceptance:** `grep -rcE "(^|[^-])variant=[\"'{]+(kolbox|folio)" showcase/src | awk -F: '{s+=$2} END {print s}'` returns 0; every touched preview renders with 0 console errors.

### 1.2 — A theme switch on the preview box (P1) — ✅ built 2026-12-02 (Theme column, Default and Kolbox, in the preview toolbar dropdown, `showcase/src/lib/PreviewCard.jsx`; preview `--kol-btn-h` 24px in kolbox, chrome unchanged, 0 errors)
- Cause: the old kolbox variant tabs on the preview box picked a variant, which no longer exists. A theme is picked by `data-theme-variant` on a wrapper.
- The preview box gets a default/kolbox switch that sets `data-theme-variant` on the preview only, never the whole page. It replaces the old kolbox variant tabs.
- **Acceptance:** on `/components/button`, `/components/dropdown` and `/components/tooltip`, switching to kolbox changes the preview's computed `--kol-btn-h` (or the part's own property) and leaves the page chrome's unchanged; light and dark; 0 console errors.

## W2 — The library's variable names (Figma)

### 2.1 — The 11 `kolbox-*` collections take the code's names (P1) — ✅ built 2026-12-02 (11 collections + 31 `kolbox/*` variables in theme, size, radius renamed in place; 0 names with kolbox; 771 bound nodes after; theme modes "kolbox dark/light" keep their names)
- Cause: W6 of the fold renamed `--kol-kolbox-*` to plain names (`--kol-ui-*`, `--kol-rail-docked-*`, `--kol-field-pair-*`, `data-menu-panel` and so on; old to new in `_tmp/2026-11-29-one-set-fold/w6-renames.md`). The library still has `kolbox-tabs`, `kolbox-tree`, `kolbox-row`, `kolbox-menu`, `kolbox-rail`, `kolbox-avatar`, `kolbox-dock`, `kolbox-mobile-tab`, `kolbox-mobile-button`, `kolbox-mobile-menu-item` and `kolbox label` (43 variables).
- Each collection and variable is renamed to the code's new name, or its variables fold into the existing collection the code moved them to. Renamed in place, never recreated, so every binding stays.
- **Acceptance:** 0 local collections or variables whose name contains `kolbox`; the count of nodes bound to these 43 variables is the same before and after; 0 broken variable references.

### 2.2 — His steps
- Delete the empty pages `↳ Studio`, `↳ Catalog` and `↳ Hubs` (deleting a page is GUI only).
- Publish `❖ library--kol-ds-ui`. That publish also closes LibraryKolboxBehindCode (`~/.dotfiles/bin/lobby-close LibraryKolboxBehindCode library -m "..."`).
