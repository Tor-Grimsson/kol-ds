# MenuDropdownItem

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 8 across 3 files in 2 apps
- **Weighted inbound:** 11★ across 3 edges — 2×4★ · 1×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-monitor/src/rack/ModuleMenu.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/LiveFilterRows.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |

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

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<MenuDropdownItem onClick={() => onPark(p.mod.id)}>Park</MenuDropdownItem>)}
          {onDelete && <MenuDropdownItem onClick={() => onDelete(p.mod.id)}>Delete</MenuDropdownItem>}
        </>
```
