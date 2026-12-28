# Progress

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** Questionnaire

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/engine/ReviewPanel.jsx` |
| 3 | 1 | `kol-chess/src/insights/EngineSample.jsx` |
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

From `kol-website/apps/record/src/components/DashboardCard.jsx`:

```jsx
<Progress className="mb-3" value={done} max={tasks.length || 1} tone="success" caption={() => `${done}/${tasks.length} done`} />
```
