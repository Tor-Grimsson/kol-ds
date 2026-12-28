# PhoneChips

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/FilterPhone.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |

## Import

```jsx
import { PhoneChips } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Games.jsx`:

```jsx
<PhoneChips ariaLabel="Result" value={result} onChange={setResult} chips={[{ value: 'all', label: 'All' }, { value: 'win', label: 'Wins' }, { value: 'draw', label: 'Draws' }, { value: 'loss', label: 'Losses' }]} />
```

From `kol-chess/src/screens/FilterPhone.jsx`:

```jsx
<PhoneChips ariaLabel="Filter" flush={flush}
        {...(ranges
          ? { value: whole ? filter.days : null, onChange: (days) => onChange({ ...filter, days, from: ALL, to: ALL }), chips: ranges }
          : { value: filter.timeClass, onChange: (timeClass) => onChange({ ...filter, timeClass }), chips: [{ value: ALL, label: 'All' }, ...timeClasses.map((t) => ({ value: t, label: t[0].toUpperCase() + t.slice(1) }))] })}
        actions={[{ icon: 'calendar', label: 'Period', lit: !whole, onClick: () => setPeriod(true) }]} />
```
