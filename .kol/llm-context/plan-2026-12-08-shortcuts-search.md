# Plan — The shortcuts window is the search window

**Raised:** 2026-12-08, his review of folio's S sheet beside its ⌘K. Points verbatim: P1 "and shortcuts ? it should have the same look ?"; P2 "where is the search? shortcut also has a search?"; P3 "that is just incorrect, we have always had search in shortcut window. I think we need a plan to fold both items".
**Status:** BUILT — 1.1 and 2.1 built, 1.2 filed to kol-fxr (`ShortcutsSheetFromKol`), 2026-12-09. Nothing published.
**Shape:** W › phase › list.
**Laws carried:** one build per control (plan-2026-12-08-one-build-per-control); themes are values only (ARCHITECTURE 8); Tailwind first; never touch copy; nothing removed, the loser goes to `_local/retired/`; a catalog doc moves with its file; no publish.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## What is true today (read 2026-12-08)

- kol-fxr's S sheet has a search field since 2026-11-28 (his "didnt we have search available in shortcuts?", `kol-fxr/src/editor/shell/windows/WindowShortcuts.jsx`): empty it is the folds, typed it lists the matching shortcuts best first, Enter presses the lit one. It is fxr's own build over `CommandOverlay groups`.
- The DS never took it: `CommandOverlay mode="shortcuts"` draws no field (`field = mode !== 'shortcuts'`, `CommandOverlay.jsx:242`), on the 2026-10-18 ruling its comment still quotes. `ShortcutsOverlay variant="search"` (folio) and AppHub, the workshop shell and metric all open it field-less.
- A row's hint is key caps only when it is one chord (`isKeyCombo`); a run of chords (`⌘B ⌘I ⌘K ⌘S`) and words (`S, or ⌥S while writing`, `right-click a selection`) fall to `.kol-command-hint` in mono.

## W1 — The shortcuts mode has the search field (P2, P3)

### 1.1 — The field is the search window's, in the shortcuts mode — ✅ built 2026-12-09
- Cause: the field was built in fxr's window and never lifted; the DS's shortcuts mode is a second, field-less build.
- `mode="shortcuts"` draws the same field as search, placeholder "Search shortcuts…" (fxr's copy). Empty: the folds as today. Typed: the matching shortcuts from kol-search over label, section and keys, best first, one group; Enter presses a row that has `run`, a row without one does nothing.
- Every caller gets it: `ShortcutsOverlay variant="search"`, AppHub, ShellLayout, metric. No new prop.
- Measured 2026-12-09: folio, AppHub (`/app/studio`) and the workshop shell (`/shell`): 1 input each; panel 586, field 32, row 32, equal to each app's ⌘K; empty 6, 17 and 15 rows (the folds, unchanged); "set" in folio leaves Settings; placeholder "Search shortcuts…". A flat keymap (folio's) is searched as well as a sectioned one.
- Acceptance: in folio, AppHub (apps/layouts) and the workshop shell the S sheet has one `input` in `.kol-command-panel`; the panel's width, field height and row height equal ⌘K's in the same app (3 numbers, 0 differences); typing "set" in folio leaves 1 row, "Settings"; an empty field shows the same rows as today (count equal).

### 1.2 — fxr's own sheet comes onto the DS's — ✅ filed 2026-12-09 (ShortcutsSheetFromKol)
- A ticket to kol-fxr: `WindowShortcuts` draws `CommandOverlay mode="shortcuts"` with its sections, its own search build goes to its `_local/retired/`. Filed, not built here.
- Acceptance: the ticket is in `lobby/outbox/` with fxr's file and the DS version that carries 1.1.

## W2 — A hint is key caps where it is keys (P1)

### 2.1 — A run of chords is caps, words are the row's sans — ✅ built 2026-12-09
- Cause: the hint slot is either one chord (caps) or mono text, so anything else reads as code.
- A hint made only of chords separated by spaces draws one `KbdKeys` group per chord. A hint with words draws in the row's own sans, not mono.
- Measured 2026-12-09: folio 7 cap groups (⌘B ⌘I ⌘K ⌘S four of them) and 2 word hints, AppHub 10 and 3, the workshop 14 and 0 (its spaced "⌘ K , /" is caps); every word hint computes its row's font family, 0 mono against a sans row. A modifier written apart from its key joins it; commas and spaces part chords.
- Acceptance: in folio's S sheet, "⌘B ⌘I ⌘K ⌘S" draws 4 cap groups; "S, or ⌥S while writing" and "right-click a selection" compute the row label's font family; 0 hints in the sheet compute a mono family.

## Records
- Component doc (CommandOverlay, ShortcutsOverlay) and the inventory row, the component changelog, the phase log in `docs/operations/09-phase-log/`; the 10-18 comment in `CommandOverlay.jsx` names the 11-28 ruling.
