# MagnetoFaceLostTooltips — `ModuleMagneto` shows the three hover hints the rack's panel had

**Staged:** 2026-12-26, from a kol-monitor session (plan 20, module faces from kol-hardware)
**Change:** three tooltips in one file

---

## The problem, in one case

kol-monitor's Magneto panel wrapped three switches in `Tooltip` (`@kolkrabbi/kol-component/utilities/Popover`). `packages/hardware/src/modules/ModuleMagneto.jsx` in kol-hardware 0.15.0 has no tooltip on them, so a consumer that takes the face loses the hints. kol-monitor took the face on 2026-12-26; kol-fxr took it earlier and has the same gap.

The three labels, verbatim, and the switch each sat on:

- palette switch: `Palette: 70s / neon / mono`
- head order switch: `Head z-order: 1234 / 4321 / alternating`
- layer order switch: `Layer order: wet on top / mix (tbd) / dry on top (disco)`

The four transport keys kept their `title` texts and are not part of this.

The old panel: kol-monitor `_local/tmp/002-module-faces/math-before/MagnetoModule.jsx`, lines 191, 243 and 312.

## The fix

Wrap the same three switches in `ModuleMagneto.jsx` in `Tooltip` with those labels.

## Rejected alternative

kol-monitor wraps the face or overlays its own hints. A local patch on a package face is what plan 20 took out.

## Definition of done

- [x] `ModuleMagneto` shows the three hints on hover, texts verbatim
- [x] the version is returned to kol-monitor, which bumps kol-hardware

## ✅ RESOLUTION — 2026-12-26

**kol-hardware 0.16.0**, on npm.

`ModuleMagneto` has the three Tooltips back on the palette, head order and layer order switches, texts as they were.

The published tarball was unpacked once and matches the source.
