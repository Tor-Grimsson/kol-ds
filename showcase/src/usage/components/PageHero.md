# PageHero

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding`
- **Real-world usages found:** 9 across 9 files in 2 apps
- **Weighted inbound:** 27★ across 9 edges — 9×3★
- **Used in:** kol-atlas, kol-branding
- **Drawn by:** CategoryPage, MarkdownPage, which reach kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Product.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Products.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Program.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Solution.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/pages/BoardPage.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |

## Import

```jsx
import { PageHero } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-atlas/apps/website/src/site/pages/Product.jsx`:

```jsx
<PageHero d={d} tag={GROUPS.products} path={path} />
```

From `kol-branding/apps/brand/src/App.jsx`:

```jsx
<PageHero label="Brand" title={VOYAGER.brand.meta.name} lede="The brand's building blocks, and the lab it is made in." />
```

From `kol-branding/apps/site/src/pages/BoardPage.jsx`:

```jsx
<PageHero backTo={`/guide/${page.id}`} backLabel={`← ${page.name}`} title={b.title || board} lede={`${b.w}×${b.h} · ${b.file}`} />
```

From `kol-branding/apps/site/src/pages/BrandGuide.jsx`:

```jsx
<PageHero label="Kolkrabbi" title={page.name} lede={lede} />
```

From `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx`:

```jsx
<PageHero key={s.key} id={s.id} label={s.label} title={s.title} lede={s.lede} />
```
