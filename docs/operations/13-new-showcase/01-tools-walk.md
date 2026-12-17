---
title: The Tools walk
type: reference
status: draft
created: 2026-12-16
updated: 2026-12-16
description: His walk of the Tools pages
aliases:
  - tools-walk
tags:
  - domain/showcase
  - domain/components
related:
  - "[[INDEX|The new showcase]]"
  - "[[02-core-walk|The Core walk]]"
  - "[[03-third-walk|The third walk]]"
  - "[[../../documentation/03-components/00-taxonomy|Component taxonomy]]"
---

# The Tools walk

His walk through the Tools pages on 2026-12-16. His words are quoted whole, with his pictures under them. Above each quote is the group the part goes to. Nothing here is built.

## The groups

| Group | Parts |
|---|---|
| **Core** | Atoms, molecules, organisms, Calendar |
| **Workbox** | CalendarDay, CalendarWeek, CalendarMonth and CalendarTimeline |
| **Tree** (was Layers, see [[02-core-walk\|the Core walk]]) | AddLayerButton, LayerStack |
| **Alignment** | AlignmentGrid, OriginPicker, TransformationsPanel |
| **Bezier** | BezierPathEditor, CurveOverlay, PathNodeOverlay |
| **Canvas** | CanvasGuides and CanvasRuler, SelectionMeasure, ToolRail, ZoomReadout |
| **Color** | ColorPickerPopover and ColorSwatch, EyedropPick, PaletteBody, PopoverPaint and PopoverSolid, SliderStops, SwatchStack |
| **Stroke** | PopoverStroke, StrokePanel |
| **Functions** | FunctionPlot |
| **Analog** | Knob, XYPad |
| **Time** | Timecode, TimelineDock and TimeStrip |
| **Foundry** | TypeTester |
| **No page** | CurveEditor, EffectChips, GlyphCell |

## The parts

### 1. Core

**Group:** Core. Core is atoms, molecules and organisms, the things a good UI library has.

> I dont get the grouping though.

> If I remember correctly, we had 1. CORE which was atmoic?

> so all your basic things, basically what you'd find in shadcn or any decent ui library?

### 2. Calendar

**Group:** Core. The Calendar group goes. The small Calendar and the date picker are organisms in Core.

**Note:** MenuDatePicker becomes `DatePicker` (my suggestion, shadcn calls it that).

> 2. then after CORE we decided on groups, but calendar was not a group [Image #246] it would have been a part of A. organism? like shadcn date picker [Image #247] which arguably is 'calendar'

![[_assets/tools-walk/246-calendar-group.png|480]]
![[_assets/tools-walk/247-shadcn-date-picker.png|480]]

### 3. CalendarDay, CalendarWeek, CalendarMonth and CalendarTimeline

**Group:** Workbox. One component with four views, beside the task, note and database parts.

**Note:** Workbox draws only the week today. The name Calendar is taken by the small one, so I suggest `Schedule`.

> then CalendarDay, CalendarMonth CalendarTimeline and CalendarWeek is actually a set in the dashboard we ship to record in folio in kol-webstie called 'workbox'?

> so either it would be part of workbox along with like task tracker, note taker, even database viewer, just balbla whatever dashboard is. but it would also always be one component with 4 view, not 4 components.

### 4. Tools

**Group:** No page. The Tools group goes; every part below has its own group.

**Note:** You called the list "fine at least for now" on 2026-12-16. It had seven groups, and I put them on the site as one pile.

> then we have all of a sudden tools? [Image #248] who allowed this? what is this? [Image #249]

![[_assets/tools-walk/248-tools-list.png|480]]
![[_assets/tools-walk/249-add-layer-button.png|480]]

### 5. AddLayerButton

**Group:** Tree. No part and no page of its own. LayerStack draws it with a plain icon button.

**Note:** Other buttons made for one purpose: CloseButton, CopyButton, RowMenuButton, ButtonGrip, RailTrigger, ThemeToggle and hardware's IconButton. Each is read the same way.

> add a layer button, is not a component in my books, its just a icon button. I dont know how many sigle buttons with only a single icon and  a single purpose we have but its quite a few and its anoyying as fuck. like add a layer should be a defined component in the component of layer window, and there it wold also just pull in a frequently used icon button as its skin, not individually named and shipped fucking 'addlayerbutton' FUCK MY LIFE.

### 6. AlignmentGrid

**Group:** Alignment. Grouped with OriginPicker.

**Note:** The blue square is only my sample showing what the buttons do. The six buttons are in fxr: the align row in its right rail.

> [Image #252] I cant find the one with blue, but I dont know either why you made it so big? or why you grouped it with alignment button group? ah now I see, ok makes sense. But where is it used? I dont find it in fxr, but these should probbaly also be a part of alignment tools? [Image #250] [Image #251]

![[_assets/tools-walk/252-alignment-grid.png|480]]
![[_assets/tools-walk/250-figma-origin-dots.png|480]]
![[_assets/tools-walk/251-figma-align-box.png|480]]

### 7. BezierPathEditor

**Group:** Bezier. Named `Bezier`. Fills the view, gets a reset and the three mirroring choices; pen and bend go in this group.

**Note:** fxr's code turns on Bend while Command is held in node mode, and its rail has the three mirroring choices. I read that, I did not try it; if it fails for you, it is a bug in fxr.

> [Image #253] bezier path editor , maybe just 'bezier'? can A fill the view. B. have a reset option C. needs the bezier curve mirroring options like [Image #254] these are  the BEZIER. the bend is also related, [Image #255] [Image #256] this comes up when you hold down command in node mode in figma, but fxr hasnt picked it up yet. 
>
> the pen tool i might also put in berzier group? just to say , these are vecotr nodes, how you make them, break them and curve them. [Image #257]

![[_assets/tools-walk/253-bezier-path-editor.png|480]]
![[_assets/tools-walk/254-figma-mirroring.png|480]]
![[_assets/tools-walk/255-figma-bend.png|480]]
![[_assets/tools-walk/256-figma-bend-cursor.png|480]]
![[_assets/tools-walk/257-figma-pen.png|480]]

### 8. CanvasGuides and CanvasRuler

**Group:** Canvas. One group with Canvas.

> CanvasGudies, [Image #258] immedietly group with CanvasRulers and CANVAS.

![[_assets/tools-walk/258-canvas-guides.png|480]]

### 9. ColorPickerPopover and ColorSwatch

**Group:** Color. Named `ColorPicker` and `Swatch`. The border goes.

**Note:** Yes, it is a different one: an older picker. fxr uses PopoverPaint.

> ColorPickerPopover need to loose the border, and this is a different component then the fxr color picker? [Image #259]?? -- also just group colorswatch in there. also just call colorswatch 'Swatch' and 'ColorPickerPopover' ColorPicker?

![[_assets/tools-walk/259-fxr-color-picker.png|480]]

### 10. CurveEditor

**Group:** No page. Becomes an example of a `ControlsCard`: a thumbnail, a dropdown and fields.

**Note:** Nothing uses it today.

> [Image #260] Cuver editor, right and while I appload this forr tickling my fancy math bone, lets just break it down. its a card with thumbnail and labelled dropdown and 3x inputs. isnt there another name for that?
>
> I could see this as a special 'control' card, but specifically curve editing? nope.

![[_assets/tools-walk/260-curve-editor.png|480]]

### 11. CurveOverlay

**Group:** Bezier. Joined with Bezier.

**Note:** Nothing uses it today.

> [Image #261] curve overlay JOIN WITH BEZIER

![[_assets/tools-walk/261-curve-overlay.png|480]]

### 12. EffectChips

**Group:** No page. It is a Dropdown. fxr's labs take Dropdown, then this retires.

> [Image #262] THIS IS A DROPDOWN, nothing else...

![[_assets/tools-walk/262-effect-chips.png|480]]

### 13. EyedropPick

**Group:** Color. Named `Eyedropper` (my pick of the simple names).

> [Image #263] EyedropPick? this group with COLOR , and its just like eyedrop, or colorSample or whatever. somethign SIMPLE.

![[_assets/tools-walk/263-eyedrop-pick.png|480]]

### 14. FunctionPlot

**Group:** Functions. Grouped with envelopes and other values over time. The preview fills its card.

**Note:** fxr's labs use it. EnvelopeGenerator and SignalScope in kol-hardware are the first company for it.

> [Image #264] terrible use of card space. this Function plot, probably group it with other math functins envelopes, x over time things youd find in monitor mirror and fxr labs?

![[_assets/tools-walk/264-function-plot.png|480]]

### 15. GlyphCell

**Group:** No page. Off the site. It is a piece of fxr's type lab.

**Note:** KOL's LeftBar draws it too, so the code stays until that is moved.

> [Image #265] GlyphCell this is funny, I mean isnt this just a segmentedfield? and why does it need to ship as some fancy independant 'glyphcell'? its stupid, it should just live in the typelabs tool of fxr. it serves no other purpose then glorified view layer?

![[_assets/tools-walk/265-glyph-cell.png|480]]

### 16. Knob

**Group:** Analog. Knobs, dials, jacks, cables, lights and trigger buttons together.

**Note:** Most of them are in kol-hardware already: Knob, Fader, KnobCv, SliderCv, JackSocket, LED, PatchCableOverlay, FlipToggle and RockerSwitch.

> ok Knob is dial control, I would probs take all 'analog' emulated controls togehter, knobs, dials, jacks/cv in and outs, chords, LED light indicatord, trigger buttons, etc. basically MONITOR and MIRROR.

### 17. LayerStack

**Group:** Tree, as its layers example, with no page of its own. It owns the add button.

> Layer stack AGAIN why wouldnt this f.e. group or own 'ADDLAYER'?

### 18. OriginPicker

**Group:** Alignment. Grouped with AlignmentGrid.

> [Image #266] originpicker group with alignment tools

![[_assets/tools-walk/266-origin-picker.png|480]]

### 19. PaletteBody

**Group:** Color. Rebuilt: button groups, split buttons, and a color spectrum with flags you drag to tune the palette.

**Note:** Named `PaletteGenerator` (my suggestion). PaletteHarmonyWheel already draws hue handles on a ring and can be the start.

> [Image #267] I mean PaletteBody.. this def needs work, I would use button groups, split buttons, I would use actual color spectrum to place flags on to tune the palette. Then I'd probably group it with other ColorGenerator components.

![[_assets/tools-walk/267-palette-body.png|480]]

### 20. PathNodeOverlay

**Group:** Bezier. Grouped with Bezier.

**Note:** This is the one fxr edits its paths with.

> [Image #268] PathNodeOverlay group with BEZIER

![[_assets/tools-walk/268-path-node-overlay.png|480]]

### 21. PopoverPaint and PopoverSolid

**Group:** Color. Merged into `ColorPicker`. The empty space above, where the tabs were, goes.

**Note:** PopoverSolid is PopoverPaint with one color kind.

> here we go, [Image #269] this is a color picker, just more recent, merge with colorpicker, also loose the space above where it held some tabsrow? [Image #270] PopoverSolid? COMMON BRUHHH...

![[_assets/tools-walk/269-popover-paint.png|480]]
![[_assets/tools-walk/270-popover-solid.png|480]]

### 22. PopoverStroke

**Group:** Stroke. Named `Stroke`, with StrokePanel and the stroke section of fxr's rail.

> [Image #271] PopoverStroke no, this is just stroke, and group with other stroke related? like the stroke section in the fxr rail? [Image #272] [Image #273] - lets group that togheter?

![[_assets/tools-walk/271-popover-stroke.png|480]]
![[_assets/tools-walk/272-rail-stroke.png|480]]
![[_assets/tools-walk/273-rail-stroke-settings.png|480]]

### 23. SelectionMeasure

**Group:** Canvas. Grouped with Canvas.

**Note:** "Orbit field" is only the sample name on my box.

> [Image #274] orbit fields, group this with canvas probably?

![[_assets/tools-walk/274-selection-measure.png|480]]

### 24. SliderStops

**Group:** Color. In Color, as the gradient part of the picker.

**Note:** PopoverPaint already draws it for gradients.

> [Image #275] Slider stop, group with color or gradient, I dunno logical to be color?

![[_assets/tools-walk/275-slider-stops.png|480]]

### 25. StrokePanel

**Group:** Stroke. With PopoverStroke, one page.

> [Image #276] see more strokes 'StrokePanel' group with PopoverStroke?

![[_assets/tools-walk/276-stroke-panel.png|480]]

### 26. SwatchStack

**Group:** Color. In Color.

> [Image #277] SwatchStack = Color

![[_assets/tools-walk/277-swatch-stack.png|480]]

### 27. Timecode

**Group:** Time. First part of the time group.

**Note:** I suggest the name Time. Transcode means turning a video file into another format.

> [Image #278] Timecode = Transcode Group, there will be more

![[_assets/tools-walk/278-timecode.png|480]]

### 28. TimelineDock and TimeStrip

**Group:** Time. Same group as Timecode.

> [Image #279] = Transcode Group? I guess we could call it Time Control? nah Transcode Control?
> [Image #280] - time strip, same TIME group.

![[_assets/tools-walk/279-timeline-dock.png|480]]
![[_assets/tools-walk/280-time-strip.png|480]]

### 29. ToolRail

**Group:** Canvas. Grouped with Canvas, name kept.

**Note:** It is the bar of tools at the bottom of fxr. fxr's own files call it ToolDock.

> [Image #281] Toolrail, what are these, we had a different name Toolbar? anyway I would group with canvas maybe? or just Toolrail/bar?

![[_assets/tools-walk/281-tool-rail.png|480]]

### 30. TransformationsPanel

**Group:** Alignment. Split: the align buttons are AlignmentGrid, the rest is transform. It is built from ButtonGroup and Stepper, with solid icons.

**Note:** fxr's type lab uses it.

> [Image #282] TransformationsPanel, this might be alignment group? or we seperate what is transform controls, and what are alignment controls. mainly its just a bunch of buttons, nothing fancy, nothing we havent seen before? its even all outline, so wrong icons. it could just merge with other components.

![[_assets/tools-walk/282-transformations-panel.png|480]]

### 31. TypeTester

**Group:** Foundry. Grouped with the parts that show a font: the variable player, the variable loader and the glyph view with its metrics. Redrawn on the `ControlsCard`.

**Note:** Yes, it is the website's. The other parts are in kol-website and come over: VariableFontSection, TypefaceVariablePreview, GlyphMetricsGrid and GlyphMetricsSection.

> TypeTester [Image #283] again this might be cool as the 'ControlsCard' which might always have a thumbnail viewer of sort, + some dropdown and some slider+inputs.. but this is terrible in so many ways. Ugly slider, no gap between to containers, just ugly treatment.. ohh typetester from website? I would group it with FOUNDRY components, as in font display, not font creation. 
> so f.e. the variable player, and the variable loader, and the glyphs viewer with the x heigh ascender descender, that pulls the metrics and layes a nice card. and more.

![[_assets/tools-walk/283-type-tester.png|480]]

### 32. XYPad

**Group:** Analog. With the Knob.

> [Image #284] XY pad, id put this on analog controls.

![[_assets/tools-walk/284-xy-pad.png|480]]

### 33. ZoomReadout

**Group:** Canvas. No page of its own. It is a piece of Canvas.

> [Image #285] Zoom readout, this is a werid name, I would group it with canvas? probably, or layers? dunno, some view maybe? I dont see this earning its own component space. you have to think, where wo8ld anyone ever go and search for a 'ZoomReadout' component for 'my project' it just wouldnt happen, not as an individual piece, but as part of a whole, sure.

![[_assets/tools-walk/285-zoom-readout.png|480]]

## Small buttons

| Button | Outcome |
|---|---|
| AddLayerButton | Gone. LayerStack draws its own add button |
| EffectChips | Goes when fxr's labs take Dropdown |
| CloseButton | Kept. It has a bare look and a round one over media, and fxr uses it |
| CopyButton | Kept. It copies and confirms with a check |
| RowMenuButton | Kept. It shows on touch only |
| ButtonGrip | Kept. It drags a row and moves it with the arrow keys |
| RailTrigger | Kept. It opens the whole navigation |
| ThemeToggle | Kept. It switches the theme and its icon rolls |
| IconButton (hardware) | Kept. It is a panel key with a light, and kol-monitor uses it |

## Last word

> I fucking finished the list, layall of these points out in a document, this is sacred scroll /p
