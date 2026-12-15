# GridCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** layout
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess`
- **Real-world usages found:** 15 across 2 files in 1 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 14 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-chess/src/insights/InsightsPage.jsx` |

## Import

```jsx
import { GridCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/insights/InsightsPage.jsx`:

```jsx
<GridCard key={f.id} span="2x1">
                <DashTableCard
                  icon={KIND[f.kind].icon}
                  title={f.title}
                  subtitle={f.line}
                  rows={f.evidence.map(([k, v]) => ({ k, v }))}
                  columns={EVIDENCE_COLUMNS}
                  footer={KIND[f.kind].label}
                />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<GridCard span="1x1">
            <DashMetricCard
              label="Games played"
              value={stats.totals.games.toLocaleString()}
              delta={`${stats.totals.win.toLocaleString()}W · ${stats.totals.draw.toLocaleString()}D · ${stats.totals.loss.toLocaleString()}L`}
            />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<GridCard span="1x1">
            <DashMetricCard
              label="Win rate"
              value={formatPercent(stats.totals.winPct)}
              delta={`as White ${formatPercent(stats.colours.white.winPct)} · as Black ${formatPercent(stats.colours.black.winPct)}`}
              borderColor={GREEN}
            />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<GridCard span="1x1">
            <DashMetricCard
              label={`Peak rating · ${stats.dominantClass}`}
              value={String(stats.rating.peak?.rating ?? '—')}
              delta={`${monthLabel(stats.rating.peak?.month)} · avg opponent ${stats.records.avgOpponentRating}`}
              borderColor={YELLOW}
              sparkline={<Sparkline data={stats.rating.series.map((p) => p.y)} height={28} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<GridCard key={o.key} span="2x2">
              <DashTableCard
                title={o.label}
                subtitle={`as ${o.side} · ${o.mine.games.toLocaleString()} games · ${formatPercent(o.mine.scorePct)} · as classified, transpositions included`}
                rows={o.variations}
                columns={VARIATION_COLUMNS}
                footer={bandTrend(o)}
              />
```
