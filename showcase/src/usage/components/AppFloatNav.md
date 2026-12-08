# AppFloatNav

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-foundry, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { AppFloatNav } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<AppFloatNav variant="kolbox" transport
            playing={c.playing}
            time={c.t * c.loopSeconds}
            loop={loop}
            loopLength={Math.round(c.loopSeconds * 100) / 100}
            onPlay={(on) => (on ? c.play() : c.pause())}
            onRewind={c.rewind}
            onStop={c.stop}
            onLoop={(on) => transport.clock.set({ looping: on })}
            onLoopLength={c.setLoopSeconds}
          />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<AppFloatNav variant="transport" inline timecode={{ current: timecode(t * motion.duration), total: timecode(motion.duration) }}
        items={[
          { id: 'start', icon: 'skip-start', label: 'To the start', onPress: () => setT(0) },
          { id: 'stop', icon: 'stop', label: 'Stop', onPress: () => { setPlaying(false); setT(0) } },
          { id: 'loop', icon: 'loop', label: 'Loop', selected: motion.loop, onPress: () => setMotion((m) => ({ ...(m || newMotion()), loop: !motion.loop })) },
          { id: 'play', icon: playing ? 'pause' : 'play', label: playing ? 'Pause' : 'Play', selected: playing, onPress: () => setPlaying((p) => !p) },
        ]} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<AppFloatNav variant="kolbox" transport
      playing={c.playing}
      time={c.time}
      loop={c.loop}
      loopLength={Math.round(c.loopSeconds * 100) / 100}
      onPlay={(on) => (on ? c.play() : c.pause())}
      onRewind={c.rewind}
      onStop={c.stop}
      onLoop={c.setLoop}
      onLoopLength={c.setLoopSeconds}
      onTimeline={onTimeline}
    />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<AppFloatNav variant="kolbox" transport
      playing={c.playing}
      time={c.time}
      loop={c.loop}
      loopLength={Math.round(c.loopSeconds * 100) / 100}
      onPlay={(on) => (on ? c.play() : c.pause())}
      onRewind={c.rewind}
      onStop={c.stop}
      onLoop={c.setLoop}
      onLoopLength={c.setLoopSeconds}
      more={(
        <>
          <ToolRailSlot icon="undo" label="Undo" kbd="⌘Z" disabled={!canUndo} className="disabled:opacity-50" onClick={labsAction('undo')} />
```
