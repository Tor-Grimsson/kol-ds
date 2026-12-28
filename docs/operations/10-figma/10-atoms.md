---
title: Atoms
type: reference
status: draft
created: 2026-12-23
updated: 2026-12-26
description: Atom masters, checked against the code
aliases:
  - figma atoms
  - atoms page
  - atoms list
tags:
  - domain/figma
  - domain/components
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[09-style-pages|Style pages]]"
  - "[[08-variables|Variables]]"
  - "[[11-molecules|Molecules]]"
  - "[[14-showcase-pages|Showcase pages]]"
---

# Atoms

The Atoms page of the old library (`n48kE2bJtrFjl7wxst30xH`) as read 2026-12-23, after the 11 trashed masters left it: 58 masters. The cut to the rebuilt file (`25:11` in `pkH8n7uJB7rIZltD92GtFk`) is done and every master there is treated. Uses are counted in the old file only, outside `_trash`, `_stash` and the review page.

## Rebuilt file

One row per master: 25, in 14 sections named after the showcase's Atoms pages. Treated means checked against the code in the browser, dark and light, and cut to the variants that change layout. The twelve treated last went from 64 variants to 44. OriginPicker is on Alignment and Input on Molecules.

| Master | Showcase page | Variants | Flags |
|---|---|---|---|
| Avatar | Avatar | 6 | treated 2026-12-24, was 2; `size` is the six sizes in the code |
| AccountMenu | Avatar | 4 | treated 2026-12-24 |
| AvatarGroup | Avatar | 6 | treated earlier, checked 2026-12-24 |
| Badge | Badge | 4 | treated earlier, checked 2026-12-24; its icon is 12 as the code, by size mode |
| Tag | Badge | 4 | treated earlier, checked 2026-12-24 |
| _ButtonBase | Button | 2 | treated earlier, checked 2026-12-24 |
| Button | Button | 17 | treated earlier, checked 2026-12-24 |
| Checkbox | Checkbox | 2 | treated 2026-12-24, was 8; colours set on the instance |
| ControlSlider | ControlSlider | 16 | treated 2026-12-24; its hidden base `_SliderTrack` (16) retired to _trash |
| Divider | Divider | 2 | treated 2026-12-24 |
| DividerLabel | Divider | 1 | new 2026-12-24, built from the code |
| IconLoader | IconLoader | 2 | treated earlier, checked 2026-12-24 |
| IconFrame | IconLoader | 5 | treated earlier, checked 2026-12-24; five at most, looks set on the instance |
| VectorLoader | IconLoader | 1 | new 2026-12-24, built from the code |
| Kbd | Kbd | 2 | treated earlier, checked 2026-12-24 |
| KbdKeys | Kbd | 1 | treated earlier, checked 2026-12-24 |
| Progress | Progress | 1 | treated 2026-12-24, was 5; caption on or off |
| DocsToc | Progress | 2 | treated 2026-12-24; `rail` true/false |
| Spinner | Progress | 1 | treated earlier, checked 2026-12-24 |
| StickyNavCard | Progress | 4 | treated earlier, checked 2026-12-24 |
| Switch | Switch | 4 | treated 2026-12-24, was 6 |
| Textarea | Textarea | 1 | treated 2026-12-24, was 6 |
| Toggle | Toggle | 2 | treated 2026-12-24, was 9; `iconOnly` true/false |
| ConstructionDimension | none, section ConstructionForm | 2 | treated 2026-12-24; `upright` true/false |
| FileIcon | none | 2 | treated 2026-12-24 |
| CodeCell | none | 1 | new 2026-12-25, `620:62112`, built from the code |
| RailFieldButton | none | 3 | new 2026-12-25, `620:37008`, built from the code |
| SizeOrDownload | none | 1 | new 2026-12-25, `620:37040`, built from the code |
| Text | Text | 48 | new 2026-12-26, `672:25063`, built from the code; eight styles by six inks |

Colours match the code exactly in dark and light. Sizes are at most 0.7 off, where Figma rounds a text's width (ConstructionDimension 0.7, AccountMenu 0.5). A slider's knob position cannot be set on an instance.

One colour has no variable: the black at 48% over an Avatar that can be removed, drawn as a plain fill.

The old looks are on `_trash`, section `_Atoms, looks and states 2026-12-24` (`391:16776`).

## The masters

As they stood in the old library. 50 rows. The eight atoms that exist twice have their second copy under Two copies.

| Master | Node | Home in the code | Uses |
| --- | --- | --- | --- |
| _ButtonBase | `3700:11972` | kol-component atom | 36 |
| Button | `3700:5959` | kol-component atom | 485 |
| Toggle | `3700:11956` | kol-component atom | 64 |
| Kbd | `3758:343` | kol-component atom | 8 |
| Textarea | `3760:440` | kol-component atom | 0 |
| Checkbox | `3761:483` | kol-component atom | 0 |
| Switch | `3762:500` | kol-component atom | 0 |
| Divider | `3763:513` | kol-component atom | 9 |
| Badge | `3763:570` | kol-component atom | 0 |
| Avatar | `3765:573` | kol-component atom | 0 |
| Progress | `3766:606` | kol-component atom | 0 |
| ThemeToggle | `1349:3579` | kol-framework | 7 |
| ViewToggle | `21:65` | kol-component molecule | 0 |
| SortHeader | `79:213` | kol-component atom | 3 |
| OriginPicker | `283:1047` | kol-component atom | 1 |
| OriginPicker 2xs | `2323:11416` | kol-component atom, a size of OriginPicker | 0 |
| Image | `1349:3581` | kol-component atom | 28 |
| Slot | `3250:12224` | kol-component atom | 2 |
| LiveDot | `576:19991` | kol-component atom | 1 |
| IconPlate | `78:177` | kol-component atom | 0 |
| FileIcon | `1234:22036` | kol-component atom | 5 |
| SectionHeader | `2169:1239` | kol-component atom | 2 |
| FpsReadout | `3465:32705` | kol-component atom, in `FpsChip.jsx` | 1 |
| AccountMenu | `2910:7878` | kol-component molecule | 1 |
| AvatarGroup | `3573:1917` | kol-component atom, in `Avatar.jsx` | 0 |
| Tag | `9:140` | kol-component atom | 55 |
| IconLoader | `1234:22012` | kol-icons | 872 |
| IconFrame | `78:166` | kol-component atom | 24 |
| KbdKeys | `3575:4572` | kol-component atom, in `Kbd.jsx` | 4 |
| LinkPreview | `917:25001` | kol-framework | 0 |
| DocsToc | `585:20442` | kol-component molecule | 0 |
| StickyNavCard | `146:605` | kol-content | 0 |
| Spinner | `3573:1595` | kol-component atom | 0 |
| Slider | `577:20000` | kol-component molecule | 8 |
| SliderTrack | `1238:4586` | no component by that name | 13 |
| XYPad | `3889:2249` | kol-component atom | 0 |
| FunctionPlot | `3889:2366` | kol-component atom | 0 |
| Bezier | `3889:2577` | kol-component organism | 0 |
| LED | `3906:2443` | kol-hardware | 0 |
| JackSocket | `3906:2548` | kol-hardware | 0 |
| FlipToggle | `3906:2677` | kol-hardware | 0 |
| GlyphCell | `3954:60358` | kol-component atom | 0 |
| ConstructionFrameLine | `3955:22874` | kol-component atom, in `ConstructionForm.jsx` | 0 |
| ConstructionDimension | `3955:22884` | kol-component atom, in `ConstructionForm.jsx` | 0 |
| TagPath | `3968:106613` | kol-workshop | 0 |
| KeyBar | `3968:106634` | kol-terminal | 1 |
| RailGrip | `3968:106662` | kol-terminal | 1 |
| VectorLoader | `3968:110138` | kol-component atom | 0 |
| CodeCell | `3968:110158` | kol-component atom | 0 |
| StudioCreateAction | `3968:110199` | kol-shell | 0 |

## Two copies

Eight atoms have a newer master in a section of their own name and an older one in a `Held:` section. The review rows name the older one.

| Atom | Newer | Uses | Older, held | Uses | Newer | Older |
| --- | --- | --- | --- | --- | --- | --- |
| Avatar | `3765:573` | 0 | `20:48` | 29 | 2 variants, size by mode, dot and ring on or off | 12 variants (6 sizes by ring), label and remove |
| Badge | `3763:570` | 0 | `20:105` | 41 | 7 variants, size by mode (4 since 2026-12-24, one per size) | 28 variants (4 sizes), a label property |
| Checkbox | `3761:483` | 0 | `20:20` | 9 | the bare 24 box, 8 variants, has invalid | 4 variants with its own label and hint, and a media form |
| Divider | `3763:513` | 9 | `20:10` | 39 | 2 variants, `fg/08` | 4 variants, adds an `oq/08` option |
| Kbd | `3758:343` | 8 | `78:250` | 105 | onAccent, no label or icon property | label, showLabel and an icon variant |
| Progress | `3766:606` | 0 | `79:200` | 1 | 160 by 4, sans, a text style | 280 by 21, mono, binds two variables from another file |
| Switch | `3762:500` | 0 | `9:88` | 1 | 6 variants, size by mode | 30 variants, 5 sizes and disabled as variants |
| Textarea | `3760:440` | 0 | `21:42` | 2 | 6 variants, size by mode, 160 by 58 | 32 variants, 4 sizes, 232 by 78 |

## Not atoms

Not an atom in the code. On the Atoms page, with a home elsewhere:

| Master | Home in the code |
| --- | --- |
| ViewToggle, AccountMenu, DocsToc, Slider | kol-component, molecules |
| Bezier | kol-component, organisms |
| ThemeToggle, LinkPreview | kol-framework |
| StickyNavCard | kol-content |
| LED, JackSocket, FlipToggle | kol-hardware |
| TagPath | kol-workshop |
| KeyBar, RailGrip | kol-terminal |
| StudioCreateAction | kol-shell |
| SliderTrack | none; a part of the Slider master |

## Trashed

Trashed 2026-12-23. On `_trash`, section `_Atoms trashed 2026-12-23` (`4027:211192`), each renamed with `_`: Pill, SizeChip, ThemeTile, Delta, ValueField, SectionFooter, SpecimenSample, SpecimenRampRow, DocsTocRow, Example. SpecimenFontCard's master was already in `_stash`; its empty section (`3856:685`) is still on the Atoms page. Example (`3630:7774`) is to move to library--util.

Still used in the old file: Pill by ArticleHeader (6), ThemeTile by ReadingSettings (3), SpecimenSample by SpecimenFontSheet (9), SpecimenRampRow by SpecimenRampSection (96), DocsTocRow by DocsToc (19), Example by the example frames on Charts, Files and Workbox (24).
