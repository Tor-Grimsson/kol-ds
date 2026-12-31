# The phone's file row and its presses on KOL's phone scale and margin, and `phone-check.js` on the current rules

**Staged:** 2026-12-31 · from a kol-sp3d session
**Change:** two class strings in one part, one ruling on ghost icon presses, two values in one tool

---

## The problem, in one case

kol-sp3d's Home on a phone is `ChassisHome` with nothing of its own in it. `tools/phone-check.js` counts 6 on it at 390 by 844, so an app that uses only KOL's parts cannot reach the 0 the phone page asks for. Counted in kol-component 0.480.0 and kol-shell 0.194.0; the lines below were read again in kol-component 0.484.0 and are unchanged.

| # | Counted | Where | Kind |
|---|---|---|---|
| 1 | `type`: the date under a file's name is 15 px | `packages/component/src/molecules/MobileFileRow.jsx:49` | The part is off the scale |
| 2 to 4 | `margin`: Menu at 354 to 386, and each file's More at 350 to 382. The margin ends at 374 | `packages/shell/src/PhonePage.jsx:34` (`-mr-3` on the last ghost icon button), `packages/shell/src/MobileFileList.jsx:39` (`-mr-2`) | The part and rule 1 disagree |
| 5 | `type`: the word New is 14 px | `tools/phone-check.js:19`, `SIZES = [10, 13, 16, 17]` | The check is behind rule 2, which allows 14 in a button |
| 6 | `radius`: New is fully round | `tools/phone-check.js:21`, `RADIUS = 12` | The check is behind rule 4, which says so itself |

The rules are in `docs/documentation/10-products/02-chassis/04-phone.md`, rules 1, 2 and 4.

## The fix

1. `MobileFileRow`, the row form: line 48 has `text-[17px] leading-[21px]` and line 49 has `text-[15px] leading-[18px]`, with no weight, so both draw at 400. The `card` form in the same file already takes `--kol-phone-text-2`, its line height and `--kol-phone-weight`. The row takes the phone tokens too: the second line `--kol-phone-text-2`. The name is on the scale at 17, but its weight of 400 is not one of the two in rule 2.
2. Ghost icon presses at the right edge: the negative margin puts the drawn icon near the margin and lets the press box pass it by 8 to 12. Rule 1 lets a control sit 1 px out. Either the rule and the check allow a ghost icon's box, or the two negative margins go. From here the first looks right, because nothing visible passes the margin.
3. `phone-check.js`: add 14 to `SIZES`, for the places rule 2 names, and make `radius` follow rule 4 or take it out.

## Rejected alternative

An override in kol-sp3d. It would reach into KOL's parts from outside, and every app with a phone Home has the same count.

## Definition of done

- [ ] `MobileFileRow`'s row form has no font size, line height or weight outside the phone scale
- [ ] Rule 1, `phone-check.js` and the two negative margins agree
- [ ] `phone-check.js` counts 0 for a 14 px word in a button and for a round button
- [ ] A `ChassisHome` with files and a New button counts 0 on a phone

## ✅ RESOLUTION: 2026-12-31

`MobileFileRow` takes its type from the phone tokens. A ghost icon button is measured by its icon, and `PhonePage`'s Menu button ends on the margin. `tools/phone-check.js` allows 14 only inside a button, a tab or a field, and no longer counts radius. The showcase's phone Home counts 0: sizes 10, 13, 16 and 17, weights 450 and 600.

Shipped in kol-component 0.485.0, kol-shell 0.195.0.
