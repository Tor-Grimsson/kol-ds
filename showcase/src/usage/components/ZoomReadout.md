# ZoomReadout

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/lab/views/GlyphWorld.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |

## Import

```jsx
import { ZoomReadout } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/lab/views/GlyphWorld.jsx`:

```jsx
<ZoomReadout value={`${Math.round(t.z * 1000) / 10}%`} onFit={() => setT(centre(j, fitZ(size)))} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ZoomReadout className="absolute right-0 top-0" value={`${Math.round(zoom * 1000) / 10}%`} onMenu={() => setZoomTo((v) => ({ n: (v?.n || 0) + 1, z: 1 }))} onFit={() => setFitKey((k) => k + 1)} />
```
