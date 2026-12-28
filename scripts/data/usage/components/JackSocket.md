# JackSocket

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/field/OutlineBody.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx` |

## Import

```jsx
import { JackSocket } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx`:

```jsx
<JackSocket type={source ? 'out' : 'in'} active={connected} pending={pending || isOver || jacks?.dragging === jackId} dimPending={!!onDrop && !!jacks?.dragging} color={color} title={title} />
```

From `kol-monitor/src/field/OutlineBody.jsx`:

```jsx
<JackSocket type={type} port={port} moduleId={id} active={active} signalRef={signalRef} size="sm" />
```

From `kol-monitor/src/field/OutlineBody.jsx`:

```jsx
<JackSocket type="in" port={cv.port} moduleId={id} active={cv.active} signalRef={cv.signalRef} size="sm" />
```
