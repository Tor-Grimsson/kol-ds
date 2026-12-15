# AppFloatNav

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/nav/Transport.jsx`
- **Real-world usages found:** 6 across 6 files in 2 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-foundry, kol-fxr
- **Drawn by:** AppShell, HubHome, which reach kol-atlas, kol-branding, kol-chess, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/app/PhoneNav.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { AppFloatNav } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/app/PhoneNav.jsx`:

```jsx
<AppFloatNav variant="phone" labels currentPath={shown} onNavigate={(p) => { window.location.hash = `#${p}` }}
        items={withMenu ? [...ITEMS, { id: 'main-menu', label: 'Main menu', icon: 'wave', onPress: () => setOpen(true) }] : ITEMS} />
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

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<AppFloatNav variant="toolbar"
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

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<AppFloatNav variant="toolbar"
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

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<AppFloatNav variant="phone" labels items={TABS} currentPath="/home" onNavigate={noop} />
```
