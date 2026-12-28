# DatePicker

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-chess/src/screens/FilterRow.jsx` |

## Import

```jsx
import { DatePicker } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/FilterRow.jsx`:

```jsx
<DatePicker align={align} range
          label={days ? `Last ${filter.days} days` : whole ? 'All time' : from === to ? monthLabel(from) : `${monthLabel(from)} to ${monthLabel(to)}`}
          groups={[[{ key: ALL, label: 'All time' }], years.map((y) =>
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<DatePicker value={range} onChange={pickRange} iconComponent={<CalendarIcon />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<DatePicker value={compare} iconComponent={<CalendarIcon />
```
