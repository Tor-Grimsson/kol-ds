# Layout

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeTreatment.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/ComboLab.jsx` |

## Import

```jsx
import { Layout } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/ComboLab.jsx`:

```jsx
<Layout palette={combo.palette} logo={combo.logo ? (logo ?? PLAIN_MARK) : null} />
```

From `kol-branding/packages/kol-resume/src/pages/ResumeTreatment.jsx`:

```jsx
<Layout lang={lang} />
```
