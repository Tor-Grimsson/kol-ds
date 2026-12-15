# Image

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 5 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** ArticleHeader, BentoCard, FeaturedCarousel, FullBleedHero, ImageBlock, SectionHero, StackHero, TiltBento

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/MoodTile.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ArticleHeader.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/TiltBento.jsx` |

## Import

```jsx
import { Image } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx`:

```jsx
<Image
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? '100vw' : undefined}
      alt={alt}
      loading="eager"
      className="web-full-bleed-hero-media"
    />
```

From `kol-branding/packages/kol-styleguide/src/MoodTile.jsx`:

```jsx
<Image src={src} alt={alt} className="!h-full" />
```

From `kol-website/apps/web/src/components/content/ArticleHeader.jsx`:

```jsx
<Image
                src={heroImage}
                srcSet={heroImageSrcSet}
                sizes={heroImageSizes}
                alt=""
                loading="eager"
                className="object-cover"
                style={{ width: '100%', aspectRatio: '4/2', objectFit: 'cover' }}
              />
```

From `kol-website/apps/web/src/components/sections/home/TiltBento.jsx`:

```jsx
<Image src={src} alt="" className={className} style={{ width: '100%', height: '100%' }} />
```
