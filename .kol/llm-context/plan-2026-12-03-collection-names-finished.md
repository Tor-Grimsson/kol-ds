# Plan — collection names, finished

**Raised:** 2026-12-03, his message with a picture of the library's Collections list (14 rows: `icon`, `kbd`, `kol-base-tokens`, `kol-brand-color`, `kol-color`, `kol-design-tokens`, `kol-typography`, `kol-typography-breakpoint`, `kol-typography-weight`, `opacity`, `radius`, `size`, `table`, `tone`). Points verbatim: P1 "weird? did you just give up half way through?" P2 "on the naming conventnion I mean?" P3 "you see this as a problem right?" P4 "plan a fix dont talk to me".
**Status:** BUILT 2026-12-03 (W1.1, W2.1, W2.2). 2.3 is his.
**Shape:** W › phase › list.
**Laws carried:** a collection is named after the CSS file that defines its tokens (W6 of `plan-2026-12-03-file-and-folder-solid.md`); code wins over Figma; one Figma agent at a time, in the background; one check at the end; no new audit checks; `variant` is the only word; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## The cause

The rule was written with an exception in it ("`tone` and `icon` keep their names unless he names them") and the removal of the old collections was written as his step. So the list he opens shows three kinds of name at once: seven that follow the rule, two that were excused from it, and five that should not be there. The fix is to take the exception out of the rule and to finish the removal, not to rename two rows.

## W1 — Every collection follows the one rule

### 1.1 — `tone` and `icon` take the name of their CSS file (P2)

- The tone tokens (`--kol-tone-*`) are defined in `packages/theme/kol-components-molecules.css`; the icon tokens (`--kol-icon-*`) in `packages/theme/kol-components-atoms.css`.
- `tone` becomes `kol-components-molecules` and `icon` becomes `kol-components-atoms`, renamed in place so every binding and mode holds.
- Before the rename, each variable in the two collections is checked against its file: one that is defined in another token file moves to that file's collection instead of being carried along under the wrong name.
- The rule's sentence in `docs/operations/10-figma/` (the page that carries the collection rule) loses its exception, and the acceptance script from W6 loses its "but `tone` and `icon`" clause.
- Acceptance: the script lists every collection title and finds each one as a file name in `packages/theme` or `packages/framework` (0 exceptions); every variable's web syntax names a token defined in that file (0 misses, Figma-only font mechanics as before); bound-node counts for the two collections are the same before and after the rename.

## W2 — The old collections are gone

### 2.1 — Nothing is bound to the old five (P1)

- `opacity` (19), `radius` (20), `size` (75), `kbd` (4) and `table` (2) were rebuilt inside the `kol-*` collections. One read over the whole file counts nodes, styles and variable aliases still bound to any variable in the five.
- Each binding found is moved to the matching `kol-*` variable (same token, same value in every mode). `Kbd` `size` and `Table` `compact` are already properties; any leftover mode setting on a frame is cleared.
- Acceptance: 0 nodes, 0 styles and 0 aliases bound to a variable in the five collections (script count over all pages).

### 2.2 — The five are removed (P1)

- With 2.1 at 0, the five collections are removed by the agent. The library then has 9 collections, every one named after its file.
- Acceptance: the Collections list has exactly 9 rows, all starting `kol-`; a screenshot of every chapter's first page before and after shows no change (0 changed pages by eye, one look); the kol-figma audit reports 0 missing variables.

### 2.3 — One publish of the library

- His step, once: publish the library with W4 of the earlier plan and this one together.
- Acceptance: the publish dialog lists no removed variable that a published component still uses.
