# RailRack

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/field/FieldPage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/VideoModulo.jsx` |

## Import

```jsx
import { RailRack } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/field/FieldPage.jsx`:

```jsx
<RailRack fieldName={current || 'init'}
          rack={rack}
          routing={routing}
          current={current}
          onPick={setCurrent}
          adding={adding}
          onAdding={setAdding}
        />
```

From `kol-monitor/src/rack/VideoModulo.jsx`:

```jsx
<RailRack
          rack={rack}
          routing={routing}
          current={current}
          onPick={setCurrent}
          adding={adding}
          onAdding={setAdding}
        />
```
