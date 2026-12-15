# MenuMore

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-website
- **Drawn by:** ChartHead

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/metric/src/dashboard/TopStats.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { MenuMore } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<MenuMore label="Graph settings" items={[
          { heading: 'Graph interval' },
          ...intervals.map((u) => ({ key: u, label: UNIT_LABEL[u], current: u === unit, checked: u === unit, onClick: () => setInterval_(u) })),
          { divider: true },
          { key: 'export', label: 'Export stats', trailing: 'download', onClick: exportStats },
          ...(md ? [] : [{ key: 'settings', label: 'Settings', onClick: () => setSettings(true) }]),
        ]} />
```

From `kol-website/apps/metric/src/dashboard/TopStats.jsx`:

```jsx
<MenuMore label="Chart" minWidth={200} items={[
        { heading: 'Chart' },
        { key: 'trend', label: title, checked: view === 'trend', current: view === 'trend', onClick: () => setView('trend') },
        { key: 'combined', label: 'Combined', checked: view === 'combined', current: view === 'combined', onClick: () => setView('combined') },
        ...(view === 'combined' ? [{ divider: true }, { heading: 'Series' }, ...seriesItems(picked, setPicked)] : []),
      ]} />
```

From `kol-website/apps/metric/src/dashboard/Cards.jsx`:

```jsx
<MenuMore label="Break down by" minWidth={200} items={[{ heading: 'Break down by' }, ...[{ key: 'path', label: 'Path' }, { key: 'url', label: 'URL' }].map((o) => ({ key: o.key, label: o.label, current: o.key === by, checked: o.key === by, onClick: () => setBy(o.key) }))]} />
```

From `kol-website/apps/metric/src/dashboard/TopStats.jsx`:

```jsx
<MenuMore label="Series" minWidth={200} items={seriesItems(picked, setPicked)} />
```
