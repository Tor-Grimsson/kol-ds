# MenuList

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** AppItemMenuProvider, DatePicker, FloatActionMenu, HomePhone, InputSuggest, LayerStack, MediaInspector, MediaLibrary, MediaLibraryProvider, Menu, MenuDropdown, MenuFilter and 10 more, which reach kol-branding, kol-chess, kol-foundry, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |

## Import

```jsx
import { MenuList } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MenuList beside={false} items={[...(title ? [{ heading: title }] : []), ...groups.flatMap((rows, i) => (i > 0 ? [{ divider: true }, ...rows] : rows))]} />
```
