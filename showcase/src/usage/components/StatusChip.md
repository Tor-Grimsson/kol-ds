# StatusChip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website
- **Drawn by:** CollectionTable, FieldRow, RecordManager

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCapture.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCard.jsx` |

## Import

```jsx
import { StatusChip } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardCapture.jsx`:

```jsx
<StatusChip cycle size="xs" value={c.size} options={SIZES} placeholder="—" onChange={(size) => setSize(c.id, size)} ariaLabel="Size" />
```

From `kol-website/apps/record/src/components/DashboardCard.jsx`:

```jsx
<StatusChip cycle value={card.status ?? 'active'} options={STATUS} onChange={(status) => onPatch({ status })} ariaLabel="Status" />
```
