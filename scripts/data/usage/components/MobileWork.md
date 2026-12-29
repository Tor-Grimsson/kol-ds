# MobileWork

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 5 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/editor/randomiser/WorkRandomiser.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/WorkScreen.jsx` |
| 3 | 1 | `kol-monitor/src/pages/PatchPage.jsx` |

## Import

```jsx
import { MobileWork } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-monitor/src/chassis/WorkScreen.jsx`:

```jsx
<MobileWork title={title} sub={sub} moved={moved} tools={presses} more={menuOf(tools.filter((t) => !t.desk && !inFoot.includes(t.id)))}
        onBack={() => (state?.fromWork ? navigate(-1) : navigate('/'))} over={<span ref={setOver} className="contents" />
```

From `kol-fxr/src/editor/randomiser/WorkRandomiser.jsx`:

```jsx
<MobileWork title={on ? (e.subtitle ?? e.title) : 'Randomiser'} sub={on && e.subtitle ? e.title : null} onBack={leave}
        onName={on && !media ? () => setCats(true) : undefined} nameLabel="Generator"
        primary={on ? { label: 'Download', icon: 'download', onPress: e.download } : undefined}
        more={[
          ...(on ? [[{ label: 'Save…', run: e.save }, { label: 'Hide UI', run: () => setHidden(true) }, { label: 'Start over', run: onRestart }]] : []),
          PLACES.filter((x) => x.label !== 'Randomiser'),
          [{ label: 'Main menu', run: () => setMenu(true) }],
        ]}
        moved={moved}
        rail={on ? { ...workRail, head: <WorkHead history={false} />
```

From `kol-monitor/src/pages/PatchPage.jsx`:

```jsx
<MobileWork title={file.name} sub={TYPE_WORDS[saved ? file.fileType : shippedType(file)]} zoom
        onBack={() =>
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<MobileWork onBack={() =>
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<MobileWork onBack={editingStep ? endEdit : () =>
```
