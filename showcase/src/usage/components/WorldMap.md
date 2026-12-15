# WorldMap

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 3 | 1 | `kol-website/apps/web-cli/src/versions/e/pages.jsx` |

## Import

```jsx
import { WorldMap } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Cards.jsx`:

```jsx
<WorldMap rows={data?.rows} loading={loading} onFilter={onFilter} />
```

From `kol-website/apps/web-cli/src/versions/e/pages.jsx`:

```jsx
<WorldMap />
```
