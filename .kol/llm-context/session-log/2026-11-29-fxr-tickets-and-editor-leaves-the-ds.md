# Session: kol-fxr's tickets shipped, the editor and its neighbours leave the DS

**Date:** 2026-11-28 to 2026-11-29
**Agent:** Claude (Grim), MBP; code by kol-build-agent, one Figma run by kol-figma-agent
**Summary:** Seven lobby tickets closed (six from kol-fxr, one from kol-atlas), then the editor package, the tuner, and the mirror and monitor copies moved out of the tree. About 1,700 source files and 162,000 lines left.

## Changes Made

### Plans
- `plan-2026-11-28-fxr-tickets-and-doc-frame.md`: W1 and W2 built.
- `plan-2026-11-29-editor-leaves-the-ds.md`: W1 to W3 and W5 built. W4 (editor-derived parts still in kol-component) is TALK.

### Shipped
- kol-theme 0.228.0, kol-component 0.382.0: in the kolbox theme, blue primary accent (`#3b82f6` dark, `#1d4ed8` light, the repo's own blues) with the yellow as `--kol-accent-secondary`; a generic `accent="primary" | "secondary"` prop on 25 atoms and molecules via one `[data-accent="secondary"]` rule; 1px chevrons on Dropdown and ButtonSplit; Dropdown's list opens under its button; Input `md` 8px inset and a `text` prop for sans at `sm`; Tooltip with a 1000ms delay, 24-high box and `delay` prop; a prompt's Enter no longer presses its opener.
- kol-component 0.383.0, kol-theme 0.229.0 (BREAKING): `LogoSystem`, `LogoTuner`, `logoBoard`, `logoInks` and the `kol-tuner` dependency dropped.
- npm: `@kolkrabbi/design-editor` (all 54 versions) and `@kolkrabbi/kol-tuner` deprecated, not unpublished.

### Moved to `_tmp/2026-11-29-editor-leaves/`
- `packages/design-editor`, `packages/tuner`, `apps/editor`, `apps/editor-hub`, `apps/tuner`, `apps/mixer`, `apps/mixer-hub`, `apps/rack`, `apps/rack-hub`, with their showcase rows, sets, previews, docs and scripts.
- brand-hub lost its Editor page and the empty Apps group in Settings.

### Lobby
- Closed: KolboxAccentBlueAndSecondary, KolboxCaretOnePxLine, KolboxDropdownOpensUnder, KolboxInputPlainTextField, KolboxTooltipDelayAndSize, PromptEnterReopensItsOpener, FigmaDocFrameRule (the library-wide section sweep left out on his word).
- LogoShapes and LogoShapesReorganized forwarded to kol-fxr on his word; kol-branding's receipts repointed.

### Rulings saved to memory
- Kolbox is a theme, never a name for a part.
- No time on Figma utility work.
- Never raise the iMac or gate a drop on a scan there.

## Current State

### Working
- `pnpm install` clean, the showcase builds with no editor, tuner, mixer or rack pages. `kol-hardware` untouched.
- W1 of the editor plan: every package file is in `kol-fxr/src` or in kol-fxr's own `_tmp`.

### Known Issues
- The showcase walk logged console errors on 9 of 761 pages (three brand pages, glyph metrics grid, five dashboard cards); no walk from before the move to compare.
- Gates failing on untouched parts: `validate:retirements`, `taxonomy`, `preview-files`, `placements`, `native-title`.
- `extract-tokens`, `extract-usage`, `extract-sections` and `validate:previews` could not run (missing sibling repo, missing Playwright Chromium).
- `❖ library--util` is unpublished after the doc frame run (his click).

## Next Steps
1. W4, on his ruling: which editor-derived parts leave kol-component.
