# AssetPlaceholder

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/content/ContentMedia.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionSplit.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/TiltBento.jsx` |

## Import

```jsx
import { AssetPlaceholder } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/content/ContentMedia.jsx`:

```jsx
<AssetPlaceholder radius={radius} aspectRatio={ratio ?? undefined} className={ratio == null ? `h-full ${className}` : className} />
```

From `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx`:

```jsx
<AssetPlaceholder radius={false} className="h-full w-full" />
```

From `kol-website/apps/web/src/components/sections/blocks/SectionSplit.jsx`:

```jsx
<AssetPlaceholder className="h-full w-full" />
```

From `kol-website/apps/web/src/components/sections/home/TiltBento.jsx`:

```jsx
<AssetPlaceholder className={className} />
```
