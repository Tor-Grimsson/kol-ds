---
title: Knobs and faders
type: reference
status: active
created: 2026-12-20
updated: 2026-12-20
description: Knob and fader pictures to draw ControlKnob from
aliases:
  - knob references
  - ControlKnob references
  - fader references
tags:
  - domain/research
  - domain/components
related:
  - "[[INDEX|research]]"
---

# Knobs and faders

References for `ControlKnob` and the standing `ControlSlider`. Nothing on this page is in the code yet.

## Agreed

| What | Agreed |
|---|---|
| Shapes first | Draw clean vectors. Metal, glow and volume can be added once the shapes are good |
| Sizes | `xs` 24, `sm` 32, `md` 40, `lg` 64 |
| What a size measures | Only the knob, the thing you actually turn. Rings, marks and numbers sit outside it |
| Movement | A control moves only while it is pressed and dragged, never on hover |

## Proposed

| Part | Idea | Pictures |
|---|---|---|
| Knob, `variant` | flat, ridged, scalloped, bar | [[#Clean vectors]], [[#Dark caps]], [[#Bar grips]] |
| Scale, `scale` | lines, dots, numbers, a filling arc, LED segments. Any knob takes any scale | [[#Clean vectors]], [[#Six scales]], [[#LED segments]] |
| Two points on the ring | Drag a low and a high point, and the knob then turns only between them | [[#Ring with a point]] |
| Wheel | A knob on its side, dragged sideways | [[#Thumbwheel]] |
| Fader | `ControlSlider` standing up, with a wide cap and the same `scale` | [[#Fader and switches]] |
| `dial` | Retire it. Only the showcase examples use it | |

## Shapes

### Clean vectors

The sheet to start from. Round, ridged, scalloped and eight-sided knobs, with lines, dots, numbers and arcs around them.

![[_assets/knobs/clean-vectors.png|900]]

### Dark caps

Ten caps in one style: grip bar, numbered skirt, brushed face, scalloped edge, pointer.

![[_assets/knobs/dark-caps.png|640]]

### Bar grips

A bar across a round base, with a colored tip that points at the value.

![[_assets/knobs/bar-grips.png|640]]

### Color caps

One knob in five cap colors, on dark and on light. The marks change color with the ground and the knob stays the same.

![[_assets/knobs/color-caps-dark.png|440]] ![[_assets/knobs/color-caps-light.png|440]]

### Thumbwheel

A knob turned on its side, so only the ridged edge shows.

![[_assets/knobs/thumbwheel.png|294]]

## Scales

### Six scales

Short marks, an arc with two ends, left and right, a segmented band, dots that grow, and an arc over part of the marks.

![[_assets/knobs/six-scales.png|640]]

### Fine ticks

Long marks with fine ones between them, from MIN to MAX.

![[_assets/knobs/metal-fine-ticks.png|440]]

### LED segments

Segments that light up to the value.

![[_assets/knobs/led-segments.png|440]]

### Lit ticks

Marks that light up to the value, with a ring around the knob.

![[_assets/knobs/lit-ticks-min-max.png|332]]

## Rings

### Ring with a point

A point that travels on the outer ring. With two points it becomes the range.

![[_assets/knobs/ring-with-point.png|426]]

### Ring with arrows

Dots, a ring and marks around one knob, with a step arrow on each side.

![[_assets/knobs/ring-with-arrows.png|440]]

## Faders

The fader and the switches.

A fader with a wide cap over numbered lines. Also levers, slide switches and a pointer knob.

![[_assets/knobs/fader-and-switches.png|640]]

## In KOL

Already drawn in KOL's own repos.

| Knob | Where |
|---|---|
| The first SymphonyMixer dial, with 51 marks | kol-mirror `_tmp/2026-10-14-pre-mixer-port/components/hall-of-mirrors/RotaryDial.jsx` |
| Ridged knob, selector, stepped, arc slider, metal fader, EQ bank | kol-mirror `src/pages/dev/Fronts.jsx` |
| `panel`, in monitor and mirror | `packages/hardware/src/value/ControlKnob.jsx` |
