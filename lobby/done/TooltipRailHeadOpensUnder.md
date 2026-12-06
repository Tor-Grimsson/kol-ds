# TooltipRailHeadOpensUnder — a tooltip in a rail's head opens under its trigger, not level at its left

**Staged:** 2026-12-06, from kol-fxr (plan 97 1.1)
**Change:** one branch in `packages/component/src/utilities/Popover.jsx` (TooltipOn), one attribute on RailHeader and on LabeledControlSection's head `end`.

## The problem, in one case

fxr's right rail top: the Preview/Play ButtonSplit beside Export. Pointing at the split's chevron, "Play options" opens level with the chevron at its left, on top of the play button (his picture, 2026-12-06: *"label still opens over componetns instead of under, Ive raised this 3 times before at least."*).

The cause is TooltipOn's rail rule: with no `placement`, a trigger inside `[data-rail]` gets its tip level and at its left, "so it never sits over a section's divider". That is right for a rail's rows and wrong for a rail's head, where buttons stand side by side and the tip covers the neighbour. fxr has seven `placement="bottom"` patches standing in for it, and kol-theme's `[data-theme-variant="kolbox"] .kol-btn-split--icon { --kol-tooltip-placement: bottom; }` covers one part only.

## The fix

- In TooltipOn's unset branch: when the trigger is inside `[data-rail-head]`, skip the rail rule and take the default (under, centred, over only when the window ends).
- RailHeader's root and LabeledControlSection's head (the row carrying `end`) carry `data-rail-head`. fxr puts it on its own rail tops.

## Definition of done

- [ ] A Tooltip with no `placement` whose trigger is in `[data-rail-head]` opens with its top at least `offset` below the trigger's bottom.
- [ ] A Tooltip in a rail's rows still opens level at the left, unchanged.
- [ ] RailHeader and LabeledControlSection's head carry `data-rail-head`.

## 🟠 Addressed — 2026-12-06 (built; 🟢 when kol-component 0.413.0 is published)

- `Popover.jsx` TooltipOn, unset branch: a trigger inside `[data-rail-head]` skips the rail rule and opens under, centred.
- `data-rail-head` on RailHeader's root (docked and plain) and on LabeledControlSection's head row (the rail head and the body head).
- Measured in Chrome, a 240 rail at the window's right: the head tip's top 142 against the trigger's bottom 136 (offset 6, under); a row tip level at the left (its right 1154 against the trigger's left 1160, centres level).
- kol-component 0.413.0, changelog written; validate 40 clean, build green. Publishing is his.
- fxr's seven `placement="bottom"` patches can go once fxr is on 0.413.0.

## ✅ RESOLUTION — 2026-12-06

Published: `@kolkrabbi/kol-component@0.413.0` (`npm view` lists it). All three lines of the definition of done measured in Chrome: the head tip 6 under its trigger, a row tip level at the left, `data-rail-head` on RailHeader and LabeledControlSection's head. Remainder at kol-fxr: bump to 0.413.0, put `data-rail-head` on its own rail tops, and drop its seven `placement="bottom"` patches.

