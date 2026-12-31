---
component: SliderTouchDrag
source: kol-fxr/src/editor/phone/scrub.js#L1-L67
staged: 2026-12-17
status: draft
deps: [ControlSlider]
---

# SliderTouchDrag

From a kol-fxr session, on the user's word 2026-12-17. Built as a hook over KOL's slider; it belongs in the slider. The user's own report from his iPhone was that the sliders were too coarse and sat in boxes.

## Purpose
KOL's slider under a finger: precise on a track 300 wide, and it does not fight the page's scroll. A browser's range input moves at one speed only.

## Anatomy
KOL's slider row: the label above, a bare track the full width, the value at the end. The row takes the finger and the range input takes none.

## Variants
On touch only. The mouse and the keys stay as they are.

## Props

| prop | type | default | controls |
|---|---|---|---|
| onDragState | `(on) => void` | | Lets `PhoneRail` hide everything but this row |

## Styling
- Thumb 20; pressed area 44; the field behind the track clear, with no inner padding.
- While dragged the speed, for example "50 %", shows at the row's top right in 14, `--kol-oq-64`.

## States & interactions

| Finger off the track | Speed |
|---|---|
| to 16 px | full |
| at 40 px | half |
| at 120 px and over | a tenth |

Straight lines between.

- The drag moves the value from where it is; it does not jump to the finger. The track's width is the whole range.
- A tap sets the place tapped.
- It starts after 5 px, and only if the move is more sideways than up or down. Otherwise the page scrolls (`touch-action: pan-y`).
- A press on a button, a number field or a link in the row is left alone.

## Dependencies
KOL: the slider in `.control-slider`.

## Recreation notes
Ours writes the value with the input's native setter and an `input` event, because it stands outside the component. Inside KOL that goes: call `onChange`.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.1), kol-component Unreleased. In `Slider` (minimal and horizontal): on `pointer: coarse` the row takes the finger, `onChange` is called, `onDragState` brackets a drag, the row carries `data-slider-drag` and `data-slider-speed`. Measured at 390x844 with touch: 20% of the track moves 1.0, 0.5 and 0.11 of the range at 0, 40 and 120 off it; an up move of 120 scrolls the rail 88 to 113 and leaves the value.
