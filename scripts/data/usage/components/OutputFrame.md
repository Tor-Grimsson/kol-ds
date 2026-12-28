# OutputFrame

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/chassis/OutputPicture.jsx` |

## Import

```jsx
import { OutputFrame } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-monitor/src/chassis/OutputPicture.jsx`:

```jsx
<OutputFrame corner="bottom-left" storageKey="monitor-output" label={label} onGo={() => onGo(mod.id)} canvasRef={ref} />
```
