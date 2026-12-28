# Transport

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 5 across 5 files in 1 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/tune/MoveStage.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |

## Import

```jsx
import { Transport } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<Transport
      playing={c.playing}
      time={c.time}
      loop={c.loop}
      length={Math.round(c.loopSeconds * 100) / 100}
      onPlay={(on) => (on ? c.play() : c.pause())}
      before={<><ToolSplit icon="rewind" label="Rewind" onClick={c.rewind} />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<Transport
            playing={c.playing}
            time={c.t * c.loopSeconds}
            loop={loop}
            length={Math.round(c.loopSeconds * 100) / 100}
            onPlay={(on) => (on ? c.play() : c.pause())}
            before={<><ToolSplit icon="rewind" label="Rewind" onClick={c.rewind} />
```

From `kol-fxr/src/tune/MoveStage.jsx`:

```jsx
<Transport playing={playing} time={(t ?? 0) * seconds} loop={loop} length={seconds}
          before={<><ToolSplit icon="rewind" label="To the start" onClick={() => { at.current = 0; if (t != null) setT(0); draw() }} />
```

From `kol-fxr/src/typelab/TypeScreen.jsx`:

```jsx
<Transport playing={playing} time={t * dur} loop={motion.loop} length={dur}
      before={<><ToolSplit icon="rewind" label="To the start" onClick={() => setT(0)} />
```
