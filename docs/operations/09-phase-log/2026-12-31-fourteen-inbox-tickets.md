---
title: 14 inbox tickets
type: log
status: active
created: 2026-12-31
updated: 2026-12-31
description: 13 tickets from six apps in one release
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-31-after-his-review|After his review]]"
  - "[[2026-12-31-last-nine-and-phrm-five|The last nine and phrm's five]]"
---

# The 14 inbox tickets

**Run:** 2026-12-31. **Plan:** `.kol/llm-context/plan-2026-12-31-fourteen-inbox-tickets.md`. **State:** built and published; 13 tickets closed, `FigmaLibraryRebuildLostParts` waits. **Shipped:** kol-theme 0.319.0, kol-component 0.485.0, kol-shell 0.195.0, kol-folio 0.25.0, kol-terminal 0.12.0, kol-print 0.3.1.

Four build lanes ran side by side. One look at the end: the showcase's changed pages, then kol-fxr on the local packages (`node tools/try.mjs fxr`), desk and phone width. No validate ran.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | A submenu row stays open on a mouse click, in `MenuList` and `MenuItem` | hover, click, second click: open each time |
| 1.2 | `kol-folio.css` imports the reader classes no more; two elements moved their class to an inner span | fxr's Write, Type and Fx load, 0 errors |
| 1.3 | Terminal text 14 on 1.6, size `s` 45rem | 14px and 22.4px computed |
| 1.4 | `useShell` exported from kol-folio; `kol:show-search` asks first | found in the try: the export loaded Folio's library before the host's client; `useShell` moved to `shellContext.js`, 0 errors after |
| 2.1 | `ControlSlider` `track` | two gradient tracks drawn in the showcase |
| 2.2 | `dashed` on `SelectionOverlay` and `PathNodeOverlay` | area box `dashed 1px`; line out `6 4` |
| 2.3 | A docked `Rail` draws its foot; `footer` on `LeftRail` and `EditorRightRail`; a section's `defaultOpen`. The bottom Rail in `ChassisEditor` is declined | the foot moves 0 while the body scrolls 80 |
| 2.4 | `DropZone` | a text drag shows nothing, a file drag the frame and label |
| 2.5 | `CanvasFrame guides`, `FieldPair columns="own"`, `TabsRow fill`, `LabeledControlSection line`, `PopoverEffect footBleed`, `TypeInfoNib` | six tabs in 276, 0 cut. The 1 px fill line at a canvas edge is not answered |
| 2.6 | The Preview window is `ModalDialog movable blocking={false}`: `line`, late `place`, finger drag | four head buttons; a 120 by 60 drag moves it 120 by 60; a press beside it reaches the page |
| 2.7 | `ChassisHome` starts as a list; new showcase page `chassis-home` | one control row, a list, no title |
| 3.1 | `MobileFileRow` on the phone tokens; the check measures a ghost icon by its icon | `phone-check.js` on the Home: 0 |
| 3.2 | The 28 phone rules answered; fields 16 on mobile; `data-phone-bars-hidden` | fields 14 at desk width, 16 at 390 |
| 4.1 | One publish of six packages; 13 tickets closed, 7 receipts returned | the registry lists all six |

## Not as planned

- `PhonePage`: the Menu button's margin went from `-mr-3` to `-mr-2`, so its icon ends on the margin.
- `EditorRightRail` fills its tab row. A change of look in every editor.
- kol-print shipped too: `PrintStudio` uses the Rail's foot.
- A `Figure` caption in Folio on Kolbox takes KOL's caption line, 15 px.
