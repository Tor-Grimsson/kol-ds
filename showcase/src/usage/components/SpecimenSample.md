# SpecimenSample

- **Package:** `showcase`
- **Category:** flat
- **Family:** Showcase
- **Tags:** `family/showcase` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-branding
- **Drawn by:** SpecimenFontFace, SpecimenFontSheet, SpecimenLive, SpecimenNote, SpecimenSampleGroup, SpecimenSpec, SpecimenWeights, SpecimenWeightsRow, SpecimenWeightsSection

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/SpecimenFontSheet.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/specimenAliases.jsx` |

## Import

```jsx
import { SpecimenSample } from 'showcase'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/SpecimenFontSheet.jsx`:

```jsx
<SpecimenSample key={w.value} horizontal label={w.name} family={font.family} className={fontClass(font)} weight={w.value} size={28.8} lineHeight={37.44}>
            {sample}
          </SpecimenSample>
```

From `kol-branding/packages/kol-styleguide/src/specimenAliases.jsx`:

```jsx
<SpecimenSample {...inner} label={label} meta={meta} />
```
