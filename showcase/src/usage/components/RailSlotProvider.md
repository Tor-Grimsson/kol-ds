# RailSlotProvider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** hooks
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-atlas, kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Shell.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Shell.jsx` |

## Import

```jsx
import { RailSlotProvider } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/workspace/src/components/Shell.jsx`:

```jsx
<RailSlotProvider>
    <Drawer
      items={items}
      logomark={{ svgUrl: '/atlas-mark.svg', title: 'Atlas' }}
      currentPath={current ? key(current) : ''}
      onNavigate={navigate}
    >
      {children}
    </Drawer>
    <ThemeAtFoot />
```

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
