---
title: Chess gaps + fxr
type: log
status: active
created: 2026-12-31
updated: 2026-12-31
description: Seven packages in one release
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-31-last-nine-and-phrm-five|The last nine and phrm's five]]"
---

# Chess gaps + fxr

**Run:** 2026-12-31. **Plan:** `.kol/llm-context/plan-2026-12-31-what-fxr-draws-that-kol-lacks.md`. **State:** built and published: kol-theme 0.324.0, kol-icons 0.92.0, kol-component 0.493.0, kol-shell 0.199.0, kol-folio 0.26.1, kol-dashboards 0.35.0, kol-framework 0.100.0. `MediaGridHighlightAndHomeListRows` and `ChassisGapsFromChess` closed.

One look at the end in the showcase, dark under Kolbox: 18 component pages loaded with 0 errors. The named checks that read the changed files ran clean; the full validate did not run. In kol-fxr the type lab and Deck loaded with 0 errors before the bump.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 to 1.6 | `SelectionOverlay diagonal`, `OverlayMark labelSide`, `FieldPair align`, `OverlayCaret`, `OverlayRegions`, `pickImage file`, the source card rule, kol-folio's own Tailwind source | read and parsed; the caret and the regions not seen on their page |
| 1.8 | phrm's Media ticket: right click in Grid, double click in Columns, a long Home list | in jsdom |
| 4.1, 4.2 | `TransformationsPanel` in the rail's own fields | 0 steppers; each field 24 high; text starts at W's and H's x; the menu 24 high, radius 4 |
| 5.1 to 5.3 | `useFrameKeys`, `FrameContext`, `useFrame`, `useScreenMenus`, `useAccount`, `useBrowserNav` | keys 3 of 3 and 0 on repeat; history 9 of 9 steps |
| 6.1 to 6.3 | `MobilePicker`, `ToggleGroup columns` and `groups`, `useLoadMore` | a pick calls once and closes; Right from 3 goes to 4, Down from 1 to 4; 1 call within 200 |
| 7.1 | Ten small props, all built: `ButtonGroup columns` icons, `SpecList onPress`, `HomeSections media`, `LeftRail file`, `ProportionBar joined`, `Badge dot` and `iconOnly`, `MarkdownBody linkComponent`, `AccountMenu phone`, `PHONE_TYPE`, `chess-bishop-solid` | five buttons at 361 wide are 65.8 each |
| 13.1 (KOL's side) | `TypeInfoSelection` 60 high; `TypeInfoLetter` kern row | both boxes 60, with the row or without |

## Not as planned

- Most of what fxr drew by hand turned out to be a shipped part or a Figma layout. KOL built only what was absent; his Figma pictures were the reference.
- 7.1's 69 could not be met: the group's gap of 8 stays, so 65.8.
- `FieldError` is exported from the root; its page drew it through a subpath the preview check does not read.
- Seven stale names left the off-showcase list.

## Decisions

| Who | What |
|---|---|
| Him | The dashed diagonal goes into the selector, not a part of its own |
| Him | The type lab's caret is the line with a triangle at each end, as a variant |
| Him | Figma is the reference: the auto layout row is top aligned there, the font size field is a group |
| Him | The Transformations fields were not right; Effects leaves the type lab's rail; Kerning moves to the letter box |
| Agent, for review | The account menu's settings icon is the gear; `MobilePicker groups`; the scale buttons sit one on each field |
