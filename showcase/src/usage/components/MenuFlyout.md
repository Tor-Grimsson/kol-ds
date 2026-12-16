# MenuFlyout

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** AddLayerButton, LayerStack, MenuBar, which reach kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/LiveFilterRows.jsx` |

## Import

```jsx
import { MenuFlyout } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/LiveFilterRows.jsx`:

```jsx
<MenuFlyout flyout key={g.label} label={g.label} disabled={!t.target} scroll>
          {g.filters.map((f) => (
            <MenuRow key={f.id} onClick={() => t.apply(f)} shortcut={check(t.inChain(f.id))}>{fx().liveFilterLabel(f)}…</MenuRow>
          ))}
        </MenuFlyout>
      )))}
    </>
```
