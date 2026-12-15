# SourceCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |

## Import

```jsx
import { SourceCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<SourceCard layer={layer} title={sheetLabels(layer).title} onBack={() => removeLayer(layer.id)} />
```
