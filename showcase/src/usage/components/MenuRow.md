# MenuRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-branding
- **Drawn by:** ContextMenu, MenuDivider, MenuDropdownDivider, MenuDropdownItem, MenuDropdownNest, MenuFlyout, MenuItem, MenuList, ModuleOscilloscope, which reach kol-atlas, kol-chess, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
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

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<MenuRow key={v} rowClass={ROW} onClick={keep(() =>
```
