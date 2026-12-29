# Plan — Figma library catch-up: variables, masters, screens

**Raised:** 2026-12-15, the user: *"lets talk about the figma file, whats owed there to bring it to where it should be?"*, then *"wrap to /p"*. Owed list from `session-log/2026-12-09-figma-media-folio-workshop.md`, `plan-2026-12-09-figma-media-folio-workshop.md` (its "Not done" log) and AGENT-CONTEXT's Later list.
**Status:** W1 built — 2026-12-15, library not yet published (his). Open: 2.2 onward. TG Rot Mono uploaded and bound 2026-12-15.
**Shape:** W › phase › list.
**Laws carried:** the library is ❖ library--kol-ds-ui (`n48kE2bJtrFjl7wxst30xH`); every Figma write goes through kol-figma-agent with `/kol-figma` loaded; page setup is `~/.claude/skills/kol-figma/PAGE-SETUP.md` only (ARCHITECTURE §9); measure the live code, never draw by eye; screens are grabbed from `fxr--kol` (`uaSKxmR49yOgWg9c3fTwpi`) and corrected against the code (2026-12-09 ruling); fxr is the first reference for any Kolbox screen (§12); Kolbox is only the Chassis' Style; nothing is deleted in Figma, it goes to `_stash` or `_trash`; the audit and any wide check run last, on his yes (§11).
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## W1 — Variables

### 1.1 — The gap, read only — ✅ built 2026-12-15
- Diff every `--kol-*` value in kol-theme 0.288.0 against the library's variable collections, light and dark, both Styles.
- Write the diff to `_local/retired/412-figma-work/264-figma-variable-diff/diff.md`, its rerun scripts in `scripts/` beside it; nothing in Figma changes.
- **Acceptance:** the diff file exists and lists, per collection, the count of variables that match, differ, are missing in Figma and exist only in Figma.
- Result: `kol-color` differs by 95 / 96 / 114 / 41 (Light, Dark, Kolbox light, Kolbox dark), with 399 missing and 160 only-in-Figma in every mode; typography 4 differ, base tokens 1 (`ctl/sm` 26 in Figma, 24 in code). 657 component-scoped vars and 13 formula variables could not be compared.

### 1.2 — Sync the differing values — ✅ built 2026-12-15
- Set every variable in the 1.1 diff's differ rows to the code's value, in every mode of every collection.
- **Acceptance:** a rerun of the 1.1 diff reports 0 differ.
- Result: 222 mode values set (85 aliases, 137 literals), nothing created, renamed, removed or published. Rerun `_local/retired/412-figma-work/264-figma-variable-diff/diff-after-1.2.md`: 127 rows left, every one skipped on purpose and carried into 1.3. `ctl/sm` is now an alias to `ctl/24`. Accent is blue in the default Style, Kolbox light is black and white, and every master bound to these looks different until he publishes.

### 1.3 — Make Figma's variables the code's — ✅ built 2026-12-15
- Rename: a Figma variable that is a code setting under another name (`button/…` for `btn-…`, and the like) takes the code's name and value.
- Add: the `absolute` ladders (`fg-absolute`, `oq-absolute` and their inverse twins). The four retired inverse ladders are not added (retired 2026-12-03).
- Stash: what is left in Figma with no code twin moves to `_stash`, nothing deleted.
- Fonts: Narrow, Compact and Tight are TG Rot Variable at a fixed width in code, so their variables point at TG Rot Variable's matching width style in Figma. His part: TG Rot Mono uploaded to Figma, if it is not there; `font/mono` syncs after.
- **Acceptance:** a rerun of the diff shows 0 renamed pairs left, the absolute ladders present, and 0 Figma variables outside `_stash` with no code twin.
- Result: 12 renamed or given the code's name, 64 added (the four absolute ladders, 16 stops each), 278 moved to `_stash` (bindings kept; doubtful pairs listed in `_local/retired/412-figma-work/264-figma-variable-diff/renames-1.3.md`). Compact's styles now SemiExpanded (112.6, as the code), Narrow SemiCondensed (87.4), Tight Bold Condensed (64 needs the width axis on the layer). `font/mono` stays JetBrains Mono until TG Rot Mono is uploaded. Rerun `diff-after-1.3.md`: 0 / 64 of 64 / 0.

## W2 — Masters

### 2.1 — Which masters changed — ✅ built 2026-12-15
- List the components whose source or CSS changed between kol-component 0.409.0 / kol-theme 0.256.0 and 0.450.0 / 0.288.0, and match each to its library master.
- **Acceptance:** a list in `_local/tmp/` with every changed component named and either a master node id or "no master".
- Result: `_local/retired/412-figma-work/265-figma-changed-masters/list.md`. 305 changed, 152 with a master, 153 without; the biggest are CommandOverlay `2930:12204`, Button `8:32`, Dropdown `9:63`, SearchInput, Input, Menu and Textarea. Masters whose component left the code: ToolPalette, PanelsMenu, ReadingActions, Section, WorkspaceSwitcher, AssetRow, CoverTile, FoldedHead, LinkCard, NoteCard, PositionBlock. `font/mono` now TG Rot Mono Variable.

### 2.1b — Retire the masters the code dropped — ✅ built 2026-12-15
- The eleven masters above move to `_stash`, nothing deleted.
- **Acceptance:** 0 of the eleven outside `_stash`.

### 2.2a — Masters off the stashed variables — ✅ built 2026-12-15
- Result: 0 masters and 0 text styles bind `_stash/…` (278 before); variables the code has were added; the specimen and mode-switch variables came back out of `_stash` because masters use them. Log: `_local/retired/412-figma-work/265-figma-changed-masters/rebind-2.2a.md`. Left as is: the tone/border-w modes against the code's button borders; 48 serif text styles bind no family (the code has no serif token).
- Every master still bound to a `_stash/…` variable from 1.3 is rebound to the code variable the master's part reads today; where Figma has no such variable, it is added with the code's values (as `ui/selected-ink` was).
- **Acceptance:** 0 bindings to `_stash/…` variables on any master.

### 2.2 — Rebuild the changed masters — ✅ built 2026-12-15
- Result: every work row in progress-2.2.md is rebuilt from the code (0 left); PopoverPanel and PopoverLayer keep shadow/float until his menu-shadow ruling, MediaLibrary/tags moves to 2.3.
- Re-measure each master from 2.1 against the live code and update it in place, keeping its key so instances follow. The Chassis parts, search, Menu, Dropdown and AccountMenu come first.
- **Acceptance:** every master on the 2.1 list carries the code's heights, paddings and variable bindings, with 0 unbound fills or strokes.
- Progress: `_local/retired/412-figma-work/265-figma-changed-masters/progress-2.2.md`, current after every run. Sorted 2026-12-15: 45 rows need nothing, 115 work (31 built, 84 left), 7 waited on the browse plan, which is now built. CommandOverlay is one form (the ungrouped one in `_trash`); MenuRow has its check-in-front form with Menu's 24 inset. 58 older MenuRow variants keep label text the `label` property does not drive: left as is, wiring it would change instances' text. Run 5: about 290 paints rebound to role variables, the Browse section built (BrowseControls, BrowseBar, BrowserTopBar), Folio's row and top bar instances moved onto them; about 50 work rows left. Open for him: the swapped Folio top bars' breadcrumb text is unchecked; the file has no menu-shadow effect style.
- Rulings: chevrons stay 12 (law 9) where the code draws 14 and 10. A variable or a form the code has and Figma lacks is built, MenuRow's check-in-front form with Menu's 24 label inset included. CommandOverlay's `grouped=false` goes to `_trash`, its instances moved to the grouped form: the code has no such form.
- Order for the rest: first every row is sorted by reading, `nothing to change` or `work` with the values that differ; then the `work` rows are rebuilt. The masters plan-2026-12-15-browse-alignment changes (CatalogHome, CatalogSearch, CatalogLibrary, FolioShelf, FolioBrowser, FileTable, ContentCard, FolderCard) and AppLanding wait for that code.
- The code's sm Textarea field spills out of its 24 box: a code bug, its own fix.

### 2.3 — Missing masters the screens need — ✅ built 2026-12-15
- Result: Get info is `MediaLibrary/get-info` 3466:24895 (a QuickLookFrame with the code's InfoBody, read-only: no Combobox master for Add a tag); MediaLibrary/tags 1074:3674 is a master of 7 SettingsRows with Rename and Remove. Not yet published (his click).
- Build a Get info master (for v03) and turn MediaLibrary/tags `1074:3674` from loose text into a master (for h03).
- **Acceptance:** both exist as published masters with node ids written in this plan.

## W3 — Screens

### 3.1 — Media page, the empty states — ✅ built 2026-12-15
- Result: e09, w01, v03, h02, h03 and the phones built; 0 empty doc frames, 0 overlaps (three short Specimens made to hug, sections refit). Phone rows now 44 as the code (2026-12-16): kol-design-tokens Phone mode 3513:0 sets ctl/default to 44 on the four e07 and h02 phones; Dropdown master's Button min height binds ctl/default.
- Build e09, w01, v03, h02 and h03, and the h01, h02 and hub phones.
- **Acceptance:** 0 empty doc frames on the Media page and 0 overlaps.

### 3.2 — Folio page — ✅ built 2026-12-16
- Result 2026-12-16: f01 rebuilt against today's code (desktop 3391:25337 and 3391:26666, phones 3391:27995 and 3391:28970 with new HomeRail and BrowserTopBar instances); the ink rerun reports 0 wrong on all four frames (156, 156, 63, 63 rows; the Jacket left out).
- Result 2026-12-15: f12 built (section 3478:13302, screens 3478:13487, 13602, 13714, 13826). The ink rerun still reports 79 of 126 wrong: f01 needs a rebuild against today's code.
- Build the f12 landing and correct the 45 of 122 ink colours the 12-09 comparison found wrong.
- **Acceptance:** f12 exists; a rerun of the 12-09 ink comparison reports 0 wrong.

### 3.3 — Gap map's icons frame — ✅ built 2026-12-15
- Result: 13 tiles swapped to KOL masters, Notes tile's loose frame hidden and a notebook-pen instance added; 0 of 104 tiles without a library instance.
- Every tile's KOL side in kol-float--style (`XY6adCImPaxDuHDO6OdUw9`, node 51:2365) becomes a linked library instance; the loose copy is hidden, not deleted.
- **Acceptance:** 0 tiles whose KOL side is not a library instance.

## W4 — The parked library round

Ruled 2026-12-15: built from the code like the masters, no TALK. The inverse scales are out (he dropped the inverse ladder); the 2026-12-13 "Figma talk" park is closed (nothing recorded, his word).

### 4.1 — Quick Look by media kind — ✅ built 2026-12-15
- Result: QuickLookFrame 584:20281 holds every kind the code draws (image, video, audio, pdf, markdown, text, code, new other 3483:13289); no float property; description rewritten.
- One master per media kind, as the code draws it; the float switch is gone.

### 4.2 — PlaybackBar on the player's plain tone — ✅ built 2026-12-15
- Result: PlaybackBar 3324:10781 buttons are ghost, the code's plain tone; skip glyphs moved off retired masters to seek-back-15 and seek-forward-15; docked=false clips. Icons now 20, as the code (2026-12-16).
- PlaybackBar's buttons take the media player's plain tone, from the code.

### 4.3 — The side rail's options — ✅ built 2026-12-15
- Result: section Side rail 3485:16920 on Organisms: LeftRail 3485:27178 (float=false docked Rail with RailHeader and editor sections, float=true floating pieces) and RailPill 3485:27237 (pill plus a children slot). LabeledControlSection editor variants got their label and items slots back.
- The side rail as both options and the fixed float option, as the code has them.

## PARKED

- The showcase's 651 components: a separate talk, after this plan is done (his word, 2026-12-15).
