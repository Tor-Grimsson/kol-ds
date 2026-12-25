# Handoff — 2026-12-23 15:40

## Goal of the current arc
Replace the old Figma library (`n48kE2bJtrFjl7wxst30xH`) with the new file (`pkH8n7uJB7rIZltD92GtFk`): a small variable set he approved name by name, then the masters and screens moved across and rebound. Plan: `plan-2026-12-23-library-rebuild.md`.

## Last actions taken (causal trail, newest first)
- Shadows merged to 5 effect styles on a new `color/shadow` group of 4 (his "sure").
- See-through steps moved out of `primitives` into `color` (primitives 49 to 13); `ctl/glyph-solo`, `ctl/glyph-adj` renamed `ctl/icon`, `ctl/icon-with-label`.
- Second build of the five collections to `docs/operations/10-figma/08-variables.md`, after he rejected the first (code token names copied into Figma, a fake ramp, raw hex).
- kol-theme 0.303.0 written, unpublished (cream out, document 14, brand 16).

## Current state / open decision points
- The new file holds variables and styles only: 166 variables, 16 text styles, 5 effect styles, one empty page. He reordered the collections himself: primitives, color, size, type, spacing.
- Open, his: the 423 old variables with no new one (`_local/tmp/479-library-rebuild/map.json`). Biggest groups: the old ramp's line heights and tracking (now in text styles), the button radius switch, per-part colours for menu, switch and option rows. My proposal: one with a code token joins an existing group, one without becomes a plain value on the master; no new group without his yes.
- Open, his: duplicating the old library before anything is cut from it.

## Next intended action
- Ask him for the ruling on the 423, with the list grouped and counted in plain words. Then the Iconset test move (he cuts and pastes; an agent cannot move nodes between files) and check fxr's file keeps its links.

## Working memory not yet in AGENT-CONTEXT
- He reviews in the Variables panel, name by name. A Figma name says what the thing is; the code's token name goes only in the code syntax field. Never copy a code name into Figma.
- List the end state and get his yes BEFORE any Figma edit, however small. He asked for exactly that and I edited first once.
- No new collection or group without his yes. He wants it as simple as possible and says so often.
- Show variable structure as a plain tree in a code block, not prose.
- `map.json` target names need a refresh before W3 uses it.
- Never mention git to him.
