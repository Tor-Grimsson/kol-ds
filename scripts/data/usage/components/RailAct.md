# RailAct

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess
- **Drawn by:** EndPointSelect, RailAlignment, RailAppearance, RailDim, RailEffectRow, RailHeadSplit, RailHeaderActions, RailLayout, RailPaintField, RailPosition, RailSizeRow, RailStrokeLine and 1 more, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/play/NewGame.jsx` |

## Import

```jsx
import { RailAct } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/play/NewGame.jsx`:

```jsx
<RailAct icon="search" label="Find" onClick={() => onFinding?.(!finding)} />
```
