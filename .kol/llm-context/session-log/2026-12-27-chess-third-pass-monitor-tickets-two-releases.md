# Session: Chess phone third pass, Monitor's tickets, two releases

**Date:** 2026-12-27
**Agent:** Claude (Fable 5.2), with build and Figma agents
**Summary:** The chess phone third pass was built and published on 2026-12-26; on 2026-12-27 thirteen Monitor tickets were answered across two releases, and colours became a switch apart from the style.

## Changes Made

### Features Added/Removed
- Chess phone third pass closed (`plan-2026-12-26-chess-phone-third-pass.md`), published 2026-12-26 with nine packages.
- Figma: 18 masters and 8 chess phone screens (`plan-2026-12-26-figma-phone-kit.md`); the library and Code Connect are not published, that is his.
- `Bezel` and `BezelClock` retired (`_local/retired/373-bezel/`), after Monitor said it uses neither.
- Chess: small boards draw a low-detail piece cut (`detail="low"`), fluid pieces are 80% of the square, no ring on the square under a dragged piece; desk Home and Games draw real boards (`_local/retired/374-chess-glyph-board/`).
- Keys open in `CommandOverlay mode="shortcuts"` in chess and tools; never `ShortcutsOverlay` as a modal.
- A focus ring shows only once Tab is pressed, from first paint: `installPointerFocus()` runs from `useTheme`, `applyTheme` and `useStyle`.
- `RailSwitcher`: the focus ring goes round the tile.
- `RailRack`, `RailModules` and `RailFile` take their sections as children; an app places, drops and reorders them.
- `PatchTable`: a cable row draws no hover, the x is inside the row, its tooltip opens above.
- `useFloating` and `FloatingGrip` live in kol-component; `OutputFrame` and `FpsChip` move, take `corner` and `storageKey`; a resize draws a grip.
- Module faces: sequencer tracks in outline, console faders fill their columns, `--kol-hw-word-gap` (2) and `--kol-hw-word-gap-box` (4).
- Colours are their own switch: `data-theme-colors` and `useColors` beside `data-theme-variant` and `useStyle`; a Colours row under Style in settings.
- Render check green and now measures the new showcase (`scripts/validate-render.mjs`).
- Showcase: a Terminal page (Components, Organisms); search lists pages before examples.
- kol-terminal: `Art` gives each character one cell; the home screen draws no picture unless one is passed.

### Published 2026-12-27
kol-theme 0.308.0, kol-component 0.467.0, kol-shell 0.183.0, kol-framework 0.93.0, kol-hardware 0.17.0, kol-chess 0.22.0, kol-terminal 0.6.0, kol-folio 0.19.2. Theme, hardware and terminal are breaking.

### Docs
- `04-compositions/29-chassis.md`: focus rule, keys in the command overlay, an app owns a Rail's content, which attribute does what.
- `10-products/02-chassis/04-phone.md`, `10-products/05-chess/04-phone-measures.md`, `09-apps/02-chess/01` to `07`.

## Current State

### Working
- `pnpm validate` 58 of 58 after the release and the ticket close. The three phone gates read 0 before publishing.
- Monitor's six tickets of 2026-12-27 and `RenderCheckIsRed` are closed with versions and returned.

### Known Issues
- `pnpm validate:render` was not rerun in full after the last theme edits: chess and folio clean, the rest not run. Run whole it timed out twice on showcase pages; app by app it passed earlier.
- Nothing was looked at on Monitor itself; module faces, rail sections and floating parts were measured on test pages.
- The phone settings have no Colours row; the settings row cannot list a custom colour set.
- Monitor must bump kol-framework itself for the focus rule; kol-shell still accepts 0.92.0.
- `@uiw/react-codemirror` in `apps/chess/package.json` is unused.
- Playwright MCP is jammed; the route is `node _local/tmp/530-chess-phone-second-pass/run.mjs <script.js>` against a server I start and stop.

## Next Steps
1. Run `pnpm validate:render` app by app on a quiet machine.
2. `lobby/inbox/ShowcaseCliTab.md`: a CLI tab in the showcase for pulse and a shell database viewer, on his word.
3. His: publish the Figma library and Code Connect; review `PatchTable`'s verdict.
