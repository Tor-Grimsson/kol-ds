---
title: Showcase pages
type: reference
status: draft
created: 2026-12-24
updated: 2026-12-26
description: Showcase page frames in the rebuilt library
aliases:
  - figma showcase pages
  - showcase pages
tags:
  - domain/figma
  - domain/components
  - audience/agency-internal
sources:
  - apps/showcase/src/catalog.js
  - apps/showcase/src/content
  - apps/showcase/src/examples
related:
  - "[[INDEX|Figma]]"
  - "[[10-atoms|Atoms]]"
  - "[[09-style-pages|Style pages]]"
  - "[[15-sync-table|Sync table]]"
---

# Showcase pages

One frame per showcase page, in that page's section, right of the doc frames. File `pkH8n7uJB7rIZltD92GtFk`, unpublished. Built: Atoms `25:11`, Molecules `60:2961`, Organisms `114:7403`, Charts `163:8267`, Files `126:4330`, Workbox `163:8272`, and Alignment to Phone in their own table. All 96 pages in the catalog's `components` and `later` sections have a frame.

## Atoms

12 pages of 12, 76 examples of 76. Off is the largest difference from the browser in px, of a part in an example.

| Page | Frame | Section | Placed | In the `.md` | Off | Why, when over 1.2 |
|---|---|---|---|---|---|---|
| Avatar | `414:1653` | `26:2193` | 6 | 6 | 0.5 | |
| Badge | `414:2183` | `26:2159` | 8 | 8 | under 1.2 | |
| Button | `417:2244` | `26:1745` | 17 | 17 | 1.1 | |
| Checkbox | `417:3673` | `26:2088` | 5 | 5 | 1 | |
| ControlSlider | `417:4249` | `26:13406` | 7 | 7 | 69 | knob positions, see Limits |
| Divider | `417:4548` | `26:2149` | 4 | 4 | 0.5 | |
| IconLoader | `418:3395` | `26:13066` | 5 | 5 | 0 | |
| Kbd | `417:4664` | `26:2047` | 2 | 2 | 0.6 | |
| Progress | `418:3854` | `26:2208` | 9 | 9 | under 1.2 | |
| Switch | `418:4646` | `26:2120` | 3 | 3 | 0.9 | |
| Textarea | `418:4808` | `26:2059` | 5 | 5 | 0.3 | |
| Toggle | `418:5079` | `26:1971` | 5 | 5 | 1 | |

DividerLabel (`424:4423`) and VectorLoader (`424:18350`) are masters in the Divider and IconLoader sections.

## First molecules

Molecules, pages 1 to 20. 20 pages of 20 in the catalog's order, 113 examples of 113.

| Page | Frame | Section | Placed | In the `.md` | Off | Why, when over 1.2 |
|---|---|---|---|---|---|---|
| Accordion | `425:13844` | `51:17026` | 2 | 2 | 1 | |
| Alert | `425:14033` | `51:17055` | 4 | 4 | 1.1 | |
| Breadcrumb | `425:14394` | `51:17075` | 4 | 4 | 1.8 | text widths |
| ButtonGroup | `425:14636` | `51:17114` | 9 | 9 | 1.8 | text widths, a row of seven Buttons |
| Card | `427:14826` | `51:17367` | 2 | 2 | 0.5 | |
| Carousel | `427:15024` | `51:17386` | 3 | 3 | 0.6 | |
| CodeBlock | `431:18915` | `51:17415` | 18 | 18 | 1 | |
| Collapsible | `427:15347` | `51:17444` | 3 | 3 | 0.8 | |
| ContextMenu | `427:15553` | `51:17467` | 2 | 2 | 0.3 | |
| ControlGroup | `429:20264` | `51:17485` | 7 | 7 | 66 | knob positions, see Limits |
| ControlSliderGroup | `429:23300` | `51:17538` | 3 | 3 | 0.5 | the Level dots, 160 as the code; knob positions aside, see Limits |
| ControlsCard | `429:24018` | `51:17606` | 3 | 3 | not measured again | the label column was 2 off and is now 76, as the code; knob positions aside, see Limits |
| MenuDropdown | `427:15625` | `51:17654` | 2 | 2 | 0 | |
| EmptyState | `427:15801` | `51:17777` | 2 | 2 | 1.2 | |
| Input | `428:15589` | `51:17797` | 13 | 13 | 1.7 | text width of a Kbd |
| SegmentedField | `428:18153` | `51:18129` | 8 | 8 | 1 | |
| InputGroup | `427:15971` | `51:18187` | 5 | 5 | 1.7 | text width of the % sign |
| InputSuggest | `427:16760` | `51:18243` | 2 | 2 | 0.1 | |
| Item | `428:18916` | `51:18258` | 9 | 9 | 3.4 | equal-width figures cannot be set |
| LabeledControl | `429:17275` | `51:18342` | 12 | 12 | 1 | the Slider example aside, see Limits |

## Later molecules

Molecules, pages 21 to 40. 20 pages of 20 in the catalog's order, 91 examples of 91. MarkdownBody with its seven parts and MenuItem were built as masters afterwards, and their examples placed again.

| Page | Frame | Section | Placed | In the `.md` | Off | Why, when over 1.2 |
|---|---|---|---|---|---|---|
| LinkPreview, titled Link Preview | `443:22034` | `26:2282` | 2 | 2 | 0 | |
| Media | `448:24209` | `51:18476` | 7 | 7 | 0.4 | knob positions aside, see Limits |
| Menu | `443:20714` | `51:18550` | 6 | 6 | 0.5 | |
| MenuBar | `446:22761` | `51:18683` | 3 | 3 | 2.5 | text widths |
| MenuNavigation | `443:21851` | `51:18725` | 2 | 2 | 1.2 | |
| MenuSelect | `441:20084` | `51:18819` | 9 | 9 | 0.5 | |
| NavRow | `443:23200` | `51:18924` | 2 | 2 | 3.4 | equal-width figures cannot be set |
| Pagination | `443:22738` | `51:18946` | 3 | 3 | 2.8 | equal-width figures, text widths |
| PopoverPanel | `441:21613` | `51:18967` | 3 | 3 | 2.5 | text widths |
| RadioGroup | `444:23140` | `51:18978` | 6 | 6 | 1.2 | |
| Resizable | `446:22312` | `51:19080` | 5 | 5 | 0.8 | |
| Rich text | `448:24882` | `51:19163` | 10 | 10 | 2 | the line of a figure's label |
| ScrollArea | `446:22551` | `51:19192` | 3 | 3 | 0 | |
| Skeleton | `444:21561` | `51:19309` | 6 | 6 | 0 | |
| Stepper | `444:21187` | `51:19315` | 4 | 4 | 0.5 | |
| TabsRow | `444:22756` | `51:19335` | 4 | 4 | 1.4 | text widths |
| Toast | `441:22050` | `51:19386` | 2 | 2 | 1.7 | text widths |
| ToggleGroup | `444:22047` | `51:19399` | 6 | 6 | 1.9 | text widths |
| Tooltip | `441:21839` | `51:19433` | 3 | 3 | 2.7 | text widths |
| Tree | `446:24211` | `51:19447` | 5 | 5 | 1.7 | equal-width figures |

What stands in for something:

| Page | Example | Drawn with |
|---|---|---|
| Rich text | Pull-out | a plain div in the `.jsx`, so text layers |
| Rich text | Lists | the browser's own 13 task box is the 16 Checkbox |
| Media, Menu, MenuSelect, PopoverPanel, LinkPreview | those that open on press or hover | closed, as the page first shows them |

## Organisms

7 pages of 7 in the catalog's order, 35 examples of 35, on page `114:7403`. No new master.

| Page | Frame | Section | Placed | In the `.md` | Off | Why, when over 1.2 |
|---|---|---|---|---|---|---|
| AlertDialog | `456:4154` | `51:28817` | 2 | 2 | 1.5 | text widths |
| CommandOverlay | `456:4301` | `51:28843` | 3 | 3 | 1 | |
| DatePicker | `456:5187` | `51:28984` | 8 | 8 | 2.1 | equal-width figures cannot be set |
| ModalShell | `456:6000` | `51:29077` | 9 | 9 | 1.4 | text widths |
| Questionnaire | `456:6653` | `51:29099` | 2 | 2 | 0.6 | |
| Rail | `458:6447` | `51:29119` | 8 | 8 | 1.7 | text widths, a row of four Buttons |
| Table | `458:8348` | `51:29546` | 3 | 3 | 1.7 | text widths |

## Three groups

Charts, Files and Workbox. 3 pages of 3, 25 examples of 25. No new master.

| Page | Frame | Section | Placed | In the `.md` | Off | Why, when over 1.2 |
|---|---|---|---|---|---|---|
| Chart, on Charts `163:8267` | `459:2221` | `163:8268` | 13 | 13 | 6.5 | a badge of three texts on Funnel; 5 on Heat map's hours, equal-width figures |
| Files, on Files `126:4330` | `462:3363` | `163:8269` | 4 | 4 | under 1.2 | |
| Schedule, on Workbox `163:8272` | `461:1860` | `163:8273` | 8 | 8 | 1.4 | equal-width figures |

AlertDialog, CommandOverlay, DatePicker, ModalShell and Rail are drawn closed where they open on press, as the page first shows them. Sparkline's rows and ProportionBar's bars are slots, so Chart draws each example's own data.

## Other groups

Alignment to Phone. 34 pages of 34 in the catalog's order, 102 examples of 102. With these the file holds a frame for all 96 showcase pages.

| Group | Page | Frame | Section | Placed | In the `.md` | Off | Why, when over 1.2 |
|---|---|---|---|---|---|---|---|
| Alignment `60:2962` | AlignmentGrid | `472:693` | `51:62640` | 2 | 2 | 0.2 |  |
| Alignment `60:2962` | OriginPicker | `472:1184` | `26:12406` | 3 | 3 | under 1.2 | Flow keeps the master's centre pick |
| Alignment `60:2962` | TransformationsPanel | `472:1552` | `51:47952` | 1 | 1 | 2 | text widths |
| Bezier `60:2963` | Bezier | `474:1782` | `26:2328` | 3 | 3 | 0.4 |  |
| Bezier `60:2963` | PathNodeOverlay | `474:2187` | `51:47991` | 1 | 1 | 0.2 |  |
| Canvas `126:4331` | Canvas | `476:945` | `51:48015` | 2 | 2 | 4 | equal-width figures cannot be set |
| Canvas `126:4331` | CanvasGuides | `476:1348` | `51:48026` | 2 | 2 | 0.5 |  |
| Canvas `126:4331` | CanvasRuler | `476:1603` | `51:48040` | 3 | 3 | 0.5 |  |
| Canvas `126:4331` | SelectionMeasure | `478:1110` | `51:48269` | 2 | 2 | 2 | the size label hangs from its foot and grows with the size mode |
| Canvas `126:4331` | TabsDocument | `478:1463` | `51:62654` | 2 | 2 | 0.5 |  |
| Canvas `126:4331` | ToolRail | `478:2393` | `51:62717` | 5 | 5 | 0.8 |  |
| Canvas `126:4331` | ZoomBar | `584:1843` | `584:1784` | 2 | 2 | under 1 |  |
| Color `126:4332` | PickerFill | `484:8515` | `51:48305` | 12 | 12 | 3.3 | equal-width figures; knob positions aside, see Limits |
| Color `126:4332` | Eyedropper | `482:3671` | `51:62787` | 2 | 2 | 0.4 |  |
| Color `126:4332` | PaletteGenerator | `482:4149` | `51:48596` | 2 | 2 | under 1.2 | the palette aside: the code rolls a random one on every load |
| Color `126:4332` | Swatch | `482:2985` | `51:62795` | 11 | 11 | 3 | the ramp's anchor dot |
| Color `126:4332` | SwatchStack | `482:3551` | `51:62811` | 3 | 3 | 0.8 |  |
| Stroke `126:4333` | Stroke | `485:2011` | `51:48644` | 5 | 5 | 0.9 |  |
| Functions `60:2964` | FunctionPlot | `487:227` | `26:2304` | 3 | 3 | 0 |  |
| Analog `60:2965` | ControlKnob | `488:9804` | `51:20890` | 7 | 7 | 0.8 | pointer angle aside, see Limits |
| Analog `60:2965` | ControlKnobGroup | `489:2601` | `51:21480` | 3 | 3 | 0.3 | pointer angle and lit arc aside, see Limits |
| Analog `60:2965` | FlipToggle | `489:3412` | `26:2454` | 2 | 2 | 1.7 | the I on the rocker |
| Analog `60:2965` | JackSocket | `489:3602` | `26:2424` | 3 | 3 | under 1.2 | knob positions aside, see Limits |
| Analog `60:2965` | LED | `489:3769` | `26:2388` | 2 | 2 | 0.1 |  |
| Analog `60:2965` | XYPad | `489:3868` | `26:2294` | 2 | 2 | 0.8 |  |
| Time `126:4334` | Timecode | `490:757` | `151:61500` | 2 | 2 | 0.4 |  |
| Time `126:4334` | TimelineDock | `490:1058` | `51:48687` | 2 | 2 | 1.7 | text widths |
| Time `126:4334` | TimeStrip | `490:1382` | `51:48721` | 2 | 2 | under 1.2 |  |
| Time `126:4334` | Transport | `490:1678` | `51:48755` | 2 | 2 | 0.2 |  |
| Foundry `163:8275` | GlyphMetrics | `491:1186` | `51:62868` | 2 | 2 | 5.3 | equal-width figures cannot be set |
| Foundry `163:8275` | TypeTester | `492:3027` | `51:63033` | 2 | 2 | under 1.2 |  |
| Foundry `163:8275` | VariableLoader | `492:4874` | `51:63066` | 2 | 2 | under 1.2 |  |
| Foundry `163:8275` | VariablePlayer | `492:5273` | `51:63102` | 2 | 2 | 2 | the width of the large word: Figma has no optical size axis for it |
| Phone `126:4335` | PhoneRail | `492:6577` | `51:48773` | 2 | 3 | 1.3 | text widths; the list screen added 2026-12-26, its frame not measured; `phone-nav` is not drawn |
| Phone `126:4335` | PhoneScreen | `674:2828` | `665:1089` | 4 | 2 | not measured | the masters are within 1; each example is drawn twice, its second tab and its open window |

Added 2026-12-26 with the masters for them. The masters are within 1 of the browser; the frames were compared by eye.

| Group | Page | Frame | Section | Placed | In the `.md` |
|---|---|---|---|---|---|
| Atoms `25:11` | Text | `672:25617` | `672:25367` | 2 | 2 |
| Molecules `60:2961` | CardSection | `672:26566` | `672:25368` | 1 | 1 |
| Molecules `60:2961` | NavGroup | `672:27055` | `672:25369` | 1 | 1 |
| Layouts `126:4336` | OutputFrame | `672:27506` | `672:25370` | 1 | 1 |

What keeps the master's own drawing:

| Page | Drawn |
|---|---|
| PickerFill | the colour field, the hue and alpha strips and their thumbs |
| PaletteGenerator | one palette, its colours, hex values, thumb places and role order |
| ControlKnob, ControlKnobGroup, JackSocket | the pointer straight up, the arc lit to the middle |
| OriginPicker, Flow | the middle point picked |
| PickerFill, Stroke, ToolRail and others that open on press | closed, as the page first shows them |

Bezier's curve, FunctionPlot's plot, XYPad's pad, CanvasRuler's ticks, CanvasGuides' lines and TimelineDock's ruler and lanes are slots, so each example draws its own.

## Frame

```text
Avatar              frame, named as the page, 768 wide, height hugs, clipped
  header            title and description
    title
    description
  Example           one per example, 640 wide, in the page's order
    preview         the slot: the real parts
```

| Layer | Set to |
|---|---|
| Page frame | vertical, padding 64 (`space/64`), gap 40 (`space/40`), fill `surface/secondary` |
| `header` | vertical, gap 12 (`space/12`), fills the width |
| `title` | Inter Medium, `ramp/H5` 32/36, `surface/on-primary` |
| `description` | Inter Regular, `ramp/T4` 16/24, `fg/64` |
| Place | y 200, 200 right of the last doc frame |
| Section | 968 wider, then every section after it moved to keep 200 |

`surface/secondary` is the showcase's own page colour. On `surface/sunken` outlines and tracks vanish in light. The file has no text style above 16, so the title and description use the type variables.

Usage, Installation and Props are not drawn.

## Example

`Example` is library--util's, key `ea77cd5cf06143ac1ed15b8da1e5ba7d287b25d3`. Never a copy.

| Part | How |
|---|---|
| Title, text | `title` and `text`, verbatim. The first example has neither: `showTitle` and `showText` off |
| Light and dark | title `surface/on-primary`, text `fg/64` and preview `surface/sunken` are bound to this file's own `color` collection, so they follow its mode. Fixed in library--util 2026-12-24, and all 464 instances here are on that version |
| Code word in the text | TG Rot Mono Variable 12, `fg/80`, without its backticks |
| Preview height | its height collection: 288, 384 or 480, as the browser shows |
| Preview fill | `surface/secondary`, set on the instance. The browser's is 161616 in dark and white in light, and no variable is both, so in dark a part filled with `surface/secondary` shows no edge |
| Content taller than the preview | starts 32 from the top and is cut at the foot, as the browser |
| Code | the first lines of the `.jsx`, typed into the `source` and `numbers` layers |
| One part | straight in the slot |
| Several parts | in one auto-layout frame named `demo`, which is the `.jsx`'s own div |

## Parts

The showcase is comfortable and the masters are compact, so the difference is set on the instance. Every value is measured in the browser.

| Part | On the instance |
|---|---|
| Any control | its `size` mode: xs, sm, md, lg |
| Button | md 14/18 and radius 8, xs and sm 12/16 and radius 4, lg 16/21 |
| Tag, Kbd, Textarea | 12/16 |
| Progress | the run fills, the track's right padding is the rest |
| A 16 icon in a 32 Button | the icon's own `size` mode, sm |
| Kbd rows past three keys | Kbd instances in a row, KbdKeys holds three |

A layer inside an instance cannot be resized. Its padding, its fill or hug, its paints, its text and its variable modes can be set. Children put in a slot are free.

## Limits

| What | Effect |
|---|---|
| Slider knobs cannot be moved on an instance | the master's 50, or its fixed pair, is drawn: 69 off at 75, 36 at 20 and 80 |
| Figma rounds a text's width up | up to about 1, and up to 1.8 where several stand in a row |
| Equal-width figures cannot be set | "12 of 30" in Item is 3.4 narrower |
| ControlKnob's and KnobPanel's pointer, and ControlKnobGroup's lit arc, cannot be turned on an instance | the master's angle is drawn |
| SegmentedField has four boxes at most | six are two instances side by side |
| Toggle has no pressed property | the pressed fill is set on the instance |
| `ctl/text` is 11 in every size mode | the code's own value is 11/16 at every size too. Only the showcase's comfortable setting draws 12, 12, 14 and 16, so the text size is set on the instance |
| In LabeledControl's Slider example the browser draws the slider 0 wide | drawn at the full 320 here; the fault is in the code |

What `Example` lacks:

- Its line and its code block take the old library's colours, so in light the code block stays dark. It reads.
- Its code and line numbers have no property, and the code has no syntax colours.
- Its preview ground is `surface/sunken`, the showcase's is `surface/secondary`.
- In dark its code ground is lighter than the browser's.
- Its View Code chevron stands after the words, the browser's before them.

## New page

1. Read its `.md` and each `.jsx`.
2. Render the page in the kolbox look, dark and light, and measure every example.
3. Build a master from the code for any part that has none, in that page's section.
4. Build the frame from the tables above, then move the sections back to 200 apart.
5. Compare each text with its source and each box with the browser, and look at the frame in dark and light.
6. Add its row here.
