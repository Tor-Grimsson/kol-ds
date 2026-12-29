# KnobCv

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

## Import

```jsx
import { KnobCv } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/raster/faces/RasterFace.jsx`:

```jsx
<KnobCv direction="vertical" jackComponent={JackSocket} moduleId={id} port={k.cv.port} active={k.cv.active} signalRef={k.cv.signalRef} {...knob} />
```

From `kol-monitor/src/raster/faces/RasterFaceBefore.jsx`:

```jsx
<KnobCv jackComponent={JackSocket} moduleId={id} port={p.cv.port} active={p.cv.active} signalRef={p.cv.signalRef} {...knob} />
```
