# SectionSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-website`
- **Origin:** `kol-client-hrafn/apps/web/src/pages/Options.jsx#L1-L30`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-atlas, kol-website
- **Drawn by:** AppLanding, DemoBar, FeatureSplit, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/About.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/HomeFoundry.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/studio/StudioProcessCard.jsx` |

## Import

```jsx
import { SectionSplit } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/sections/home/HomeFoundry.jsx`:

```jsx
<SectionSplit
        align="left"
        eyebrow="Type Foundry"
        headline="Custom typefaces & specimens"
        headlineSize="heading-01"
        body="Explore collections of original typefaces designed for editorial, branding, and digital applications. Experimental display types and classic typefaces,
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<SectionSplit layout="Media left" media={<div className="aspect-4/3 overflow-hidden rounded-md"><Photo src={img('people-landmannalaugar.jpg')} ramp="oxide" dot={4} width={1200} height={900} alt={ABOUT_BUILT.alt} />
```

From `kol-website/apps/web/src/components/sections/studio/StudioProcessCard.jsx`:

```jsx
<SectionSplit
      height="40"
      eyebrow="Process"
      slotClass={{ eyebrow: 'reveal', headline: 'reveal', body: 'reveal' }}
      slotStyle={{ eyebrow: { '--reveal-delay': '0s' }, headline: { '--reveal-delay': '0.1s' }, body: { '--reveal-delay': '0.2s' } }}
      headline="Interlocking systems"
      hea
```
