# Chip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 6 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/LayoutColor.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx` |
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

From `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx`:

```jsx
<Chip key={hex} hex={hex} name={hex} onClick={() => pick(hex)} />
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

From `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx`:

```jsx
<Chip key={f.name} hex={f.hex} name={f.name} onClick={() => pick(f.hex)} />
```

From `kol-branding/packages/kol-styleguide/src/LayoutColor.jsx`:

```jsx
<Chip hex={s.hex} className="h-40" />
```
