# MenuDropdownItem

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 9 across 4 files in 3 apps
- **Weighted inbound:** 14★ across 4 edges — 2×4★ · 2×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-monitor/src/rack/ModuleMenu.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/LiveFilterRows.jsx` |
| 3 | 1 | `kol-chess/src/database/QueryConsole.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/OscilloscopeModule.jsx` |

## Import

```jsx
import { MenuDropdownItem } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/LiveFilterRows.jsx`:

```jsx
<MenuDropdownItem onClick={t.clear} disabled={t.chain.length === 0}>None</MenuDropdownItem>
      <MenuDropdownDivider />
```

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

From `kol-fxr/src/editor/shell/LiveFilterRows.jsx`:

```jsx
<MenuDropdownItem key={f.id} onClick={() => t.apply(f)} shortcut={check(t.inChain(f.id))}>{fx().liveFilterLabel(f)}…</MenuDropdownItem>
          ))}
        </MenuDropdownNest>
      )))}
    </>
```

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<MenuDropdownItem onClick={() => onReturn(p.mod.id)}>Return</MenuDropdownItem>)
            : (onPark && <MenuDropdownItem onClick={() => onPark(p.mod.id)}>Park</MenuDropdownItem>)}
          {onDelete && <MenuDropdownItem onClick={() => onDelete(p.mod.id)}>Delete</MenuDropdownItem>}
        </>
```
