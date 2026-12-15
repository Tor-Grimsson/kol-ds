# SortableGrid

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/components/DashboardProjects.jsx` |

## Import

```jsx
import { SortableGrid } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardProjects.jsx`:

```jsx
<SortableGrid className="mb-12" items={cards} onReorder={reorder} renderItem={(c, { handle }) => <DashboardCard card={c} handle={handle} onPatch={(patch) => patchCard(c.id, patch)} />
```
