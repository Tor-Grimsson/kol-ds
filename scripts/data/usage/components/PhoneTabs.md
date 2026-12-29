# PhoneTabs

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess
- **Drawn by:** MediaInspector, which reach kol-branding, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { PhoneTabs } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<PhoneTabs tabs={CELLS.filter((t) => t.value !== 'explore').map(({ value, label }) => ({ value, label }))} value={tab === 'explore' ? 'engine' : tab} onChange={setTab} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<PhoneTabs scroll ariaLabel="Games" value={kind} onChange={(id) => { setKind(id); setDrawn(PAGE) }} tabs={kindTabs(found)} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneTabs scroll tabs={PHONE_TABS} value={tab} onChange={setTab} />
```
