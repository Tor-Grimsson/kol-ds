# ZoomBar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-foundry
- **Drawn by:** StudioCreate, StudioCreateAction, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/lab/views/GlyphWorld.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |

## Import

```jsx
import { ZoomBar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/lab/views/GlyphWorld.jsx`:

```jsx
<ZoomBar className="absolute top-3 right-3 z-10" min={0.05} max={8} value={t.z} onChange={zoomAbout}
          actions={<Button variant="ghost" iconOnly="maximize" aria-label="Fit" onClick={() => setT(centre(i, fitZ(size)))} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ZoomBar className="absolute top-3 right-3 z-10" min={0.02} max={40} value={zoom} onChange={(z) => setZoomTo((v) => ({ n: (v?.n || 0) + 1, z }))}
          actions={<Button variant="ghost" iconOnly="maximize" aria-label="Fit" onClick={() => setFitKey((k) => k + 1)} />
```
