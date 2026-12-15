# RailHint

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 4 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-foundry, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Effects.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |

## Import

```jsx
import { RailHint } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<RailHint>Nothing moves yet. Open Animate in Properties and key a parameter at two places on the timeline.</RailHint>
        : <TimelineDock className="!border-0 !bg-transparent !px-0" tracks={tracks} t={t} onSeek={setT}
            onChange={(id, keys) => setMotion((m) => ({ ...m, tracks: m.tracks.map((x) => (x.id === id ? { ...x, keys } : x)) }))} />
```

From `kol-fxr/src/editor/shell/properties/Effects.jsx`:

```jsx
<RailHint docked>Filters don't apply to cropped photos.</RailHint>}
      {stage.def.orbit && <LabeledControl horizontal label="Camera drag"><OffOn on={!!layer.cameraDrag} onChange={onCameraDrag} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailHint>No cables</RailHint> : <Table variant="simple" compact width="column" columns={columns} rows={rows} className="w-full" />
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<RailHint>No cables</RailHint>}
          {connections.map(c => (
            <div key={`${c.toModuleId}:${c.toPort}`} className="flex h-8 items-center gap-2 kol-mono-12">
              <span className="truncate text-fg-80">{labelOf(c.fromModuleId)} · {c.fromPort}</span>
              <span className="text-fg-32">→</span>
              <span className="flex-1 truncate text-fg-80">{labelOf(c.toModuleId)} · {c.toPort}</span>
              <ActionButton chrome="inline" size="sm" icon="x" confirmIcon="x" label="Remove cable" onAction={() => removeConnection(c.toModuleId, c.toPort)} />
```
