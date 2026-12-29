# Schedule

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-hq` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCalendar.jsx` |

## Import

```jsx
import { Schedule } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<Schedule date={shown} onDate={setDate} events={calendar.events} />
```

From `kol-website/apps/record/src/components/DashboardCalendar.jsx`:

```jsx
<Schedule events={events} />
```
