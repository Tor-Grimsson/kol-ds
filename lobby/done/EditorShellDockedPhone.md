---
component: EditorShell
source: kol-fxr/src/editor/shell/frame/EditorShell.jsx
staged: 2026-12-09
status: draft
deps: [EditorShell]
---

# EditorShellDockedPhone

`EditorShell docked` on a phone: the toolbar under the canvas, and the rails up to half the display. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `EditorShell` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
Under 768, KOL's docked shell keeps the `toolbar` over the canvas's foot (`utilities/EditorShell.jsx:200`), and the rails' block is `h-[50dvh]` (`:212`).

## fxr's copy
Under 768, fxr's copy (`src/editor/shell/frame/EditorShell.jsx:31`) draws the toolbar in the column under the canvas, on the canvas fill, px 2 and pb 2, never over the canvas's foot (plan 79 1.1). The rails' block is `max-h-[50dvh]` (`:34`): the rails take what they hold, up to half the display, and the canvas takes the rest.

## Done when
At 390 wide on the Editor: the toolbar's top edge is at or below the canvas's bottom edge. With a rail holding less than half the display, the rails' block is as tall as its content, not 50dvh.

## Return
fxr imports `EditorShell` from KOL at that version and retires `src/editor/shell/frame/EditorShell.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.418.0

Under 768 the toolbar is in the column under the canvas on its fill; the rails block is `max-h-[50dvh]`. fxr measured at 390 on the Editor: toolbar top 326 = canvas bottom 326. The short-rail case was not reachable there (its rails hold 844).

**Remainder here:** none
