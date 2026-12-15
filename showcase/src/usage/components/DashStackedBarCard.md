# DashStackedBarCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-chess
- **Drawn by:** MetricsDashboard

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { DashStackedBarCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashStackedBarCard
              title="By colour"
              value={`${formatPercent(stats.colours.white.winPct)} / ${formatPercent(stats.colours.black.winPct)}`}
              label="win rate W / B"
              data={[stats.colours.white, stats.colours.black].map((c) => ({
                win: c.win,
                draw: c.draw,
                loss: c.loss,
                total: c.games
              }))}
              footerLeft={`White · ${stats.colours.white.games.toLocaleString()}`}
              footerRight={`Black · ${stats.colours.black.games.toLocaleString()}`}
            />
```
