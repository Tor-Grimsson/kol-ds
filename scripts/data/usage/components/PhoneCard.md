# PhoneCard

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 16 across 3 files in 1 apps
- **Weighted inbound:** 10★ across 3 edges: 1×4★ · 2×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 13 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 2 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |

## Import

```jsx
import { PhoneCard } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneCard key={key} title={title} data-block={key}>
              {rows.map((r) => <PhoneRow key={r.key} title={r.label} sub={r.note} lead={<IconLoader name={r.icon} size={24} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneCard title="By colour" data-stat="colour">
            <div className="flex flex-col gap-3">
              <ChessResultBar label="As White" {...stats.colours.white} count={stats.colours.white.games} labels={RESULT_LABEL} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneCard title="Time classes" flush data-stat="time">
            <PhoneTable dense rowKey={(t) => t.timeClass} rows={stats.timeClasses} columns={[
              { key: 'name', header: 'Class', render: (t) => t.timeClass[0].toUpperCase() + t.timeClass.slice(1) },
              { key: 'games', header: 'Games', width: 72, render: (t) => t.games.toLocaleString() },
              { key: 'win', header: 'Win', width: 72, render: (t) => formatPercent(t.winPct) },
            ]} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneCard title="Games per day" data-stat="activity">
          <PhoneStepper label={year} prevLabel="Earlier year" nextLabel="Later year"
            onPrev={at > 0 ? () => setYear(years[at - 1]) : undefined} onNext={at < years.length - 1 ? () => setYear(years[at + 1]) : undefined} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneCard key={title} title={title} flush data-stat="openings">
              <PhoneTable dense rowKey={(r) => r[name]} rows={rows} columns={phoneRecord(header, name)} />
```
