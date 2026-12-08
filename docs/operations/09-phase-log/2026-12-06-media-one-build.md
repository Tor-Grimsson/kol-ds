---
title: Media one build
type: log
status: active
created: 2026-12-06
updated: 2026-12-06
description: Default and Kolbox media, one build
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-06-folio-in-kolbox|Folio in kolbox]]"
---

# Media one build

**Run:** 2026-12-06. **Plan:** `.kol/llm-context/plan-2026-12-06-media-one-build.md`. **State:** built, nothing published.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | `Slot` atom; the Media window's breadcrumb row and foot are `Slot` bars, the count lines are `Slot`s; the bar height is `--kol-slot-bar-h` (48, Kolbox 40) | header, crumbs, foot 48/48/48 Default and 40/40/40 Kolbox; 0 `BAR` strings |
| 2.1 | The explorer's preview column and the Media window's preview draw through `MediaViewer variant="inline"`; `ImageFrame` moved into MediaViewer | video plays in `MediaPlayer` (0 `video[controls]`); Kind, Type, Size, Dimensions, Length, Date unchanged |
| 2.2 | The explorer's Quick Look is MediaViewer's window stage; FileQuickLook is its alias | Space on a video, an image, a PDF and an open folder each open it |
| 3.1 | Figma masters Slot, MediaPlayer, MediaViewer (gallery, window, inline), PreviewFact, ColumnBrowser, PopoverLayer; sm controls 26 Default / 24 Kolbox by variable | KOL Figma audit 0 errors |
| 4.1 | Kolbox screens rebuilt from the Default masters with the Kolbox mode, section `3255:6003` | 0 loose layers; header within 1 px of live |
| 4.2 | The media Figma file's reference repointed to the library's Media page | 0 live references |
| 5.1 | Gates | 40 clean |

Departures: ColumnBrowser/row's label is set on its exposed OptionRow (Figma cannot link nested text). Open: Kolbox `surface/primary` is #1d2021 in Figma, live #282828 (kol-color); the `star` glyph is missing from the Figma iconset.
