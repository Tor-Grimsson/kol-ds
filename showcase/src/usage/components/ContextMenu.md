# ContextMenu

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-monitor
- **Drawn by:** AppItemMenuProvider, MediaInspector, which reach kol-atlas, kol-branding, kol-fxr, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/rack/ModuleMenu.jsx` |

## Import

```jsx
import { ContextMenu } from '@kolkrabbi/kol-component'
```

## Real usage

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
