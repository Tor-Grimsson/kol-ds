# ProgressBar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCard.jsx` |

## Import

```jsx
import { ProgressBar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardCard.jsx`:

```jsx
<ProgressBar className="mb-3" value={done} max={tasks.length || 1} tone="success" caption={() => `${done}/${tasks.length} done`} />
```
