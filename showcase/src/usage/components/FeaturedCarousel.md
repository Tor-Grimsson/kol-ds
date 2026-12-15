# FeaturedCarousel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/web/src/components/sections/shared/FeaturedCarousel.jsx#L27-L228`
- **Real-world usages found:** 4 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website
- **Drawn by:** FullBleedHero, SectionHero

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |

## Import

```jsx
import { FeaturedCarousel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx`:

```jsx
<FeaturedCarousel
            items={items}
            fullWidth
            rounded={false}
            showHeader={false}
            height={heightCls}
            autoPlay={autoPlay}
            autoPlayInterval={autoPlayInterval}
            navPosition={navPosition}
            {...Object.fromEntries(Object.e
```

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx`:

```jsx
<FeaturedCarousel
        items={items}
        fullWidth
        rounded={false}
        showHeader={false}
        height={heightCls}
        autoPlay={autoPlay}
        autoPlayInterval={autoPlayInterval}
        navPosition={navPosition}
        {...Object.fromEntries(Object.entries({ renderTitle, ctaLabel, onNa
```
