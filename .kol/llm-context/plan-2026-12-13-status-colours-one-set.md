# Plan — Status colours, one set, and the theme cleaned

**Raised:** 2026-12-13, his question: *"do we have success error and warning colors that are the same in both themes?"* (no), then *"we retired minimal didnt we? and should they not just use the same set or?"*; Gruvbox, Figma, the CSS scan and comments in code added the same evening (*"agreed wrap alal this"*).
**Status:** W1 to W4 and W6 built and published 2026-12-13 (kol-theme 0.281.0, kol-component 0.443.0, kol-shell 0.164.0 and 17 packages a patch each); 5.1 built. 5.3 and the comments rule for `showcase/` and `apps/` moved to plan-2026-12-13-shadows-and-effects (its W0 and W5), 2026-12-13. Nothing open here.
**Shape:** W › phase › list.
**Laws carried:** `docs/documentation/01-foundations/02-color.md` defines colour, so it is edited in the same change. Nothing is deleted: removed blocks go to `_local/retired/` with a row in `docs/operations/01-release/04-retirements.md`. Publish at the end of each W, with the version listed in `02-shipped-packages.md`.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then Playwright reads the computed values and takes pictures of a status Tag, a toast and an error field in Default and Kolbox, light and dark, before and after.

## Where it stands

`--ui-success`, `--ui-warning`, `--ui-error` and `--ui-info` are set in 13 places across two files, and every one sets a different value:
- `packages/theme/kol-color.css`: Default dark `:root` (73 to 76), Default light (191 to 194), Kolbox light (278 to 281), Kolbox dark (324 to 327) and its system-follow mirror (390 to 393), Minimal light (466 to 469), Minimal dark (488 to 491) and its mirror (511 to 514).
- `packages/theme/kol-base-tokens.css`: `.dark` (172 to 175) and its system-follow mirror (214 to 217).
- Default's dark set (`#B91C1C`, `#15803D`) is deeper than its light set (`#DC2626`, `#16A34A`), the reverse of what a dark ground needs.

## W1 — One status set — ✅ built and published 2026-12-13

### 1.1 — The values — ruled 2026-12-13
- The Default light set for everything: `#16A34A` success, `#CA8A04` warning, `#DC2626` error, `#2563EB` info.
- Info joins the three, and Kolbox takes the same set: one set of four for every Style and mode (his *"update plan with yes"*).
- **Acceptance:** each chosen value has a contrast of at least 3:1 against the page ground in Default light, Default dark, Kolbox light and Kolbox dark (a script reads it).
- BUILT: `#CA8A04` failed the line (2.79 on Default light's `#fafafa`, 2.94 on white); warning is `#B88003`, the nearest amber that holds. Lowest of the set: info 3.12 on Kolbox dark. The rest as ruled.

### 1.2 — Set once, read everywhere
- The four tokens are set once in `kol-color.css` `:root`. Every other block, in both files, stops setting them.
- `--kol-status-danger` and `-muted` keep pointing at `--ui-error`.
- **Acceptance:** `getComputedStyle` gives the same four values on the showcase in all four Style and mode pairs; `grep` finds each token set in exactly one place in `packages/theme`.
- BUILT: Chrome reads `#16A34A #B88003 #DC2626 #2563EB` in Default, Kolbox and Folio, light and dark; each token is set once (`kol-color.css` `:root`). `02-color.md` § Status documents it; `pnpm extract:styles` rewritten.

### 1.3 — Publish
- kol-theme bumped with a changelog line (BREAKING in look: status colours change in dark and in Kolbox), `02-color.md` documents the one set.
- **Acceptance:** published; `02-shipped-packages.md` lists the version.

## W2 — Minimal out — ✅ built and published 2026-12-13

### 2.1 — The Minimal blocks retired
- Nothing in any repo sets `data-theme-variant="minimal"` (checked across `~/dev/projects` 2026-12-13). Its blocks in `kol-color.css` (447 to 515) move to `_local/retired/NNN-minimal-style/`, with a row in `04-retirements.md`.
- The AGENT-CONTEXT idea naming four themes is corrected to the Styles that are left.
- **Acceptance:** `grep -r minimal packages/theme` finds no selector; `pnpm validate` green; ships in the same kol-theme bump as 1.3.

## W3 — No Gruvbox in the system — ✅ built and published 2026-12-13

### 3.1 — The name out of the live tree
- The Kolbox paragraph in `docs/documentation/01-foundations/01-tokens.md` 140 describes Kolbox by its own values and loses the word. The theme comments that name it (`kol-color.css` 224, 282 to 283; `kol-components-organisms.css` 1604) are history notes W6 removes; whatever W6 keeps loses the word here. W1 already takes Kolbox's Gruvbox status hues out.
- History stays as written: session logs, plans, the phase log and its pages (`docs/operations/09-phase-log/`, their `page-sections.json` and `06-manifest-tree.md` rows), and `lobby/done/`. The folio fixture's dotfiles doc stays too; its gruvbox is a terminal theme, not KOL.
- **Acceptance:** `grep -ri gruvbox packages docs/documentation` finds nothing; `pnpm validate` green; ships in the same kol-theme bump as 1.3.

## W4 — No Figma as the UI's reference — ✅ built and published 2026-12-13

### 4.1 — Figma out of fxr's and the UI's comments and docs
- Where Figma is named as the source of a look or a measure ("Figma's selected fill", "Figma light's #0D99FF", "as Figma's 24 header buttons", "Figma's W, H and gap fields"), the line keeps the value and loses the name. About 250 lines in 82 files across `packages/*/src`, `packages/theme`, `docs/documentation` and `showcase/src` (2026-12-13 count); most are history notes in comments that W6 removes, so this phase does the docs and whatever comments W6 keeps.
- Stays: the KOL Figma library and everything about building it (`docs/documentation/06-research/05-figma-file-setup.md`, Code Connect files, file keys and node ids, the kol-figma tooling), changelogs and the history W3 keeps.
- The closed ticket `SelectionHeadSplitAndFigmaGaps` (2026-12-05) goes out whole: `lobby/done/SelectionHeadSplitAndFigmaGaps.md` and its rows in `lobby/INDEX.md` move to `_local/retired/NNN-ticket-selection-head-split/`. Every comment citing it loses the citation outright, never reworded (his *"just delete the ticket instead of wasting time correcting trash"*). kol-fxr's stub of it is kol-fxr's.
- Comments and docs only; no identifier in the code carries the word (checked 2026-12-13).
- **Acceptance:** the reference grep (`Figma's`, `Figma light`, `Figma dark`, `Figma UI`, `like Figma`, `from Figma`, `FigmaGaps`) finds nothing in `packages/*/src`, `packages/theme/*.css`, `docs/documentation` or `showcase/src` outside the kept files; `pnpm validate` green; ships in the same bumps as 1.3, with kol-component, kol-shell, kol-folio and kol-framework bumped for their comments.

## W5 — Dead and outdated CSS in kol-theme

No gate reads the theme for what nothing uses: 39 files, about 18,800 lines (2026-12-13). Minimal sat dead there unnoticed.

### 5.1 — The scan — ✅ built 2026-12-13
- A script in `scripts/` lists every class and every `--kol-*` and `--ui-*` property defined in `packages/theme/*.css` that no file reads, across this repo and every repo in `~/dev/projects` (built `node_modules` and `_local` excluded), and every `data-theme-variant` selector whose Style nothing sets.
- A class or property built from a template (`kol-icon-frame-${size}`, `--kol-size-${step}`) counts as read when its pattern matches.
- **Acceptance:** the script runs in under a minute and writes its list to `_local/tmp/NNN-theme-scan/`; it finds the Minimal blocks (the known dead case) before W2 moves them.
- BUILT: `scripts/scan-theme-unused.mjs`, 5 seconds over 9,644 files; run on the theme as it stood before W2 it names `data-theme-variant="minimal"`. Today: 620 hits, sorted in `_local/retired/413-notes-and-plan-drafts/240-theme-scan/sorted.md`: 324 dead (nothing in any repo uses them), 157 aliases that drop on their date, 139 ladder steps nothing draws yet; outdated comments none (W6 took the theme to 17).

### 5.2 — The read — checked 2026-12-13
- The first list (324 dead) was wrong for 49: Tailwind `@theme` scale tokens, tokens read as `bottom-(--x)` and tokens built as `--${token}-h`. The scan is corrected for all three.
- Sorted in `_local/retired/413-notes-and-plan-drafts/240-theme-scan/sorted.md`: 179 to retire (120 classes, 59 properties, nothing in any repo on the MBP uses them), 142 aliases that stay until their date, 146 ladder steps and utility state forms kept, 81 documented type roles kept (`.kol-md-*`, `.kol-reader-*`).
- His answer to the proposal (retire the 179, keep the rest): *"ok"*. Not checked: repos that exist only on the iMac.

### 5.3 — Out, and the gate kept — moved to plan-2026-12-13-shadows-and-effects W0
- The 179 move to `_local/retired/` with a row in `04-retirements.md`; the retirements gate's class baseline is rewritten in the same change (`validate-retirements.mjs --write-classes`).
- The scan becomes `validate:theme-unused`, with the aliases, ladder steps and type roles as named kept sets.
- **Acceptance:** the gate is clean; `pnpm validate` green; kol-theme published.

## W6 — Comments out of the code — ✅ built and published 2026-12-13

The rule is written and still a draft: `docs/operations/11-development-rules/01-no-comments.md` (2026-11-20), five allowed kinds, the rest removed; its rollout (`03-rollout.md`) phase 3, "Comments out", never started. His reason, again 2026-12-13: agents read the exceptions and reasoning in comments and copy them, which is where much ill-written code comes from.

### 6.1 — The two open calls — ruled 2026-12-13
- Section banners (the `=====`, `─────` and `-----` blocks, 121 in `packages/theme`) go: they are banners, not allowed (his *"agreed"*).
- Ponytail's `ponytail:` shortcut comment gives way to the no-comments rule in this repo; a shortcut is reported to him, never written into a file.
- `03-rollout.md`'s open calls are closed with these two.

### 6.2 — The count
- A script counts comment lines per package (`packages/*/src`, `packages/theme/*.css`, `scripts/`) and sorts each into one of the five allowed kinds or a not-allowed kind, writing the list to `_local/tmp/NNN-comment-count/`.
- **Acceptance:** every comment line in the packages is counted and carries a kind; the totals per package are written into this plan.

### 6.3 — Out, package by package
- Not-allowed comments are removed; a comment guarding a constraint ("do not change", "keep in step with") becomes a check first. Any code an excuse comment sat on is listed as open work, never left with the excuse gone and the shortcut kept silently.
- kol-theme first (it holds the most, and W3 and W4 read what is left), then kol-component, kol-shell and the rest.
- **Acceptance:** 0 comments outside the allowed kinds per package, counted before and after; `pnpm validate` green; Playwright pictures of the showcase in Default and Kolbox unchanged, before and after.
- BUILT: 6,893 comments out, 7,984 to 1,091 (component 3101 to 589, theme 1581 to 17, scripts 660 to 88, shell 468 to 108, hardware 449 to 112, folio 393 to 6; the rest in `docs/operations/11-development-rules/03-rollout.md`). In place of the pictures, every changed file was parsed before and after and its code compared: identical. Three faults the comments had hidden were fixed: TabsRow's docstring sat above TabsTrack, RailHint still took `variant`, SearchInput's bare glyph inked `text-meta`. Gate markers (`title-ok:` and the like) are an allowed kind. The mirror guards became `validate:mirrors`.

### 6.4 — The rule in force
- The count becomes a `validate:comments` gate, so a new comment outside the allowed kinds fails with what to do instead.
- `01-no-comments.md` moves from draft to in force, and `03-rollout.md` marks phase 3 done.
- **Acceptance:** the gate is clean; a planted narration comment fails it; every package touched is published with a changelog line, listed in `02-shipped-packages.md`.
- BUILT: `validate:comments` and `validate:mirrors` in `pnpm validate` (48 gates, clean); `01-no-comments.md` in force for `packages/` and `scripts/`. Not yet covered: `showcase/` and `apps/`.
