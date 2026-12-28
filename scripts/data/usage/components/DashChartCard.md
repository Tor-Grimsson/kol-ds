# DashChartCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-website`
- **Real-world usages found:** 5 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |

## Import

```jsx
import { DashChartCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashChartCard title="Pageviews" subtitle={`Last ${data.range} days`} icon="trending-up" metricLabel="Total" currentValue={nf(t.pageviews)}>
            {series.length > 0
              ? <LineChart series={[{ data: series.map((d) => ({ y: d.pageviews })), color: 'var(--kol-palette-green)', fill: true }]} height={200} showArea />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashChartCard variant="meter" title="Top pages" subtitle="By pageviews" icon="bookmark" items={list('pages', 'path', 'views', 'var(--kol-palette-blue)')} />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashChartCard variant="meter" title="Referrers" subtitle="Traffic sources" icon="stat-chart-a" items={list('referrers', 'domain', 'views', 'var(--kol-palette-yellow)')} />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashChartCard variant="meter" title="Countries" subtitle="By visitors" icon="roadmap" items={list('countries', 'country', 'visitors', 'var(--kol-palette-teal)')} />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashChartCard variant="meter" title="Browsers" subtitle="By visitors" icon="globe" items={list('browsers', 'browser', 'visitors', 'var(--kol-palette-orange)')} />
```
