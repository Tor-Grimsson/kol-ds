# TimelineDock

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Timeline
- **Tags:** `family/timeline` `used-by/kol-foundry` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/shell/frame/TimelineDock.jsx`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-foundry, kol-fxr
- **Drawn by:** TypeScreenChrome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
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

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<TimelineDock layers
        tracks={rows}
        time={c.t * c.loopSeconds}
        duration={c.loopSeconds}
        playing={c.playing}
        loop={loop}
        onSeek={(s) =>
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<TimelineDock layers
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
