# Session: 13 inbox tickets built and published; three apps join the lobby

**Date:** 2026-12-31
**Agent:** Grim (kol-ds-ui, MBP)
**Summary:** `plan-2026-12-31-fourteen-inbox-tickets.md` is built, published as one release of six packages, and its 13 tickets are closed. The Figma ticket waits, his word.

## Changes Made

- Shipped: kol-theme 0.319.0, kol-component 0.485.0, kol-shell 0.195.0, kol-folio 0.25.0, kol-terminal 0.12.0, kol-print 0.3.1. What each holds is in its `CHANGELOG.md`; per phase, with the measures, in `docs/operations/09-phase-log/2026-12-31-fourteen-inbox-tickets.md`.
- Looks that change on the bump: `ChassisHome` starts as a list, `EditorRightRail` fills its tab row, a docked `Rail` draws its foot, fields are 16 on mobile, terminal text is 14 on 1.6.
- Found in the fxr try and fixed before the publish: kol-folio's new `useShell` export loaded Folio's library before the host's client. It is in `packages/folio/src/shellContext.js` now.
- 13 tickets moved to `lobby-history/done/`. Receipts returned to kol-fxr (5), kol-hq (1), kol-website (1).
- kol-phrm, kol-sp3d and kol-v1dr had no lobby. Each has one now, registered in dotfiles, with a returned receipt for each of their six tickets. Log: `~/.dotfiles/.kol/llm-context/session-log/2026-12-31-three-lobbies-join.md`.
- The Swatch and InputGroup pages of the showcase say how a row is picked and put in order (`selected`, `onSelect`, `grip`, `usePointerSort`). Not in a release, not opened in a browser.

## Current State

### Working
- The showcase's changed pages load with 0 errors. kol-fxr on the local packages loads every screen at desk and phone width with 0 errors.
- `tools/phone-check.js` on the showcase's phone Home counts 0.

### Known Issues
- No validate ran. `scripts/theme-classes-baseline.json` and the generated family docs may be behind.
- Not answered: the 1 px fill line at a canvas edge (fxr keeps its clip).
- A `Figure` caption in Folio on Kolbox takes KOL's caption line, 15 px, where it had 1.21.
- In fxr's Labs the third right rail tab is cut ("Obstacle f…") now that the tabs fill the row.
- The row sort wiring of the two examples is in `apps/showcase/src/samples/row-sort.js`; KOL ships only `usePointerSort`.

## Next Steps
1. The apps bump and take out their own code: each receipt names what.
2. `FigmaLibraryRebuildLostParts`, when he says.
