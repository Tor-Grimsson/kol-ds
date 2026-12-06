# AccountMenu

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/ui/RightRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/play/Present.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/HomeRail.jsx` |

## Import

```jsx
import { AccountMenu } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/play/Present.jsx`:

```jsx
<AccountMenu compact initial={(user?.name || user?.email)?.[0]?.toUpperCase() ?? <Icon name="user" size={14} />
```

From `kol-fxr/src/editor/ui/HomeRail.jsx`:

```jsx
<AccountMenu compact showName initial={initial} src={account?.picture} name={account?.name} aria-expanded={menu} onClick={() => setMenu((o) => !o)} data-account />
```
