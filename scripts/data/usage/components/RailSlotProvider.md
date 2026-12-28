# RailSlotProvider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** hooks
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/workspace/src/components/Shell.jsx` |

## Import

```jsx
import { RailSlotProvider } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/workspace/src/components/Shell.jsx`:

```jsx
<RailSlotProvider>
    <AppShell
      touch="drawer"
      items={items}
      logomark={{ svgUrl: '/favicon.svg', title: 'Workspace' }}
      currentPath={current ? key(current) : ''}
      onNavigate={navigate}
      railFade={false}
    >
      {children}
    </AppShell>
    <ThemeAtFoot />
```
