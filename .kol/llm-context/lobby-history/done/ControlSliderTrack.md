---
component: ControlSlider
source: kol-phrm/src/parts/SliderColor.jsx#L1-L36
staged: 2026-12-31
status: draft
deps: [ControlSlider, ControlGroup]
---

# ControlSliderTrack

## Purpose

`ControlSlider` takes a colored track: a gradient that says what each end does. Temperature runs from blue to yellow, tint from green to magenta. A change to a part KOL has, not a new part.

## What stops it today

Read in kol-component 0.484.0 and the current kol-theme source. `--kol-slider-track`, the one way to color the track, is used as a color stop inside a `linear-gradient` (`packages/theme/kol-components-atoms.css`, `.slider-black::-webkit-slider-runnable-track` and `::-moz-range-track`). A gradient is not a color, so the whole background is invalid and no track is drawn. No prop takes one either.

kol-phrm has its own `SliderColor` for this: a second native slider that copies KOL's handle, line and height by hand.

## Who else would use it

KOL draws colored strips by hand in two places: `UnitStrip` in `SpectrumControls.jsx` and `ChannelStrip` in `PickerColor.jsx`. They are thicker and have a ring for a handle, so they are not asked to move. `SliderStops` edits the stops of a gradient, which is another job. Any slider for hue, warmth or opacity in an app's rail would use this.

## Anatomy

As `ControlSlider`. Only the track's background changes.

## Variants

`simple` with one knob. `fader`, `scrub`, `panel` and `knobs={2}` are not asked for.

## Props

One new prop. The rest are `ControlSlider`'s.

| prop | type | default | controls |
|---|---|---|---|
| `track` | string, a CSS background | none | The whole track, end to end. With it there is no filled part, so `fillFrom` does nothing |

kol-phrm's two values:

- Temperature: `linear-gradient(to right, var(--kol-palette-blue), var(--kol-palette-yellow))`
- Tint: `linear-gradient(to right, var(--kol-palette-teal), var(--kol-palette-magenta))`

## Styling

- The line, handle and hit height stay `ControlSlider`'s: 2 high with round ends, 12, 24.
- One way to do it: a variable that replaces the whole background in both track rules, with today's gradient as its fallback, set by the prop. Without the prop nothing changes.

## States & interactions

As `ControlSlider`: arrow keys, Alt and a press back to `defaultValue`, the focus ring, disabled.

## Dependencies

It has to work inside a `ControlGroup`, as `ControlSlider` does: kol-phrm's row is a `LabeledControl` over a `ControlGroup` with the slider in it.

## Recreation notes

- When it ships, kol-phrm's `SliderColor` is retired and its `SliderRow` passes `track` on.

## Definition of done

- [ ] `<ControlSlider track="linear-gradient(...)" />` draws the gradient from end to end, in WebKit, Chrome and Firefox
- [ ] A slider without `track` looks as it did
- [ ] It works in a `ControlGroup`

## ✅ RESOLUTION: 2026-12-31

`ControlSlider` takes `track`, a colour or a gradient, and paints the track with it. Seen in the showcase with a temperature and a tint gradient.

Shipped in kol-component 0.485.0, kol-theme 0.319.0.
