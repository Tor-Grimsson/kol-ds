# TimelineDock

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-foundry, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { TimelineDock } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<TimelineDock className="!border-0 !bg-transparent !px-0" tracks={tracks} t={t} onSeek={setT}
            onChange={(id, keys) => setMotion((m) => ({ ...m, tracks: m.tracks.map((x) => (x.id === id ? { ...x, keys } : x)) }))} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<TimelineDock variant="kolbox"
      tracks={rows}
      title={currentPresetName || 'Untitled'}
      count={count}
      time={c.time}
      duration={c.loopSeconds}
      playing={c.playing}
      loop={c.loop}
      onSeek={(s) => c.seek(s / c.loopSeconds)}
      onPlay={(on) => (on ? c.play() : c.pause())}
      onLoop={c.setLoop}
      onAddKeyframe={target ? addKey : undefined}
      onKeyframe={(_, __, k) => k.step != null && setMorph({ editRequest: k.step })}
      onSelect={(r) => r.layerId && select(r.layerId)}
      onToggleVisible={(r) => toggleLayer(r.layerId)}
      onToggleLock={(r) => toggleLayerLock(r.layerId)}
      onClose={onClose}
    />
```
