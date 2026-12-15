# ShellHeader

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/web/src/components/shell/ShellHeader.jsx#L1-L153`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website
- **Drawn by:** ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellNavColumn, ShellSearchScopeContext, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { ShellHeader } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<ShellHeader
            brand={brand}
            nav={navItems}
            isActive={isActive}
            onNavigate={handleNavigate}
            actions={searchTrigger}
            menuBelowLg
            onMenuClick={() =>
```
