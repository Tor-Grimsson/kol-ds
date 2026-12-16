# MenuRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr`
- **Real-world usages found:** 5 across 2 files in 2 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-branding, kol-fxr
- **Drawn by:** ContextMenu, MenuDivider, MenuDropdownDivider, MenuDropdownItem, MenuDropdownNest, MenuFlyout, MenuItem, MenuList, ModuleOscilloscope, which reach kol-atlas, kol-chess, kol-foundry, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/shell/LiveFilterRows.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |

## Import

```jsx
import { MenuRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<MenuRow rowClass={ROW} onClick={keep(() => onOff(on.length === g.values.length ? [...g.values] : []))} indicator={on.length === g.values.length ? 'check' : undefined}>{g.all ?? 'All'}</MenuRow>
      <MenuDivider className="kol-menu-rule" />
```

From `kol-fxr/src/editor/shell/LiveFilterRows.jsx`:

```jsx
<MenuRow onClick={t.clear} disabled={t.chain.length === 0}>None</MenuRow>
      <MenuDivider />
```

From `kol-fxr/src/editor/shell/LiveFilterRows.jsx`:

```jsx
<MenuRow key={f.id} onClick={() => t.apply(f)} shortcut={check(t.inChain(f.id))}>{fx().liveFilterLabel(f)}…</MenuRow>
          ))}
        </MenuFlyout>
      )))}
    </>
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<MenuRow key={v} rowClass={ROW} onClick={keep(() =>
```

From `kol-fxr/src/editor/shell/LiveFilterRows.jsx`:

```jsx
<MenuRow key={f.id} onClick={() => t.apply(f)} disabled={!t.target} shortcut={check(t.inChain(f.id))}>{fx().liveFilterLabel(f)}…</MenuRow>
```
