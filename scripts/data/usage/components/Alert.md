# Alert

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-foundry` `used-by/kol-hq`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-foundry, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { Alert } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<Alert danger description={importError} data-import-error />
```

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<Alert title="The calendar is not up to date" description={calendar.error} />
```
