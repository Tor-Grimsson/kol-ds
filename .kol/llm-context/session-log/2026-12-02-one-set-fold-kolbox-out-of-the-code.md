# Session: One component set, the kolbox and folio branches folded out of the code

**Date:** 2026-11-29 to 2026-12-02
**Agent:** Claude (Fable 5.2), builds by kol-build-agent on Opus
**Summary:** `plan-2026-11-29-one-set-fold.md` built in full, W1 to W6: no component asks which theme it is in, kolbox is values only, the theme word is out of the names. Five kol-fxr tickets built alongside.

## Changes Made

- About 60 parts in kol-component and kol-shell lost their `variant === 'kolbox'|'folio'` paths; `grep -rcE "variant === ['\"](kolbox|folio)['\"]" packages/*/src` sums to 0. The looks are neutral properties, kolbox's set under `[data-theme-variant="kolbox"]`.
- One Menu (the default engine plus kolbox's groups, check, shortcut, flyouts, typeahead). `PanelShell`, `InTooltip`, `useFieldCommit`, `FileTable`, `IconGlyph` are new names; the old ones are aliases.
- W6: `--kol-kolbox-*` became `--kol-ui-*` or existing tokens, `--kol-folio-*` became `--kol-reader-*`, `data-kolbox-*` became plain attributes. Every old name works until 2026-12-29; old to new in `_tmp/2026-11-29-one-set-fold/w6-renames.md`.
- Folio's own pieces (bare aside, toolbar row, book table, cover card, section head, library rows) now live in apps/folio.
- Published, final: kol-theme 0.240.0, kol-component 0.394.0, kol-shell 0.137.0, kol-icons 0.75.0.
- Tickets closed: FolderSolidIcon, KolboxPromptFieldText, TooltipUnderOpenLayer, FigmaFileSetupFxrKol. LibraryKolboxBehindCode is built in the library and waits on his publish click.
- Removed code and selectors, pre-change copies and shots: `_tmp/2026-11-29-one-set-fold/`.

## Current State

### Working
- Every preview measured the same before and after, default and kolbox themes, light and dark.
- kol-fxr is the only outside consumer of the theme words and keeps working on the aliases.

### Known Issues
- For his review, all in the plan: the plain names picked (`docked`, `rail`, `dock`, `track`, `icons`, `list`, `layers`, `toolbar`, `phone`, `joined`, `readonly`, `compact`, `search`, `corners`, `panel`, `swatches`), the `ui` and `reader` family words, AppFloatNav at six variants against the 2026-10-30 ruling of four.
- Dropdown, CommandOverlay, TreeRow and EditorShell keep two builds each, picked by a plain prop.
- kol-theme still sets the kolbox Input lead to 16 wide; kol-fxr overrides it for "Loop /".
- Gates that failed before this arc still fail (retirements R1/R3/R4, chrome, variants, props, frontmatter, taxonomy); `validate:previews` has no browser on this machine.

## Next Steps
1. His publish of `❖ library--kol-ds-ui`, then close LibraryKolboxBehindCode.
2. Drop the aliases after 2026-12-29.
3. `plan-2026-11-29-kolbox-in-the-library.md` is unblocked (the library synced once to the folded code); parked until he picks it up.
