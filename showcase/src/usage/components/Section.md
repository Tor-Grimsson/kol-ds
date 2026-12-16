# Section

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-fxr`
- **Real-world usages found:** 35 across 23 files in 3 apps
- **Weighted inbound:** 72★ across 23 edges — 3×4★ · 20×3★
- **Used in:** kol-atlas, kol-branding, kol-fxr
- **Drawn by:** CatalogFile, SignalReference, WindowColorModes, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-atlas/apps/website/src/site/pages/Record.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/pages/Backups.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/pages/Blog.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/About.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Article.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Home.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Pricing.jsx` |
| 3 | 2 | `kol-fxr/src/pages/DevCards.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/PageHeader.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/SectionCentered.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/SectionSplit.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Company.jsx` |
| … | | _11 more_ |

## Import

```jsx
import { Section } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/website/src/site/components/PageHeader.jsx`:

```jsx
<Section rule={false} className={`flex flex-col gap-5 ${center ? 'items-center text-center' : ''} ${flushBottom ? '!pb-16' : ''}`}>
      {before}
      {tag && <div className="lk flex items-center gap-2 px-4 py-2 t-text-t4 text-accent-default"><Icon name={tag.icon} />
```

From `kol-fxr/src/pages/DevCards.jsx`:

```jsx
<Section eyebrow="Home" title="Grid — app" note="What Home renders today: cover, long name, no cover (placeholder until it opens, plan 39 § 3.1).">
        <Grid>{files.map((f) => <ContentCard key={f.id} {...homeCard(f)} />
```

From `kol-branding/apps/brand/src/studiolab/components/accessibility/palette-vision-results.jsx`:

```jsx
<Section id="a11y-vision-pairs" title="Pairs by vision type" defaultOpen>
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<Section key={g.title}>
            <SectionHeader title={g.title} lead={text[0]} className="mb-10" />
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<Section key={g.title}>
            <SectionHeader title={g.title} className="mb-10" />
```
