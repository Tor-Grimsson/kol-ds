# Session: Resizable, the Rail grips, WindowNew published

**Date:** 2026-12-21
**Agent:** Claude (Opus 5.5)
**Summary:** plan-2026-12-21-resizable built whole (W1 to W5) and published with WindowNew: kol-theme 0.302.0, kol-component 0.462.0, kol-terminal 0.3.0.

## Changes Made

### Features Added/Removed
- Resizable: `ResizableGroup`, `ResizablePanel`, `ResizableHandle` (molecules/Resizable.jsx, maths in utilities/resizable.js with a node check that is now a gate); `ResizeHandle` is the warned old name; ColumnBrowser uses the handle; classes `kol-resizable-*` with the old `kol-column-browser-resize-*` kept as aliases.
- Rail: the grip is ResizableHandle with keys (16/64 px, Enter closes), `snapClose`, `storageKey`; `backdrop="dim"` for a dark scrim.
- TerminalRail: its own grip (src/grip.jsx, src/core/width.js with a check), live push through `--kol-terminal-w`, width kept per view; Esc no longer closes it.
- WindowNew (kol-fxr's ticket): three gate fixes, published, ticket closed; kol-fxr is off the link.
- Showcase: the Resizable page; Rail page gained top, backdrop, docked toggle and a Terminal example (showcase now depends on kol-terminal); old ResizeHandle page retired to `_local/retired/316-resize-handle-page/`.
- Figma: Resizable set in the library (section 3860:11739, moved to the end of Molecules).

## Current State

### Working
- Full validate clean, 55 gates. Pictures `_local/screenshots/478` to `483`.

### Known Issues
- None.

## Next Steps
1. His git push for the three published packages.
2. kol-website moves its cli onto kol-terminal 0.3.0.
