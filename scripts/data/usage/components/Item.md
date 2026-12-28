# Item

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 5 across 3 files in 2 apps
- **Weighted inbound:** 10★ across 3 edges: 1×4★ · 2×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/cli/src/versions/d/pages.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |

## Import

```jsx
import { Item } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/cli/src/versions/d/pages.jsx`:

```jsx
<Item key={p.slug} to={`/prints/${p.slug}`} slug={p.slug}>
              <span className="col-span-3 block">
                <img src={p.images[0]} alt={p.name} loading="lazy" className="mb-2 aspect-[3/4] w-full object-cover" />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<Item key={r.key} size="sm" icon={r.icon} title={r.label} description={r.note} actions={<Text variant="title" ink="emphasis" className="tabular-nums">{r.value}</Text>} data-row={r.key} />
```

From `kol-website/apps/web/src/routes/Stack.jsx`:

```jsx
<Item
            key={article.slug || index}
            variant="article"
            media={article.image ? <img src={article.image} alt="" loading="lazy" className="w-full h-full object-cover" />
```

From `kol-website/apps/cli/src/versions/d/pages.jsx`:

```jsx
<Item key={slugOf(p)} to={`/stack/${slugOf(p)}`} slug={slugOf(p)}>
```

From `kol-website/apps/cli/src/versions/d/pages.jsx`:

```jsx
<Item to={to} slug={slug}>
```
