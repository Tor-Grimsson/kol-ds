# CategoryPage

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/App.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Records.jsx` |

## Import

```jsx
import { CategoryPage } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-website/apps/record/src/App.jsx`:

```jsx
<CategoryPage navTree={NAV_TREE} id={id} view="toc" head="section" />
```

From `kol-website/apps/record/src/pages/Records.jsx`:

```jsx
<CategoryPage navTree={NAV_TREE} id="records" view="toc" head="section" pages={PAGES} />
```
