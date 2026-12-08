# Handoff — 2026-12-06 14:37

## Goal of the current arc
Media in Kolbox, done right, per `.kol/llm-context/plan-2026-12-06-media-kolbox.md`. KOL owns the UI and its Kolbox look, and fxr owns its engines and screens (ruled, W0). Every value is read live against fxr, never by eye.

## Last actions taken (causal trail, newest first)
- Plan tightened by cause and renumbered (W0 to W12, map at its foot; the old plan in `_local/tmp/166-media-kolbox-plan-before-tighten/`). W0, 8.1 and 7.5 ruled; no TALK left.
- His review points P8 to P30 logged verbatim in the plan (window grounds, Tag, datalist, preview well and placement, settings Rail, focus, strokes, hierarchy, choice width, keys, role map, menus, missing parts, ownership).
- Built and verified: W1 (one ground, #444 lines, path and pick fills), W2 (fused Dropdown as fxr's Menu, ContextMenu rows via `--kol-menu-item-*`), W3 (`organisms/MediaPicker.jsx` from fxr's window, NavRow xs and trailing, old alias retired, Media button `onMedia` in media, folio's Insert image swapped to it, showcase preview). Validate 40 gates clean; changelogs written.

## Current state / open decision points
- Nothing blocks. Next phase is W4 (the Kolbox reference doc).
- Three phases undo parts of the built 2.1: focus (7.1), Dropdown tone (7.2), and the multi-select check (8.2).
- fxr's dev server (5165) was down at the end, so 3.1's live pair is unmeasured (size taken from fxr's source).
- Backups of every file changed are in `_local/retired/166-media-kolbox-menus/` (INDEX row written).

## Next intended action
- W4.1: write `docs/documentation/01-foundations/18-kolbox-reference.md` from kol-theme's kolbox values, each checked against fxr's Home and editor read live (`getComputedStyle`, his servers on 5165 and 5218). Include the type role table (W6 reads it) and the parts table (P26).

## Working memory not yet in AGENT-CONTEXT
- He wants no ruling questions for things he proposed himself, and no option menus; state what was decided.
- The other open plan is `plan-2026-12-06-library-organisms.md` (5.2 MediaViewer merge, the register); its media reference now points at media-kolbox W11.
- Kolbox's settings Rail opens with a 48% black scrim and the menu panel's fill: that's why it "looks like Default" (5.1).
