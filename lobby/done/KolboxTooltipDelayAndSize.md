# The kolbox Tooltip waits a second before it shows, and its box is Figma's 24 high

**Staged:** 2026-11-28 · from a kol-fxr session
**Change:** `Tooltip variant="kolbox"` (kol-component `utilities/Popover.jsx`, `TooltipKolbox`) and its rule in kol-theme: a delay, a smaller box, a point

---

## The problem, in one case
The user, 2026-11-28, comparing fxr's tooltip with Figma's on the same button: *"there is a delay on the label and its much neater, ours is way too big and its almost instant"*.

Read from figma.com in Chrome's dev tools the same day:

| | Figma | kolbox today |
|---|---|---|
| shown after the pointer rests | 1029 ms measured (1 s) | at once |
| box | 24 high, padding 4 by 8, radius 5 | 28 high (`h-7`), padding 0 by 8, radius 4 |
| ground | `#1e1e1e` | `--kol-surface-primary` (`#1d2021`, a green cast) |
| text | 11 / 16, weight 450, letter spacing 0.005em, white, antialiased | 11 / 15 |
| point | 14 by 7, toward the control | none |
| place | under the control, 6 clear, centred; over it when there is no room | over the control, 4 clear |
| shadow | `0 5px 12px rgba(0,0,0,.35), 0 1px 3px rgba(0,0,0,.5)` | the kolbox surface's |

fxr has built its own (`src/editor/ui/Tip.jsx`) for its own parts meanwhile, so today fxr shows two tooltips: its own on the landing and the left strip, the DS's on every base part.

## The fix
`TooltipKolbox` takes the values in the Figma column: open after 1000 ms of rest (pointer or keyboard focus), close at once on leave, press or blur; once one tip has shown, the next control's tip opens at once if the pointer reaches it within about 500 ms (Figma's behaviour moving along a toolbar). The box, ground, text, point, place and shadow as measured. A `delay` prop (ms, default 1000) lets a caller set it.

## Rejected alternative
A delay passed by every caller. The delay is the tooltip's own manner, the same on every control, so it is the default and lives in the part.

## Definition of done
- [ ] A kolbox Tooltip is not in the DOM 600 ms after its trigger is hovered and is there by 1200 ms
- [ ] Its box is 24 high with 4 by 8 padding and radius 5 on `#1e1e1e`, the text 11 / 16 at 450
- [ ] It stands under its trigger, 6 clear, with the 14 by 7 point; over it when there is no room under
- [ ] Hovering a second trigger within 500 ms of leaving a shown tip opens the second at once
- [ ] The other variants are unchanged
- [ ] The version is named in the return, so fxr can bump and retire its `Tip.jsx`

## ✅ RESOLUTION — 2026-11-28, kol-theme 0.228.0 and kol-component 0.382.0

`Tooltip variant="kolbox"` opens after `delay` ms of rest (default 1000), at once when another tip closed under 500 ms ago, and closes at once on leave, press or blur. 24 high, padded 4 by 8, radius 5 (`--kol-radius-5`) on `--kol-kolbox-tooltip` (`#1e1e1e`, a kolbox-theme token), white 11 / 16 at 450 with 0.005em, Figma's two drops, a 14 by 7 point toward the trigger; under it 6 clear and centred, over it when there is no room. Measured: not in the DOM at 600 ms, present at 1200 ms; box 24, gap 6; the next trigger within 500 ms opened in 3 ms; gone on leave and on press; a 30 fps recording of a hover along a toolbar row watched.

Live on the registry: @kolkrabbi/kol-theme@0.228.0, @kolkrabbi/kol-component@0.382.0. Receipt returned to kol-fxr.
