# SiteHero

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/brand/pages/Landing.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Home.jsx` |

## Import

```jsx
import { SiteHero } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-website/apps/record/src/brand/pages/Landing.jsx`:

```jsx
<SiteHero
      image={{
        src: `${CDN_MOOD}/mood-05-1200.jpg`,
        srcSet: `${CDN_MOOD}/mood-05-400.jpg 400w, ${CDN_MOOD}/mood-05-800.jpg 800w, ${CDN_MOOD}/mood-05-1200.jpg 1200w, ${CDN_MOOD}/mood-05-1600.jpg 1600w`,
      }}
      mark={logomarkUrl}
      markTitle={BRAND.name}
      title={BRAND.name}
      tagline="A design studio rooted in craft and clarity."
    />
```

From `kol-website/apps/record/src/pages/Home.jsx`:

```jsx
<SiteHero
      image={{
        src: `${CDN_MOOD}/mood-05-1200.jpg`,
        srcSet: `${CDN_MOOD}/mood-05-400.jpg 400w, ${CDN_MOOD}/mood-05-800.jpg 800w, ${CDN_MOOD}/mood-05-1200.jpg 1200w, ${CDN_MOOD}/mood-05-1600.jpg 1600w`,
      }}
      mark={logomarkUrl}
      markTitle={BRAND_INFO.identity.name}
      title={BRAND_INFO.identity.name}
    />
```
