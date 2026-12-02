# Plan — Kolbox in the library: see it, then fold it

**Raised:** 2026-11-29, him. Points verbatim: P1 *"should we not syn kol-ds-ui figma file now? so we can visualise the whole 'kolbox fiasko'?"*; P2, on the mode picker with 11 `kolbox-*` collections, *"this is so messy"*.
**Status:** PARKED 2026-11-29, nothing built. His word: *"figma doesnt really matter does it, its more about the code agreeing?"*. The code folds first (`plan-2026-11-29-one-set-fold.md`); the library is synced once to the result.
**Shape:** W › phase › list.
**Laws carried:** one set of components, a theme is values only (ARCHITECTURE §8). Code wins over Figma. Kolbox is a theme, never a part name. Show the gap, never fill it with something else. Copy the code, never choose. New work gets its own page or section. Nothing is deleted: `_trash` or `_stash` with the `_` prefix. One Figma agent at a time, one check at the end. All Figma work goes to kol-figma-agent in the background.
**How a phase closes:** measurable acceptance line first, then one script read of the file against it and one screenshot I look at myself.
**Time:** W1 is one read-only agent run, about 40 minutes. W2 is one agent run, about 1.5 hours. W3 waits on his rulings and is not sized yet.

**What is already measured (code, `_tmp/2026-11-27-theme-audit/audit.md`):** 62 kolbox branches in 50 kol-component files and 6 kol-shell files. 19 change values only, 28 change the markup, 15 do both. By family: Fields, Buttons, Menus and dropdowns, Overlays and modals, Rails and shell, Tables and lists, Content, Editor only. The theme has 34 `--kol-kolbox-*` properties and 270 selectors naming the look.

**What is not measured:** the library's side. Which of those 62 the library draws, as what (a variant, a separate master, nothing), and what the 11 `kolbox-*` variable collections hold.

**The call this plan makes:** yes to seeing it in the library, no to first drawing all 62 branches as masters. §8 says those branches are folding into one set, so a full sync now would be drawn once and redrawn after the fold. So: measure, show the state as it is on one page with the gaps labelled, rule, then sync once to the folded result.

---

## W1 — Measure the library against the code

### 1.1 — The drift table, read-only (P1, P2)
- For each of the audit's 62 kolbox rows: does the library have it, on which page, as a variant in a shared set, a separate master or not at all, and do its variant values match the code's props.
- For each of the 11 `kolbox-*` collections (label, avatar, dock, menu, mobile-button, mobile-menu-item, mobile-tab, rail, row, tabs, tree) and the `theme` collection: modes, variable count, bound-node count, and which `--kol-kolbox-*` property each variable stands for, or none.
- Output: `_tmp/2026-11-29-kolbox-library/drift.md`. No Figma writes. This replaces phase 4.1 of `plan-2026-11-29-figma-files.md`.
- **Acceptance:** the table has 62 component rows, each with one of four states (in step, drawn but different, missing in the library, in the library but not in code), and one row per collection with its three counts.

---

## W2 — One page that shows it

### 2.1 — `↳ Kolbox` in the library (P1)
- A new page under ➤ Collection. One section per audit family, in the audit's order. Each row is one component: the default instance on the left, the kolbox instance on the right, same props.
- Where the library has no kolbox drawing, the right side is an empty slot the size of the default with a red FLAG reading what the code does there, from the audit's "What differs" column. Nothing is drawn to fill it.
- Each row carries one tag from the audit: values, markup or mixed. That is the picture of the fiasco: how much is a real second component and how much is only numbers.
- **Acceptance:** 62 rows, each with a default instance and either a kolbox instance or a FLAG; the count of FLAGs equals the drift table's "missing in the library" count; 0 detached instances; 0 new masters created.

---

## W3 — Fold, then sync once — TALK

His rulings, family by family, on the page from W2. Nothing here is decided.

### 3.1 — Values rows become the theme (P2)
- The 19 values-only rows: their numbers and colours move into one kolbox mode of the `theme` collection, matching the `--kol-kolbox-*` properties. The 11 `kolbox-*` collections empty out and go.
- **Acceptance:** the mode picker lists 0 collections whose name starts with `kolbox`; every former kolbox variant in these 19 rows renders the same pixels from the default master under the kolbox mode.

### 3.2 — Markup rows are ruled one by one
- The 28 markup and 15 mixed rows: for each, adopt for everyone, keep as a real variant under a plain name, or drop. The audit already carries a suggestion per row. Code changes first, then the library follows.
- **Acceptance:** `grep -rcE "variant === ['\"]kolbox['\"]" packages/*/src` returns 0, and the library has 0 variant values named kolbox.
