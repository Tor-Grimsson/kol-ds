# Rail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 29 across 23 files in 5 apps
- **Weighted inbound:** 69★ across 23 edges — 23×3★
- **Used in:** kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/ui/LeftRail.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/utility/Case.jsx` |
| 3 | 2 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 2 | `kol-fxr/src/tune/TunerScreen.jsx` |
| 3 | 2 | `kol-fxr/src/typelab/TypeScreen.jsx` |
| 3 | 2 | `kol-monitor/src/modules/utility/Case.jsx` |
| 3 | 1 | `kol-chess/src/board/Stage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/home/RailFile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/randomiser/RailRandomiser.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/HomeRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/RightRail.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/RailModules.jsx` |
| … | | _11 more_ |

## Import

```jsx
import { Rail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/home/RailFile.jsx`:

```jsx
<Rail variant="kolbox"
        side="right"
        aria-label="File"
        header={<RailHeader variant="kolbox" title="File" actions={<Button variant="kolbox" iconOnly="x" aria-label="Close" onClick={onClose}/>
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<Rail role="patch" open={open} onClose={onClose}
      header={<RailHeader title="Patch table" />
```

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<Rail
            open={isNavDrawerOpen}
            onClose={() => setIsNavDrawerOpen(false)}
          >
            {renderSidebar
              ? renderSidebar({ activeRoute, onNavigate: () => setIsNavDrawerOpen(false) })
              : <ShellRail routes={routes} basePath={basePath} onNavigate={() => setIsNavDrawerOpen(false)} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<Rail role="patch" open={open} onClose={onClose} header={<RailHeader title="Patch table" />
```

From `kol-chess/src/board/Stage.jsx`:

```jsx
<Rail tab={railTab} />
```
