---
component: SliderStops
source: kol-fxr/src/editor/ui/PopoverPaint.jsx#L296-L345
staged: 2026-12-03
status: draft
deps: [Slider]
---

# SliderStopsGradient

A multi-thumb bar over a gradient: each stop a keyboard slider, a press on the bar adds one, a drag off removes one. From kol-fxr plan 90 § 1.3 (gap 15); his answer: the gradient bar stands.

## Purpose
The gradient paint's stop bar in the paint popover: Figma's row of stops over the gradient they make.

## Why (fxr places)
- `src/editor/ui/PopoverPaint.jsx:331-343`: the bar `relative h-4 rounded-full touch-none`, background the stops' gradient; each stop a `span role="slider" tabIndex=0 aria-label="Stop N" aria-valuemin=0 aria-valuemax=100 aria-valuenow`, 14 square, radius 2, centred on its position, filled with its colour; ring `0 0 0 2px #fff, 0 0 0 3px` the accent when selected, else `rgba(0,0,0,0.35)`; dragged off (more than 32 px vertically, with more than 2 stops) it fades to 0.3 and is removed on release.
- `:296-301` (onBar): a press on the bar adds a stop at that position with the colour there, and selects it. `:302-319`: pointer capture drag, a transaction per drag. `:321-325`: Delete or Backspace removes a focused stop (at least 2 stay). No arrow keys today.

## KOL today (0.395.0)
- `packages/component/src/organisms/ColorPickerPopover.jsx:59-80` (ChannelStrip): one thumb on a gradient strip (16 high, round), a keyboard slider (arrows, Shift 10); one value only.
- `molecules/Slider.jsx` (`Slider`): one value. Nothing in `index.js` takes many thumbs.

## Anatomy
```
bar (gradient background, the caller's CSS)
  stop thumb x N (role slider)
```

## Variants
None.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `stops` | `[{ pos: 0..1, color }]` | | the thumbs |
| `background` | string | | the bar's CSS background (the caller builds the gradient) |
| `selected` | number | | the selected stop's index |
| `onSelect` | `(i) => void` | | a stop focused or pressed |
| `onChange` | `(stops) => void` | | positions moved (live) |
| `onAdd` | `(pos) => void` | | a press on the bar |
| `onRemove` | `(i) => void` | | dragged off or Delete; not offered below `min` |
| `min` | number | 2 | stops that always stay |
| `onCommit` | `() => void` | | a drag or key run ended (the host's undo step) |

## Styling
- Bar 16 high, fully round. Thumb 14, radius 2, its own colour, a 2 px ring in the surface's light ink then 1 px in the line ink, the accent when selected (fxr uses literal `#fff` and `rgba(0,0,0,0.35)`: tokens on recreation).
- Drop on recreation: the literals.

## States & interactions
- Thumb: rest, selected, focus, dragging, off (0.3, about to go).
- Keys on a focused thumb: Left and Right move 1 % (Shift 10 %), Delete or Backspace remove (above `min`). Arrow keys are new; fxr has only Delete today.

## Dependencies
Slider family; ChannelStrip's pointer code is the nearest to reuse.

## Recreation notes
- Name `SliderStops` leads with the family word (`Slider`).
- Acceptance: with three stops, Right on a focused stop moves its `aria-valuenow` by 1; pressing the bar calls `onAdd` with the press's position; dragging a stop 40 px down and releasing calls `onRemove`.

## Built

2026-12-03, kol-component 0.396.0 / kol-theme 0.241.0 (unpublished). New export `SliderStops` (packages/component/src/molecules/SliderStops.jsx); kol-theme `.kol-slider-stops-thumb` ring from tokens. Checked: Right moved aria-valuenow 50 to 51; a bar press added a stop at 25; a 40 px drag down faded to 0.3 and removed it on release. Decided for review: the line ring is `--kol-slider-stops-line` (unset black at 32 %); the host keeps stops unsorted.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

New export SliderStops: each stop a keyboard slider, a press on the bar adds, a drag 32 off removes. Holds no state. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

