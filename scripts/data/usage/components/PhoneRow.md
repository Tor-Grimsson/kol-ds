# PhoneRow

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
| 3 | 1 | `kol-chess/src/play/NewGamePhone.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { PhoneRow } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhoneRow key={o.key} title={o.label} sub={o.note} lit={o.key === draft.opponentKey} onClick={() => { set('opponentKey')(o.key); onOpponent?.(o.key) }} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneRow key={r.key} title={r.label} sub={r.note} lead={<IconLoader name={r.icon} size={24} />
```
