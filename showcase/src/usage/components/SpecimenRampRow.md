# SpecimenRampRow

- **Package:** `showcase`
- **Category:** flat
- **Family:** Showcase
- **Tags:** `family/showcase` `used-by/kol-branding`
- **Real-world usages found:** 3 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-branding
- **Drawn by:** SpecimenFontFace, SpecimenLive, SpecimenNote, SpecimenRampSection, SpecimenSampleGroup, SpecimenSpec, SpecimenWeights, SpecimenWeightsRow, SpecimenWeightsSection

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/SpecimenRampSection.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/specimenAliases.jsx` |

## Import

```jsx
import { SpecimenRampRow } from 'showcase'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/SpecimenRampSection.jsx`:

```jsx
<SpecimenRampRow key={s} step={s} weights={weights} font={font} sample={sample} />
```

From `kol-branding/packages/kol-styleguide/src/SpecimenRampSection.jsx`:

```jsx
<SpecimenRampRow key={`${s.className}-${i}`} typeClass={s.className} label={s.label} sample={s.sample ?? sample} font={font} />
```

From `kol-branding/packages/kol-styleguide/src/specimenAliases.jsx`:

```jsx
<SpecimenRampRow {...props} weights />
```
