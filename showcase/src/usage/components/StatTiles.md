# StatTiles

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-website`
- **Real-world usages found:** 5 across 2 files in 1 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-website
- **Drawn by:** TopStats

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/TopStats.jsx` |

## Import

```jsx
import { StatTiles } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<StatTiles items={[
            { label: 'Components', value: n('components'), note: 'kol-ds-ui', color: C.blue },
            { label: 'Atoms', value: n('atoms'), note: 'kol-component', color: C.blue },
            { label: 'Molecules', value: n('molecules'), note: 'kol-component', color: C.green },
```

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<StatTiles items={[
              { label: 'CMS documents', value: fmtNum(sanity?.totalDocuments ?? 0), note: 'all types', color: C.teal },
              { label: 'Blog posts', value: fmtNum(t.blog ?? 0), note: 'published', color: C.blue },
              { label: 'Projects', value: fmtNum(t.project ?? 0), note: 'portfolio', color: C.green },
            ]} />
```

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<StatTiles items={[
            { label: 'Storage', value: formatB2Size(d.bytes), note: 'every store', color: C.blue },
            ...stores.map((x, i) => ({ label: x.bucket, value: formatB2Size(x.bytes), note: x.provider, color: PALETTE[(i + 1) % PALETTE.length] })),
          ]} />
```

From `kol-website/apps/metric/src/dashboard/TopStats.jsx`:

```jsx
<StatTiles size="lg" selected={pick.key} onSelect={setMetric}
        items={tiles.map((t) => ({ key: t.key, label: t.label, color: t.color, value: t.now != null ? t.fmt(t.now) : '…', delta: <Delta k={t.dk} now={t.now} then={t.then} canvas />
```

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<StatTiles items={[
            { label: 'Latest deploy', value: latest ? label(latest) : '—', note: latest ? `${latest.project}, ${when(latest.created)}` : '', color: C.green },
            { label: 'Avg build time', value: `${avg(builds)}s`, note: `${last30.length} deploys`, color: C.purple },
            { label: 'Failed deploys', value: String(failed.length), note: `of ${last30.length}`, color: failed.length ? C.red : C.green },
            { label: 'Projects', value: String(projects.length), note: 'deployed', color: C.teal },
          ]} />
```
