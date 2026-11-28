# Session: Iconset Interface page, families on shared bases

**Date:** 2026-11-28
**Agent:** Claude (Grim), MBP
**Summary:** Figma-only day on the iconset file's Interface page: Square built, the not-placed icons folded into seven frames, families rebuilt on whole-shape bases, rows cut down to one base each.

## Changes Made

- Square frame built (W14): panel, panels, columns, grid, blocks, bars, browser, image, calendar, map, table.
- 79 not-placed icons folded into Arrows, Pages, Square, Circle, Lines, Dots, Triangle as plain components.
- Pages: file base 16 by 20, r2, open left, 23 marks refit to 8 by 8; sheet-back, clipboard (14 by 18, clip separate), two-squares, notepad rebuilt.
- Square: image and browser 20 by 16; square-open, candlestick bases; calendar marks stroked.
- Circle: bases circle, circle-half, donut, stopwatch, alarm-clock, exclaim; new `alarm-clock`; `coins` restored to its original.
- Arrows: bases arrow-pair, arrow-bar, arrow-corner (r4); new `corner-down-right`; undo and redo are tags on the corner arrows; loop arrows are `iteration-left` and `iteration-right`.
- Page-wide: baked corners replaced by a plain 2 px radius; the page unbound from the `icon-corner` and `icon-stroke` variables; 34 icons moved out of rows whose base they are not on.
- Code, on his order only: `square-slash` is an alias to Signal's `ascii-backslash-square`; its svg is in `_tmp/2026-11-28-icons-interface/square-slash-aliased/`.
- His icon rulings are written into `~/.claude/agents/kol-figma-agent.md` (section Iconset rules) so the Figma agent can take this work over.
- Plan `plan-2026-11-23-icons-to-code.md`: W14 status, W15 drafted.

## Current State

### Working
- Seven frames cut loose from Bases, every multi-icon row on one shared base.
- Icon checks in code clean after the alias.

### Known Issues
- Nodes and Objects are still rows of Bases instances with no bases; the two `…, suggested` frames sit beside them unfolded.
- Icons placed before today were not all re-checked for half-pixel grid and fractions; some solids still have drawn-in corners.
- Variables `icon-corner` and `icon-stroke` still exist because Bases, Signal and Editor pages use them.
- Code does not have today's Figma changes; lobby inbox tickets FigmaDocFrameRule, LogoShapes, LogoShapesReorganized unread.

## Next Steps
1. He asked whether the Figma agent can do this instead: brief `kol-figma-agent` one frame at a time, starting with Arrows, on his go.
2. Same-shape pass per frame before he looks (rule 7 in the agent's Iconset rules), then grid and solids.
3. Nodes and Objects on his word; code catches up only after he has looked.
