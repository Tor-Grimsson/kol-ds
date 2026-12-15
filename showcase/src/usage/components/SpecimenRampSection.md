# SpecimenRampSection

- **Package:** `showcase`
- **Category:** flat
- **Family:** Showcase
- **Tags:** `family/showcase` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-branding
- **Drawn by:** SpecimenFontFace, SpecimenLive, SpecimenNote, SpecimenRamp, SpecimenSampleGroup, SpecimenSpec, SpecimenWeights, SpecimenWeightsRow, SpecimenWeightsSection

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/SpecimenRamp.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/specimenAliases.jsx` |

## Import

```jsx
import { SpecimenRampSection } from 'showcase'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/SpecimenRamp.jsx`:

```jsx
<SpecimenRampSection key={row ?? i} row={row} steps={steps} weights={weights} font={font} sample={sample} />
```

From `kol-branding/packages/kol-styleguide/src/specimenAliases.jsx`:

```jsx
<SpecimenRampSection {...props} weights />
```
