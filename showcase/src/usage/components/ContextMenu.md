# ContextMenu

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 3 across 3 files in 3 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |
| 3 | 1 | `kol-monitor/src/rack/ModuleMenu.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioWrite.jsx` |

## Import

```jsx
import { ContextMenu } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/record/src/folio/FolioWrite.jsx`:

```jsx
<ContextMenu at={ctx} items={ctx.items} onClose={closeCtx} />
```

From `kol-fxr/src/editor/compose/CanvasArea.jsx`:

```jsx
<ContextMenu menu={ctxMenu}>
        {(layerId) => (
          <CanvasMenuItems
            layer={layerId ? findLayerDeep(layers, layerId) : null}
            onClose={ctxMenu.close}
            ops={{
              select, duplicateLayer, removeLayer, toggleLayer, toggleLayerLock, updateLayer,
              flattenSelected, releaseBoolean, flattenText, enterCrop, convertShapeToPath,
              useAsMask, releaseMask, layerBelow,
              undo, redo, canUndo, canRedo,
            }}
          />
```

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<ContextMenu menu={menu}>
      {(p) => p && (
        <>
          <MenuDropdownItem onClick={() => navigate(`/library/module/${p.mod.type}`)}>Open module page</MenuDropdownItem>
          {p.parked
            ? (onReturn && <MenuDropdownItem onClick={() => onReturn(p.mod.id)}>Return</MenuDropdownItem>)
            : (onPark && <MenuDropdownItem onClick={() => onPark(p.mod.id)}>Park</MenuDropdownItem>)}
          {onDelete && <MenuDropdownItem onClick={() => onDelete(p.mod.id)}>Delete</MenuDropdownItem>}
        </>
```
