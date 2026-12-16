# MenuDropdownItem

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-monitor`
- **Real-world usages found:** 6 across 3 files in 2 apps
- **Weighted inbound:** 10★ across 3 edges — 1×4★ · 2×3★
- **Used in:** kol-chess, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-monitor/src/rack/ModuleMenu.jsx` |
| 3 | 1 | `kol-chess/src/database/QueryConsole.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/OscilloscopeModule.jsx` |

## Import

```jsx
import { MenuDropdownItem } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<MenuDropdownItem onClick={() => navigate(`/library/module/${p.mod.type}`)}>Open module page</MenuDropdownItem>
          {p.parked
            ? (onReturn && <MenuDropdownItem onClick={() => onReturn(p.mod.id)}>Return</MenuDropdownItem>)
            : (onPark && <MenuDropdownItem onClick={() => onPark(p.mod.id)}>Park</MenuDropdownItem>)}
          {onDelete && <MenuDropdownItem onClick={() => onDelete(p.mod.id)}>Delete</MenuDropdownItem>}
        </>
```

From `kol-chess/src/database/QueryConsole.jsx`:

```jsx
<MenuDropdownItem key={name} onClick={() =>
```

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<MenuDropdownItem onClick={() => onReturn(p.mod.id)}>Return</MenuDropdownItem>)
            : (onPark && <MenuDropdownItem onClick={() => onPark(p.mod.id)}>Park</MenuDropdownItem>)}
          {onDelete && <MenuDropdownItem onClick={() => onDelete(p.mod.id)}>Delete</MenuDropdownItem>}
        </>
```

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<MenuDropdownItem onClick={() => onPark(p.mod.id)}>Park</MenuDropdownItem>)}
          {onDelete && <MenuDropdownItem onClick={() => onDelete(p.mod.id)}>Delete</MenuDropdownItem>}
        </>
```

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<MenuDropdownItem onClick={() => onDelete(p.mod.id)}>Delete</MenuDropdownItem>}
        </>
```
