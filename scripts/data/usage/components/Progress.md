# Progress

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-hq` `used-by/kol-website`
- **Real-world usages found:** 4 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess, kol-hq, kol-website
- **Drawn by:** Questionnaire

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/engine/ReviewPanel.jsx` |
| 3 | 1 | `kol-chess/src/insights/EngineSample.jsx` |
| 3 | 1 | `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCard.jsx` |

## Import

```jsx
import { Progress } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/engine/ReviewPanel.jsx`:

```jsx
<Progress value={state.done} max={state.total} caption />
```

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<Progress className={p.notes ? 'my-4' : 'mb-4'} value={p.progress.pct} ariaLabel={p.progress.label} caption={`${p.progress.label}, ${p.progress.note}`} />
```

From `kol-website/apps/record/src/components/DashboardCard.jsx`:

```jsx
<Progress className="mb-3" value={done} max={tasks.length || 1} tone="success" caption={() => `${done}/${tasks.length} done`} />
```
