# SiteHero

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/brand/pages/Landing.jsx` |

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
