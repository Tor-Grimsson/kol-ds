# A mouse click on a submenu row keeps the submenu open

**Staged:** 2026-12-31 · from a kol-sp3d session
**Change:** one handler in one file

---

## The problem, in one case

In kol-sp3d's Add menu the pointer goes onto Primitive and its submenu opens. The user clicks Primitive, as people do, and the submenu closes. It stays closed until the pointer moves on the row again.

Read in kol-component 0.484.0, `packages/component/src/molecules/MenuList.jsx`, the row with `flyout` and `beside`:

- line 90, `onPointerMove` opens the row's flyout when it is not the open one.
- line 91, `onClick` runs `setFlyout(open ? null : key)`. With a mouse the hover has opened it before the click, so the click always closes it.

It holds for every `Menu` with a submenu beside its row.

## The fix

A click by mouse opens the flyout and never closes it. Touch keeps the toggle, because no hover comes first there. Enter and ArrowRight already press the row only while it is closed (`Menu.jsx`, `onKeyDown`), so the keys do not change.

## Rejected alternative

A click that never closes, for touch too. A finger would then have no way to close a submenu but to press outside or pick another row.

## Definition of done

- [ ] With a mouse, hover then click on a submenu row leaves the submenu open
- [ ] With touch, a tap opens it and a second tap closes it
- [ ] Enter, ArrowRight and ArrowLeft work as before

## ✅ RESOLUTION: 2026-12-31

A submenu row in `MenuList` and `MenuItem` stays open on a mouse click after the hover opened it; a tap still opens and closes it. Seen in the showcase: hover, click and a second click all leave it open.

Shipped in kol-component 0.485.0.
