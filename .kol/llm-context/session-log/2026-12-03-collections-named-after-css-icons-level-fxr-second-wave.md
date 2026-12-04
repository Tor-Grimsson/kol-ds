# Session: Collections named after the CSS files, icons level, fxr second wave

**Date:** 2026-12-03
**Agent:** Grim (Claude Fable 5.2), build and Figma agents on Opus
**Summary:** Built `plan-2026-12-03-file-and-folder-solid.md` except W4.2 to 4.4; 17 more kol-fxr tickets built, published and closed.

## Changes Made

### Files Modified
- `.kol/llm-context/plan-2026-12-03-file-and-folder-solid.md` — the plan, W1 to W6, with a `Built 2026-12-03` section
- `scripts/import-figma-icons.mjs` — `--parity <export.txt>` mode; `scripts/import-figma-icons.check.mjs` is its self-check
- `docs/operations/10-figma/03-icon-work.md`, `04-icon-export.md` — the parity count runs with every icon change
- `packages/icons` — `file-solid`, cuts, tags, inventory; 0.76.0
- `packages/component`, `packages/theme` — the fxr tickets below
- `docs/operations/01-release/02-shipped-packages.md` — kol-theme 0.248.0, kol-component 0.404.0, kol-icons 0.76.0

### Features Added/Removed
- Library collections renamed in place after their CSS files: `kol-base-tokens`, `kol-brand-color`, `kol-design-tokens`, `kol-color` (groups `kol-color/`, `kol-opacity/`, `kol-opaque/`, `ab` inside), `kol-typography`, `kol-typography-weight`, `kol-typography-breakpoint`, plus `tone` and `icon`. No value changed.
- `Kbd` has a `size` property and `Table` a `compact` property in the library, in place of the `kbd` and `table` collections.
- 483 library color values compared with the code, 9 corrected.
- Iconset file equals the code; folder and file each carry a solid variant.
- fxr: Button `narrow`, CommandOverlay `size="md"`, MediaTile `aspect`, `nameWrap`, `nameInside`, OptionRow `leadingLabelled` and `height`, SwatchStack label props and `variant="square"`, TabsDocument `closeLabel`, `shrink`, `trailing`, Input `unitQuiet`, ToolRailSlot as a component with `filled`, `iconSize`, `variant="action"`, `join`, IconFrame `color` (new `neutral` palette key) and `size="3xs"`, AccountMenu, Breadcrumb and ButtonSplit changes.

## Current State

### Working
- All fxr tickets to date are published and closed. The lobby watch is armed.
- The library's variables follow the code's file layout; every layer is rebound.

### Known Issues
- W4.2 to 4.4 not built: the library lacks today's code changes (56 rows in `_tmp/2026-12-03-file-folder-solid/library-behind-code.md`). Three Figma agents at once used up the account's Figma calls; run them one at a time from `w4-brief.md`.
- Kolbox light `accent/secondary` differs from the code (156,74,30 against 173,80,56); the SiteHero overlay layer is not yet bound to `kol-color/site-hero/overlay`.
- `~/.claude/skills/kol-figma/LAW.md` rule 7 still says size changes are variable modes; an agent wrote it, and the new wording needs his approval.
- IconFrame `neutral` slate values are an agent's pick, for his review.

## Next Steps
1. W4.2 to 4.4 (goal item T8): atoms, then molecules A to M, then molecules O to Z and organisms, one Figma agent at a time.
2. His: remove the `opacity`, `radius`, `size`, `kbd` and `table` collections (0 bindings), publish the library.
3. His rulings: the law sentence (5.5), minimal and folio modes in `kol-color` (4.6), the icons in Figma that the code lacks (`parity.txt`).

## Amended — 2026-12-03

- W4 resumed, one Figma agent at a time. Atoms built (Avatar 20:48, IconToggle 78:235, IconFrame 78:166, Tag 9:140, Input 9:20, Button 8:32 with `role` renamed `variant`); SiteHero overlay bound. Kolbox light `accent/secondary` was already the code's value (156,74,30); the 173,80,56 in the earlier note was wrong.
- Molecules A to M built: ButtonSplit, CloseButton `variant=media`, MediaTile set 2906:8513, Menu `head`, new MenuTrigger 2909:7875, MenuHead 2910:7745, AccountMenu 2910:7878, Breadcrumb 2910:7794, ButtonGrip 2910:11127; new variables in `kol-color` and `radius/5`.
- Molecules O to Z and the organisms: the run was still working when this was written. Its brief also covers a look at the four atoms sets not yet screenshotted and the AccountMenu chip's Avatar showing "A".
- Not built, for his ruling: values that differ only in the kolbox theme as geometry or type (sizes, paddings, gaps, fonts on Button, Input, Breadcrumb, MenuTrigger, MenuHead, AccountMenu, Menu head); no variable switches them with the theme.
- Vercel: the three kol-ds deployments that were not live deleted on his word; one deployment is about 1 GB.
- W4 finished (13:52): molecules O to Z (OptionRow, SwatchStack, TabsRow `vertical`, new SliderStops 2919:8070, ToolRailSlot 2919:8189, TabsDocument 2921:8307), CommandOverlay as set 2930:12204 with the grouped build, new MediaViewer 2932:11626; Avatar's label now shows on every size. The goal is done. Library not yet published.
- Both library tickets closed on his word (kolbox masters no longer exist). Two leftover pictures moved from the lobby inbox to `_local/trash/`.
- `_tmp/` sort into `_local/` prepared (`_local/SORTED-draft.md`), procedure in dotfiles `docs/operations/systems/claude-harness/09-local-folder.md`.
