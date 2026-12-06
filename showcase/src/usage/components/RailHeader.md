# RailHeader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 16 across 16 files in 3 apps
- **Weighted inbound:** 48★ across 16 edges — 16×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/home/RailFile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/HomeRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/LeftRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/RightRail.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/RailModules.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/RailRack.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TunerScreen.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| … | | _4 more_ |

## Import

```jsx
import { RailHeader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/home/RailFile.jsx`:

```jsx
<RailHeader variant="kolbox" title="File" actions={<Button variant="kolbox" iconOnly="x" aria-label="Close" onClick={onClose}/>
```

From `kol-monitor/src/rack/Workbench.jsx`:

```jsx
<RailHeader title={VIEWS.find((v) => v.id === view)?.label} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailHeader title="Patch table" />
```

From `kol-fxr/src/editor/ui/LeftRail.jsx`:

```jsx
<RailHeader variant="kolbox" size="sm" title={file} subtitle={<FilePlace />
```

From `kol-fxr/src/editor/ui/RightRail.jsx`:

```jsx
<RailHeader variant="kolbox" title={title} subtitle={meta} actions={actions} />
```
