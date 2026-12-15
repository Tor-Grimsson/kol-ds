# ArticleHeader

- **Package:** `@kolkrabbi/kol-content`
- **Category:** flat
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/web/src/components/prose/layouts/ArticleHeader.jsx#L1-L167`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/web/src/routes/StackArticle.jsx` |

## Import

```jsx
import { ArticleHeader } from '@kolkrabbi/kol-content'
```

## Real usage

From `kol-website/apps/web/src/routes/StackArticle.jsx`:

```jsx
<ArticleHeader
          tags={article.tags || []}
          partClassName={{ tags: 'reveal', title: 'reveal', meta: 'reveal', excerpt: 'reveal', hero: 'reveal' }}
          partStyle={{ tags: { '--reveal-delay': '0s' }, title: { '--reveal-delay': '0.1s' }, meta: { '--reveal-delay': '0.2s' }, excerpt: { '--reveal
```
