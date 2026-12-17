---
title: One box
type: reference
status: draft
created: 2026-12-17
updated: 2026-12-17
description: Which names draw their own box
aliases:
  - one-box
tags:
  - domain/showcase
  - domain/components
related:
  - "[[INDEX|The new showcase]]"
  - "[[04-fourth-walk|The fourth walk]]"
---

# One box

Phase 2.36 of `.kol/llm-context/plan-2026-12-16-small-kol-code.md`. A popover's box is drawn by PopoverPanel (`utilities/Popover.jsx`), a window's by ModalShell (its window form is PanelShell, in the same file as PopoverPanel), a menu's by Menu (`molecules/Menu.jsx`). Every name below is imported somewhere in a KOL repo, so none retired.

## Popovers

| Name | Verdict | Note |
|---|---|---|
| Popover | kept | the file that holds PopoverPanel, PanelShell and the placement |
| PopoverEffect | content only | already PopoverPanel's window |
| PopoverPaint | content only | ColorPicker; its window now goes through PopoverPanel in place of its own copy of the shell |
| PopoverStroke | content only | Stroke's settings, in PopoverPanel's window |
| PopoverStyles | content only | already PopoverPanel's window |
| PopoverTypeSettings | content only | already PopoverPanel's window |
| ColorPickerPopover | content only | the swatch grid's own card and click-away moved to PopoverPanel |
| SearchPopover | content only | its own card moved to PopoverPanel's window, with no header |
| SettingsPanel | content only | a Rail, or ModalShell in its overlay form; no popover |
| MenuFloat | content only | the card is the caller's `cardClass`; a beside level is placed by PopoverPanel |

## Windows

| Name | Verdict | Note |
|---|---|---|
| WindowFrame | content only | ModalDialog's window |
| WindowPane | content only | PopoverPanel's window beside the left rail |
| WindowAssets | content only | in WindowPane |
| WindowColor | content only | in WindowPane |
| WindowFile | content only | in WindowPane |
| WindowHistory | content only | in WindowPane |
| WindowNavigator | content only | in WindowPane |
| WindowOutput | content only | in WindowPane |
| WindowStroke | content only | in WindowPane |
| WindowSwatches | content only | in WindowPane |
| WindowColorModes | content only | in WindowFrame |
| WindowExport | content only | in WindowFrame |
| WindowExportFrame | content only | in WindowFrame |
| WindowGenerator | content only | in WindowFrame |
| WindowBaking | content only | ModalDialog's window |
| WindowBatchExport | content only | ModalDialog's window |
| WindowLayerEffects | content only | ModalDialog's window |
| WindowSaveAs | content only | ModalDialog's window |
| WindowVersions | content only | ModalDialog's window |
| WindowLineSwell | content only | PopoverPanel's window |
| WindowNewSlide | content only | its own card moved to ModalShell, with no header |

## Menus

| Name | Verdict | Note |
|---|---|---|
| Menu | kept | the one file that draws a menu's box (`.kol-menu-panel`) |
| MenuFloat | content only | draws no box, but its rows are its own and not Menu's |
| AccountMenu | content only | a trigger on Menu |
| MenuList | content only | the rows Menu draws, no box |
