# KnobCv

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/modules/parametric/CvKnob.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/parametric/CvSlider.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

## Import

```jsx
import { KnobCv } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/parametric/CvKnob.jsx`:

```jsx
<KnobCv labelPlacement={variant} jackComponent={JackSocket} {...props} />
```

From `kol-monitor/src/raster/faces/RasterFace.jsx`:

```jsx
<KnobCv direction="vertical" jackComponent={JackSocket} moduleId={id} port={k.cv.port} active={k.cv.active} signalRef={k.cv.signalRef} {...knob} />
```

From `kol-fxr/src/monitor/modules/parametric/CvSlider.jsx`:

```jsx
<KnobCv control="slider" jackComponent={JackSocket} {...props} />
```

From `kol-monitor/src/raster/faces/RasterFaceBefore.jsx`:

```jsx
<KnobCv jackComponent={JackSocket} moduleId={id} port={p.cv.port} active={p.cv.active} signalRef={p.cv.signalRef} {...knob} />
```
