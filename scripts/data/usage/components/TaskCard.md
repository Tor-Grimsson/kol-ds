# TaskCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Workbox
- **Tags:** `family/workbox` `used-by/kol-hq`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { TaskCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<TaskCard key={t.id} size="sm" title={t.title} date={t.date} done={t.done} onToggle={() => store.change(t.tick)} />
```
