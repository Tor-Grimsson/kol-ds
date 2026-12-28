# LeftRail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr`
- **Real-world usages found:** 6 across 6 files in 2 apps
- **Weighted inbound:** 18★ across 6 edges: 6×3★
- **Used in:** kol-chess, kol-fxr
- **Drawn by:** DatabaseScreen, DatabaseWindow, DocsArticle, which reach kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/Play.jsx` |
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { LeftRail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/Play.jsx`:

```jsx
<LeftRail variant="editor"
        collapsed={collapsed}
        onCollapse={() => setCollapsed(true)}
        file={<span className="truncate">{inGame ? opponent.label : 'Play'}</span>}
        place={inGame ? (control.base !== null ? control.id : 'Unlimited') : 'Pick an opponent'}
        sections={[]}
      />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<LeftRail
      variant="editor"
      float={float}
      collapsed={!float && layout.leftCollapsed}
      onCollapse={toggleMinimize}
      file={(
        /* the file title is a SPLIT BUTTON (his words 2026-11-19: "this is a split button"), the DS's own
           `ButtonSplit variant="ghost"` with `onMen
```

From `kol-chess/src/screens/Stats.jsx`:

```jsx
<LeftRail variant="editor"
        file={<span className="truncate">Statistics</span>}
        place={stats ? statsSpan(stats) : error ?? (games ? 'No games match.' : 'Loading the full archive…')}
        sections={[{ id: 'sections', label: 'Sections', children: (
          <div className="flex flex-col gap-1">
            {STAT_SECTIONS.map(([id, label]) => (
              <TreeRow list key={id} label={label} onClick={() => go(id)} />
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<LeftRail variant="editor"
      file={<span className="truncate">{currentPresetName || 'Untitled'}</span>}
      pages={pages.map((p) => ({ id: p.id, label: p.name, selected: p.id === pageId, onClick: () => setPage(p.id) }))}
      onAddPage={() => addPage()}
      layers={useLayerRows()}
      list={<LayersList iconFor={iconFor} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<LeftRail variant="labs" rows={rows} onPick={(r) => r.run?.()} />
```
