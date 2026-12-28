# PatchCableOverlay

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 5 across 5 files in 3 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/RackViewport.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldViewport.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/RackViewport.jsx` |

## Import

```jsx
import { PatchCableOverlay } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/rack/RackViewport.jsx`:

```jsx
<PatchCableOverlay containerRef={rackRef} cableVisibility={cableVisibility} cableLocked={cableLocked} onCableUnlock={() => onCableLocked?.(false)} />
```

From `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx`:

```jsx
<PatchCableOverlay channels={channels} flipped={flippedCards} inputs={master.inputs} screen2={screen2} fxModules={fxModules} containerRef={layerBoxRef} />
```

From `kol-monitor/src/field/FieldViewport.jsx`:

```jsx
<PatchCableOverlay containerRef={fieldRef} cableVisibility={cableVisibility} cableLocked={cableLocked} onCableUnlock={() => onCableLocked?.(false)} layoutKey={layoutKey} resolve={resolve} />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<PatchCableOverlay containerRef={boardRef} cableVisibility={cableVisibility} />
```

From `kol-monitor/src/rack/RackViewport.jsx`:

```jsx
<PatchCableOverlay containerRef={rackRef} cableVisibility={cableVisibility} cableLocked={cableLocked} onCableUnlock={() => setCableLocked(false)} />
```
