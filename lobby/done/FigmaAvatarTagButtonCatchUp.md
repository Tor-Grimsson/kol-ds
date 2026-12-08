# FigmaAvatarTagButtonCatchUp — three Figma masters in `❖ library--kol-ds-ui` catch up with their code

**Staged:** 2026-12-06, from kol-fxr (plan 95 left these; plan 96 needs them)
**Change:** three master edits in the Figma library, then one publish (his click). No code changes.

## The problem

The code already does all three. The library's Figma masters do not, so fxr's screens in `fxr--kol` cannot be drawn from them without a local override.

1. **Avatar (`20:48`) cannot hold an icon in its middle.** In code, `Avatar`'s `initial` takes any node; fxr passes its mark (`<IconIdentity name="fxr" />`, `src/editor/ui/HomeRail.jsx:141`, `:145`). The master only has a text initial. Give it an instance-swap for the middle (text initial or icon), so a screen can put the fxr mark there.
2. **Tag has no `tertiary` variant.** In code `variant="tertiary"` is secondary's fill, no outline, mono at fg-80 (`kol-component/src/atoms/Tag.jsx:38`, class `kol-tag--tertiary`). fxr draws it in four places: the Home search chips (`HomeRail.jsx:98`), file tags (`src/editor/home/RailFile.jsx:73`, `:76`) and the plan tag beside the Home heading (`src/editor/pages/Home.jsx:617`). Add it to the Tag set, measured against the showcase.
3. **Button (`8:32`) lg narrow's text layer is not bound to `label`.** Setting `label` on an instance does nothing there; fxr's Editor screen had to type "Export" into the layer. Bind that layer to the `label` property.

## Rejected alternative

Local copies or overrides in `fxr--kol`: that is the drift plan 96 exists to end.

## Definition of done

- [ ] An Avatar instance takes an icon in its middle by swap.
- [ ] Tag has `tertiary`, within 1px of the showcase's tertiary Tag.
- [ ] Button lg narrow's label follows its `label` property on an instance.
- [ ] Published.

## 🟠 Addressed — 2026-12-06 (built in the library; waits on his publish)

Built in `❖ library--kol-ds-ui` by kol-figma-agent, not yet published (publishing the library is his click; 🟢 on publish).

- Avatar `20:48`: the middle is the nested IconLoader, its swap exposed as `glyph`; a test instance set to `home` drew 12 by 12.
- Tag `9:140` `tertiary`: sm 48 by 16 and md 65 by 22, JetBrains Mono 400 at 0.04em, surface/primary at rest and fg/16 active, ink fg/80, radius full. The code has no tertiary xs (that member keeps the base type) and the set has no lg.
- Button `8:32` lg narrow: the text is bound to `label`; a test instance set to "Probe 42" read it back.

## ✅ RESOLUTION — 2026-12-06

The library was published (kol-fxr drew "Editor, frame selected" from the published parts, per FigmaLibraryGapsSecondPass). What landed differently or not at all is carried whole by [FigmaLibraryGapsSecondPass](../inbox/FigmaLibraryGapsSecondPass.md), filed by kol-fxr the same day; nothing is left on this entry.

