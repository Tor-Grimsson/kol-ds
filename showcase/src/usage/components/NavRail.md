# NavRail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-atlas
- **Drawn by:** SideNav, which reach kol-branding, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Shell.jsx` |

## Import

```jsx
import { NavRail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/workspace/src/components/Shell.jsx`:

```jsx
<NavRail items={items} logomark={logomark} currentPath={currentPath} onNavigate={(path, ...rest) => { setOpen(false); return onNavigate?.(path, ...rest) }} drawer fade={false} preset="app" />
```
