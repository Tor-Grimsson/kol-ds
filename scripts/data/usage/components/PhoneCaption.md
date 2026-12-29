# PhoneCaption

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess
- **Drawn by:** MobilePlaces, which reach kol-foundry, kol-fxr, kol-hq, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { PhoneCaption } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/database/DatabaseHome.jsx`:

```jsx
<PhoneCaption>{error ?? 'Reading…'}</PhoneCaption>}
        {result && (
          <PhoneTable dense first={136} onRow={onRow} rows={result.rows}
            columns={result.columns.map((name, i) => ({ key: name, header: name.replace(/_/g, ' '), width: 112, align: /INT|DOUBLE|DECIMAL|FLOAT/i.test(result.types?.[i] ?? '') ? 'right' : 'left', render: (row) => wordsOf(row[name], result.types?.[i]) }))} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneCaption>{note}</PhoneCaption>}
      {stats && tab === 'overview' && (
        <>
          {o.line.length > 0 && <PhoneCard data-block="line"><div data-type-free><RatingLine line={o.line} height={200} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<PhoneCaption>{error ?? 'Reading the archive…'}</PhoneCaption>}
        {games && (
          <BrowseBar count={`${held.length.toLocaleString('en')} ${held.length === 1 ? 'game' : 'games'}`} view={gamesView} onView={setView}
            sort={{ value: results.sort, options: results.sorts, dir: results.dir, onChange: (v) => results.onSort(v, results.sorts.find((s) => s.value === v)?.orders?.[0][0] ?? 'asc'), orders: now?.orders, onDir: (d) => results.onSort(results.sort, d) }} />
```
