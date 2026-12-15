# BackgroundVideo

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-website
- **Drawn by:** BentoCard, FeaturedCarousel, FullBleedHero, KindPreview, SectionHero, TiltBento, which reach kol-atlas, kol-branding, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/HomeHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/TiltBento.jsx` |

## Import

```jsx
import { BackgroundVideo } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/sections/home/HomeHero.jsx`:

```jsx
<BackgroundVideo
          aria-hidden="true"
          src={videoSrc}
          poster={posterSrc}
          className={`absolute left-0 top-0 size-full object-cover object-center ${isTouchDevice ? 'pointer-events-none' : ''}`}
          onCanPlay={handleVideoLoad}
        />
```

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx`:

```jsx
<BackgroundVideo src={src} poster={poster} className="web-full-bleed-hero-media" />
```

From `kol-website/apps/web/src/components/sections/home/TiltBento.jsx`:

```jsx
<BackgroundVideo src={src} poster={poster} className={className} />
```
