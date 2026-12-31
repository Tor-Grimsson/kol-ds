---
component: PhoneRail
source: kol-fxr/src/editor/phone/PhoneRail.jsx#L1-L131
staged: 2026-12-17
status: draft
deps: [TabsRow, AppFloatNav, SliderTouchDrag]
---

# PhoneRail

From a kol-fxr session, on the user's word 2026-12-17: the phone work was built there first because KOL was busy, and is sent up now that it is fixed. Built and in use on Labs and Morph under 768.

## Purpose
A phone screen's one rail. It lies over the stage and never beside it, so the picture never moves when the rail does. It replaces the desk's two rails stacked under the canvas.

## Anatomy
1. **Section**: `fixed inset-x-0 bottom-0 z-30 flex flex-col overflow-hidden rounded-t-[16px]`, its height set by the rest.
2. **Grab area** (`touch-none`), taking the drag:
   - handle button, 20 high, full width, with a bar 36 by 4, fully round
   - head row, 52 high, `flex items-center gap-1 px-2`: a slot for the screen's own controls
3. **Tabs slot**: `px-3 pb-2`, not drawn while a catalog is open.
4. **Body**: `min-h-0 flex-1 overflow-y-auto overscroll-contain`, foot padding `max(16px, env(safe-area-inset-bottom))`.

## Variants
Three rests.

| Rest | Height |
|---|---|
| `min` | 163: handle 20, head 52, and 91 left for the app's bottom bar, which shows only at this rest |
| `half` | 45 % of the window |
| `full` | Up to the foot of the top bar |

With a catalog the rail is at `full` and the catalog stands in the body's place.

## Props

| prop | type | default | controls |
|---|---|---|---|
| rest | `'min' \| 'half' \| 'full'` | `'half'` | The height |
| onRest | `(rest) => void` | | Asked for by a drag, a fling, a swipe or a tap on the handle |
| head | node | | The head row's controls |
| tabs | node | | The row under the head |
| catalog | node | `null` | Takes the body and the full height |
| onCloseCatalog | `() => void` | | A swipe down closes it |
| top | number or ref | | Where `full` ends |
| bottomClear | number | `91` | What `min` leaves for the bottom bar |
| label | string | `'Settings'` | The section's name |
| children | node | | The body |

## Styling
- `bg-surface-secondary`, shadow `0 -8px 24px rgb(0 0 0 / 0.24)`, handle bar `bg-(--kol-fg-24)`.
- Height moves over 200 ms `ease-out`, and not at all while dragged.
- **App-specific bits to DROP:** the rest kept per screen in `localStorage` (`fxr.phone.rest`), the shared store that hides the app's bar, and `topEdge()` reading `[data-phone-top]` from the document. The first two become `rest` and `onRest`; the third becomes `top`.

## States & interactions
- **Drag** on the grab area follows the finger from the sixth pixel. On release it goes to the nearest rest; faster than 0.6 px a ms it goes to `full` or `min`.
- **Tap on the handle** steps min, half, full, min.
- **Swipe down on the body** when it is scrolled to its top lowers the rail, as the handle does. The catalog's own head does this from any scroll.
- **Catalog**: 48 px down, or a fling, closes it.
- **One slider in focus:** while a slider is dragged the ground, the shadow, the grab area, the tabs and every other row go, and only that slider's row stays, on a ground of its own. The picture shows whole while it changes.
- A slider held by a finger stops the body's scroll and the rail's drag.
- The body stays mounted at `min`, invisible, so state and anything it registers are kept.
- The handle is named "Raise the settings" at `min`, else "Lower the settings".

## Dependencies
KOL: `TabsRow`, and `AppFloatNav variant="phone"` for the 91. Filed beside it: `SliderTouchDrag`, whose `on` drives the focus state.

## Recreation notes
Likely kol-shell, beside `MobileScreen`. Touch listeners on the body must be non-passive for `touchmove`, or the page scrolls under the drag. The rail must not change the stage's size: that is the point of it.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.1), kol-shell Unreleased. `PhoneRail` with `rest` and `onRest` (no storage), `top` a number or a ref, `bottomClear` 91; heights from the rail's own containing block, so it works in a frame. Measured at 390x844: rests 163, 380 (45%) and 792 (to the top bar's foot), the stage box the same at all three; one slider in focus clears the ground and the grab. Recording: `_local/tmp/312-goal-run/w6-phone-set/rail-and-slider.webm`.
