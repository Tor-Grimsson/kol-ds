# PrintsGrid

- **Package:** `@kolkrabbi/kol-store`
- **Category:** flat
- **Family:** Store
- **Tags:** `family/store` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/routes/Prints.jsx` |

## Import

```jsx
import { PrintsGrid } from '@kolkrabbi/kol-store'
```

## Real usage

From `kol-website/apps/web/src/routes/Prints.jsx`:

```jsx
<PrintsGrid
        prints={ordered}
        imageKind={imageKind}
        rolls={rolls}
        onCardClick={handleCardClick}
        activeSlug={slug}
      />
```
