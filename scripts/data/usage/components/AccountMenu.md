# AccountMenu

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/ui/HomeRail.jsx#L160-L169`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** HomeRail, NavRail, PresentFrame, which reach kol-chess, kol-foundry, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/ui/RightRail.jsx` |

## Import

```jsx
import { AccountMenu } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/ui/RightRail.jsx`:

```jsx
<AccountMenu compact initial={(user?.name || user?.email)?.[0]?.toUpperCase() ?? <Icon name="user" size={14} />
```
