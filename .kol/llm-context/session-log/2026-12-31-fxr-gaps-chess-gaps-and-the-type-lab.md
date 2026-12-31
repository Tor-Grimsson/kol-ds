# Session: fxr's gaps, the chess gaps and the type lab

**Date:** 2026-12-31
**Agent:** Claude (Grim)
**Summary:** One plan, seven packages in one release: what fxr drew that KOL lacked, kol-chess's 18 chassis gaps, phrm's Media ticket, and fxr's type lab reworked against Glyphs.

## Changes Made

- Published: kol-theme 0.324.0, kol-icons 0.92.0, kol-component 0.493.0, kol-shell 0.199.0, kol-folio 0.26.1, kol-dashboards 0.35.0, kol-framework 0.100.0. kol-fxr is on them.
- kol-component: `SelectionOverlay diagonal`, `OverlayMark labelSide`, `FieldPair align`, `OverlayCaret` (and `variant="type"`), `OverlayRegions`, `pickImage file`, `TransformationsPanel` in the rail's fields, `TypeInfoSelection` 60 high, `TypeInfoLetter` kern row, `ToggleGroup` tiles, `useLoadMore`, `Badge dot` and `iconOnly`, `AccountMenu phone`, `SpecList onPress`, `ButtonGroup columns` icons, `LeftRail file`, `FieldError` exported, the Media fixes, `FilesList hold`.
- kol-shell: `useFrameKeys`, `FrameContext`, `useFrame`, `useScreenMenus`, `useAccount`, `useBrowserNav`, `MobilePicker`, `PHONE_TYPE`, `HomeSections media`, a long Home list drawn by rows near the screen.
- Tickets `MediaGridHighlightAndHomeListRows` and `ChassisGapsFromChess` closed, resolutions in `lobby-history/done/`. `FigmaLibraryRebuildLostParts` stays.
- The plan: `plan-2026-12-31-what-fxr-draws-that-kol-lacks.md` (W1 to W15). Phase log: `docs/operations/09-phase-log/2026-12-31-fxr-lacks-and-chess-gaps.md`. The review page for his rulings: `_local/tmp/631-fxr-lacks-doc/`.
- kol-fxr's side is in its own log, `kol-fxr/.kol/llm-context/session-log/2026-12-31-paint-opacity-and-the-second-scan.md`, amended.

## Current State

### Working
- 18 showcase pages of the changed parts load dark under Kolbox with 0 errors. The named checks that read the changed files are clean.
- In fxr: Editor, Deck, Labs, FX, Morfx, Home and the type lab load with 0 errors; the type caret, the kern row and the two 60 high boxes show.

### Known Issues
- The full validate did not run in either repo.
- `validate:metadata` still fails on older phase-log entries (`2026-12-31-after-his-review.md` and maybe more): description and title rules. Three were fixed.
- `validate:icon-duplicates` fails on `credit-card` pairs, not from this work.
- Not seen in a browser: `OverlayRegions`, the Media fixes, `MobilePicker` on a phone, and in fxr the string strip, the Deck slide's press at two zooms, the open shape picker, the Shape builder.

## Next Steps
1. Morfx's percents: `construction.js` builds one SVG string, so `OverlayMark labelSide` cannot be called there without a redraw each frame. Write the reason in the plan's 2.2, or leave it.
2. His ruling: with Effects out of the type lab's rail, a letter's switched off Tune or Ink has no switch and "Ink on all glyphs" has no control.
3. The three looks in fxr listed above.
4. The returns: kol-chess and kol-phrm bump and swap; their outbox rows still say filed.
