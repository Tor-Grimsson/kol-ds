# PhoneRow

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-monitor
- **Drawn by:** HomeSections, which reach kol-foundry, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/play/NewGamePhone.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |

## Import

```jsx
import { PhoneRow } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhoneRow key={o.key} title={o.label} sub={o.note} lit={o.key === draft.opponentKey} onClick={() => { set('opponentKey')(o.key); onOpponent?.(o.key) }} />
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<PhoneRow key={i.id} title={i.title} sub={i.kind} onClick={() => openItem(i)} lead={i.type ? typeTile(i.type) : <span className="flex text-oq-64"><IconLoader name={i.icon} size={24} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneRow key={r.key} title={r.label} sub={r.note} lead={<IconLoader name={r.icon} size={24} />
```
