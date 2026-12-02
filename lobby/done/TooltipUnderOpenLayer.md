# A tooltip opens beside a menu that is already open

**Staged:** 2026-11-29 · from a kol-fxr session (plan 77 W9)
**Change:** kol-component `utilities/Popover.jsx` (`TooltipOn`) and `utilities/layerStack.js`

---

## The problem, in one case
The user, 2026-11-29, in fxr: *"arent we overloading labels when i cant read the menu because of annoying labels are in the way? ... its not a one off, its consistently in the way of me reading ui names and titles"*. On Home with Create's menu open, resting 1 s on an icon button outside it (View options) opens that button's tip beside the menu, over the words the user is reading. Measured in fxr 2026-11-29: 23 of 26 menus tried. Most of these tips are the DS's own (the auto tip on icon-only Buttons, TabsRow, NavRail), so a consumer cannot reach them. fxr now passes `disabled={open}` on its own triggers as a stopgap.

## The fix
- `TooltipOn` does not open, and closes if open, while a popover layer that does not contain its trigger is open.
- `layerStack.js` has push and pop but no subscribe, and `PopoverLayer` and the floating-ui floats never push: have them push, add a subscribe, let `TooltipOn` read it.
- A trigger with `aria-expanded="true"` never opens its tip.

## Definition of done
- [ ] with a Menu, a Dropdown list, a PopoverPanel and a ModalDialog each open, 1 s on an icon button outside it: 0 tooltips
- [ ] an icon button inside the open window still shows its tip at the theme's delay
- [ ] a trigger with `aria-expanded="true"` shows none
- [ ] the version is named in the return, so fxr can bump and drop its `disabled={open}` call sites

## ✅ RESOLUTION — 2026-11-29 · kol-component@0.392.0

A tooltip does not open, and closes if open, while a layer opened after its trigger's own layer is open (Menu, Dropdown list, PopoverPanel, ModalDialog), or when its trigger has aria-expanded=true. A trigger inside the open layer still shows its tip. Note: a persistent window also silences tooltips outside it while it is open; useModal prompts, FullscreenOverlay and Rail do not register. Needs kol-theme 0.238.0.

**Remainder here:** none — kol-fxr bump kol-component@0.392.0 and kol-theme@0.238.0, drop the disabled={open} call sites.

