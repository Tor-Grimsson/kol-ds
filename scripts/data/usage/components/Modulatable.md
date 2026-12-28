# Modulatable

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-mirror`
- **Real-world usages found:** 35 across 9 files in 1 apps
- **Weighted inbound:** 32★ across 9 edges: 5×4★ · 4×3★
- **Used in:** kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 12 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 4 | 6 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |
| 4 | 5 | `kol-mirror/src/components/hall-of-mirrors/PlaybackModule.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/modules/GeneratorModule.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/modules/TapeModule.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/SymphonyViewport.jsx` |
| 3 | 1 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |

## Import

```jsx
import { Modulatable } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx`:

```jsx
<Modulatable label={SEND_LABEL[key]} value={sends[key] || 0} onChange={(v) => onChannelUpdate(channelIndex, { sends: { ...sends, [key]: v } })} bus={exprBusRef} clock={transport} density="dense">
                <ControlKnob variant="panel" size="md" defaultValue={0} />
```

From `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx`:

```jsx
<Modulatable label="DECAY" value={feedback.decay} onChange={(v) => onChannelUpdate(channelIndex, { feedback: { ...feedback, decay: v } })} bus={exprBusRef} clock={transport}>
              <ControlKnob variant="panel" size="md" defaultValue={0} />
```

From `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx`:

```jsx
<Modulatable label="MIX" value={feedback.mix} onChange={(v) => onChannelUpdate(channelIndex, { feedback: { ...feedback, mix: v } })} bus={exprBusRef} clock={transport}>
              <ControlKnob variant="panel" size="md" defaultValue={0} />
```

From `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx`:

```jsx
<Modulatable label={SEND_LABELS[key]} value={sends[key] || 0} onChange={(v) => onChannelUpdate(ci, { sends: { ...sends, [key]: v } })} bus={exprBusRef} clock={transport} density="dense">
                  <ControlKnob variant="panel" size="sm" defaultValue={0} />
```

From `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx`:

```jsx
<Modulatable label={SEND_LABELS[key]} value={sends[key] || 0} onChange={(v) => updateSends({ ...sends, [key]: v })} bus={exprBusRef} clock={transport} density="dense">
                  <ControlKnob variant="panel" size="sm" defaultValue={0} />
```
