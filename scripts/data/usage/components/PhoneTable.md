# PhoneTable

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 7 across 4 files in 1 apps
- **Weighted inbound:** 13★ across 4 edges: 1×4★ · 3×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |

## Import

```jsx
import { PhoneTable } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/database/DatabaseHome.jsx`:

```jsx
<PhoneTable dense first={136} onRow={onRow} rows={result.rows}
            columns={result.columns.map((name, i) => ({ key: name, header: name.replace(/_/g, ' '), width: 112, align: /INT|DOUBLE|DECIMAL|FLOAT/i.test(result.types?.[i] ?? '') ? 'right' : 'left', render: (row) => wordsOf(row[name], result.types?.[i]) }))} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneTable dense rowKey={(t) => t.timeClass} rows={stats.timeClasses} columns={[
              { key: 'name', header: 'Class', render: (t) => t.timeClass[0].toUpperCase() + t.timeClass.slice(1) },
              { key: 'games', header: 'Games', width: 72, render: (t) => t.games.toLocaleString() },
              { key: 'win', header: 'Win', width: 72, render: (t) => formatPercent(t.winPct) },
            ]} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneTable dense rowKey={(m) => m.method} rows={stats.terminations.byMethod} columns={[
              { key: 'name', header: 'Method', render: (m) => m.method[0].toUpperCase() + m.method.slice(1) },
              { key: 'games', header: 'Games', width: 72, render: (m) => m.count.toLocaleString() },
              { key: 'share', header: 'Share', width: 72, render: (m) => formatPercent(total ? (m.count / total) * 100 : 0) },
            ]} />
```

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<PhoneTable rowKey={(g) => g.id} onRow={pick} rows={hits} columns={gameColumns} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<PhoneTable rowKey={(g) => g.id} onRow={load} rows={held.slice(0, 200)} columns={gameColumns} />
```
