# SectionHero

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 9 across 9 files in 1 apps
- **Weighted inbound:** 27★ across 9 edges: 9×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/foundry/TypefacePage.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryLicensing.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryTypefaces.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/foundry/TypefacePage.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Studio.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/foundry/FoundryLicensing.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/foundry/FoundryTypefaces.jsx` |

## Import

```jsx
import { SectionHero } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/sections/foundry/TypefacePage.jsx`:

```jsx
<SectionHero
          /* Clears the fixed 68px navbar: the 08-31 fix reached Studio, Stack and the
           * foundry index, not the five typeface pages (user 2026-10-14). */
          className="mt-[var(--kol-nav-h)]"
          media={{ kind: 'image', src: getPhoto(0), srcSet: getSrcSet(photos[0]), alt: `$
```

From `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx`:

```jsx
<SectionHero
    className="mt-[var(--kol-nav-h)]"
    height="60"
    eyebrow={<Badge variant="secondary" size="sm">{eyebrow}</Badge>}
    headline={title}
    headlineSize="display-01"
    headlineAs="h1"
    actions={actions}
  />
```

From `kol-website/apps/foundry/src-c/routes/foundry/FoundryLicensing.jsx`:

```jsx
<SectionHero
        /* Clears the fixed 68px navbar, as the other heroes do (2026-10-14) */
        className="mt-[var(--kol-nav-h)]"
        height="60"
        eyebrow={<Badge variant="secondary" size="sm">Free & Open Source</Badge>}
        headline="Licensing"
        headlineSize="display-01"
        headlineAs="h1"
        body="All Kolkrabbi typefaces are free for personal and commercial use. No sign-up, no tracking, no restrictions on usage."
      />
```

From `kol-website/apps/foundry/src-c/routes/foundry/FoundryTypefaces.jsx`:

```jsx
<SectionHero
        /* Clears the fixed 68px navbar (2026-08-31). The bar is opaque and
         * floats over every page; a full-bleed hero starts at top:0 and loses
         * its first 68px underneath it. */
        className="mt-[var(--kol-nav-h)]"
        variant="split"
        /* …and is the viewport MI
```

From `kol-website/apps/web/src/routes/Stack.jsx`:

```jsx
<SectionHero
        /* Clears the fixed 68px navbar (2026-08-31). The bar is opaque and
         * floats over every page; a full-bleed hero starts at top:0 and loses
         * its first 68px underneath it. */
        className="mt-[var(--kol-nav-h)]"
        fullBleed
        height="h-[90vh]"
        justif
```
