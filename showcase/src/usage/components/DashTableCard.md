# DashTableCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess`
- **Real-world usages found:** 5 across 2 files in 1 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-chess
- **Drawn by:** MetricsDashboard

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-chess/src/insights/InsightsPage.jsx` |

## Import

```jsx
import { DashTableCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/insights/InsightsPage.jsx`:

```jsx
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
<DashTableCard
                title={o.label}
                subtitle={`as ${o.side} · ${o.mine.games.toLocaleString()} games · ${formatPercent(o.mine.scorePct)} · as classified, transpositions included`}
                rows={o.variations}
                columns={VARIATION_COLUMNS}
                footer={bandTrend(o)}
              />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashTableCard
              title="Most frequent opponents"
              subtitle={`${stats.opponents.unique.toLocaleString()} unique opponents`}
              rows={stats.opponents.frequent}
              columns={OPPONENT_COLUMNS}
              footer={`best matchup ${stats.opponents.bestMatchup?.username} ${recordCell(stats.opponents.bestMatchup)} · worst ${stats.opponents.worstMatchup?.username} ${recordCell(stats.opponents.worstMatchup)} (min 5 games)`}
            />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashTableCard
              title="Openings as White"
              subtitle="most played families"
              rows={stats.openings.white.played}
              columns={OPENING_COLUMNS}
              footer={
                stats.openings.white.best
                  ? `best score: ${stats.openings.white.best.family} — ${formatPercent(stats.openings.white.best.scorePct)} over ${stats.openings.white.best.games} games`
                  : undefined
              }
            />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashTableCard
              title="Openings as Black"
              subtitle="most played families"
              rows={stats.openings.black.played}
              columns={OPENING_COLUMNS}
              footer={
                stats.openings.black.best
                  ? `best score: ${stats.openings.black.best.family} — ${formatPercent(stats.openings.black.best.scorePct)} over ${stats.openings.black.best.games} games`
                  : undefined
              }
            />
```
