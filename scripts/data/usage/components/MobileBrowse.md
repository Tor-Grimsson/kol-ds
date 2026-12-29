# MobileBrowse

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { MobileBrowse } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<MobileBrowse wide title={<a href="/" className="text-auto no-underline" data-metric-title>
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<MobileBrowse title={TITLE} {...parts} />
```
