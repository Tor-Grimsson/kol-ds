# Chip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-branding
- **Drawn by:** SpecimenDisplay, SpecimenFontCard, TaskCard, TaskRow, WindowSwatches

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/LayoutColor.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/SpecimenDisplay.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/SpecimenFontCard.jsx` |

## Import

```jsx
import { Chip } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/SpecimenDisplay.jsx`:

```jsx
<Chip
                key={w.value}
                leading={<span className={`text-[24px] leading-8 text-auto ${fontClass(font)}`} style={{ fontFamily: family, fontWeight: w.value }}>Aa</span>}
                title={font.family}
                meta={w.name}
              />
```

From `kol-branding/packages/kol-styleguide/src/SpecimenFontCard.jsx`:

```jsx
<Chip
                key={w.value}
                leading={<span className={`text-[24px] leading-8 text-auto ${faceCls}`} style={{ ...face, fontWeight: w.value }}>Aa</span>}
                title={font.family}
                meta={w.name}
              />
```

From `kol-branding/packages/kol-styleguide/src/LayoutColor.jsx`:

```jsx
<Chip hex={s.hex} className="h-40" />
```

From `kol-branding/packages/kol-styleguide/src/LayoutColor.jsx`:

```jsx
<Chip hex={hex} className="h-16" />
```
