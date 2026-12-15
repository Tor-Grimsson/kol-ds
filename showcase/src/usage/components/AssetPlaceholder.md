# AssetPlaceholder

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 7 across 7 files in 1 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-website
- **Drawn by:** BentoCard, ContentMedia, FullBleedHero, Graphic, Image, KindPreview, SectionHero, SectionSplit, TiltBento, which reach kol-atlas, kol-branding, kol-chess, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/content/ContentMedia.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionSplit.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ContentMedia.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionSplit.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/TiltBento.jsx` |

## Import

```jsx
import { AssetPlaceholder } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/content/ContentMedia.jsx`:

```jsx
<AssetPlaceholder radius={radius} aspectRatio={ratio ?? undefined} className={ratio == null ? `h-full ${className}` : className} />
```

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx`:

```jsx
<AssetPlaceholder radius={false} className="h-full w-full" />
```

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionSplit.jsx`:

```jsx
<AssetPlaceholder className="h-full w-full" />
```

From `kol-website/apps/web/src/components/sections/home/TiltBento.jsx`:

```jsx
<AssetPlaceholder className={className} />
```
