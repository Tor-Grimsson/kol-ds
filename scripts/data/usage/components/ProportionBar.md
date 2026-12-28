# ProportionBar

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessExploreRow.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessResultBar.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { ProportionBar } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/chess/apparatus/ChessResultBar.jsx`:

```jsx
<ProportionBar variant="labelled" label={label} count={count.toLocaleString()}
      segments={wholeSharesSummingTo100({ win, draw, loss }).map(({ id, value }) => ({ value, label: labels[id], color: `var(--chess-result-${id})`, ink: `var(--chess-result-${id}-ink)` }))} />
```

From `kol-chess/src/chess/apparatus/ChessExploreRow.jsx`:

```jsx
<ProportionBar segments={[{ value: scorePct, label: 'Score' }, { value: 100 - scorePct, label: 'Rest' }]} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<ProportionBar className="gap-0! overflow-hidden rounded-full" segments={segments} />
```
