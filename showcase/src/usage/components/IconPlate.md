# IconPlate

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges — 1×4★
- **Used in:** kol-branding
- **Drawn by:** CompareGrid

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |

## Import

```jsx
import { IconPlate } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<IconPlate size={size === 'fit' ? 'fill' : size} ground={ground} guide={guide && item.svg !== null} >
          <Glyph item={item} size={size === 'fit' ? '100%' : size} />
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<IconPlate size={size === 'fit' ? 'fill' : size} ground={ground} guide={guide && item.svg !== null} >
            <Glyph item={item} size={size === 'fit' ? '100%' : size} />
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<IconPlate size={size === 'fit' ? 'fill' : size} ground={ground} guide={guide && item.svg !== null}>
      <Glyph item={item} size={size === 'fit' ? 20 : size} />
```
