# Plan — Figma library catch-up: variables, masters, screens

**Raised:** 2026-12-15, the user: *"lets talk about the figma file, whats owed there to bring it to where it should be?"*, then *"wrap to /p"*. Owed list from `session-log/2026-12-09-figma-media-folio-workshop.md`, `plan-2026-12-09-figma-media-folio-workshop.md` (its "Not done" log) and AGENT-CONTEXT's Later list.
**Status:** DRAFT — 2026-12-15. Nothing built.
**Shape:** W › phase › list.
**Laws carried:** the library is ❖ library--kol-ds-ui (`n48kE2bJtrFjl7wxst30xH`); every Figma write goes through kol-figma-agent with `/kol-figma` loaded; page setup is `~/.claude/skills/kol-figma/PAGE-SETUP.md` only (ARCHITECTURE §9); measure the live code, never draw by eye; screens are grabbed from `fxr--kol` (`uaSKxmR49yOgWg9c3fTwpi`) and corrected against the code (2026-12-09 ruling); fxr is the first reference for any Kolbox screen (§12); Kolbox is only the Chassis' Style; nothing is deleted in Figma, it goes to `_stash` or `_trash`; the audit and any wide check run last, on his yes (§11).
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## W1 — Variables

### 1.1 — The gap, read only
- Diff every `--kol-*` value in kol-theme 0.288.0 against the library's variable collections, light and dark, both Styles.
- Write the diff to `_local/tmp/NNN-figma-variable-diff/diff.md`; nothing in Figma changes.
- **Acceptance:** the diff file exists and lists, per collection, the count of variables that match, differ, are missing in Figma and exist only in Figma.

### 1.2 — Sync the variables
- Set every differing and missing variable from 1.1 to the code's value: Kolbox light's whites, the single status set, the tone renames, the size heights 22, 24, 32 and 40.
- A Figma-only variable is listed for his ruling, never removed.
- **Acceptance:** a rerun of the 1.1 diff reports 0 differ and 0 missing.

## W2 — Masters

### 2.1 — Which masters changed
- List the components whose source or CSS changed between kol-component 0.409.0 / kol-theme 0.256.0 and 0.450.0 / 0.288.0, and match each to its library master.
- **Acceptance:** a list in `_local/tmp/` with every changed component named and either a master node id or "no master".

### 2.2 — Rebuild the changed masters
- Re-measure each master from 2.1 against the live code and update it in place, keeping its key so instances follow. The Chassis parts, search, Menu, Dropdown and AccountMenu come first.
- **Acceptance:** every master on the 2.1 list carries the code's heights, paddings and variable bindings, with 0 unbound fills or strokes.

### 2.3 — Missing masters the screens need
- Build a Get info master (for v03) and turn MediaLibrary/tags `1074:3674` from loose text into a master (for h03).
- **Acceptance:** both exist as published masters with node ids written in this plan.

## W3 — Screens

### 3.1 — Media page, the empty states
- Build e09, w01, v03, h02 and h03, and the h01, h02 and hub phones.
- **Acceptance:** 0 empty doc frames on the Media page and 0 overlaps.

### 3.2 — Folio page
- Build the f12 landing and correct the 45 of 122 ink colours the 12-09 comparison found wrong.
- **Acceptance:** f12 exists; a rerun of the 12-09 ink comparison reports 0 wrong.

### 3.3 — Gap map's icons frame
- Every tile's KOL side in kol-float--style (`XY6adCImPaxDuHDO6OdUw9`, node 51:2365) becomes a linked library instance; the loose copy is hidden, not deleted.
- **Acceptance:** 0 tiles whose KOL side is not a library instance.

## W4 — The parked library round — TALK
- Quick Look by media kind, with the float switch gone.
- The `fg-inverse` and `oq-inverse` scales, 01 to 96.
- PlaybackBar's buttons on the media player's plain tone.
- The side rail as both options, and a fixed float option.
- His "Figma talk" park of 2026-12-13 is opened here.
