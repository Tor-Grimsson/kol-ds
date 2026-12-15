# CanvasStudio

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-mirror`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-mirror
- **Drawn by:** StudioCreate, StudioCreateAction, which reach kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |

## Import

```jsx
import { CanvasStudio } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx`:

```jsx
<CanvasStudio
        surfaceRef={deskRef}
        view={view}
        onViewChange={setView}
        grid={dots}
        onGridChange={setDots}
        locked={locked}
        onLockChange={setLocked}
        minZoom={0.25}
        maxZoom={3}
        fit
        touch="none"
        spaceWhenOver
        onSpa
```
