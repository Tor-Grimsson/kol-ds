# SiteLayout

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-branding`
- **Real-world usages found:** 5 across 5 files in 1 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/sections/App.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/App.jsx` |

## Import

```jsx
import { SiteLayout } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/apps/brand/src/App.jsx`:

```jsx
<SiteLayout navTree={NAV} sideNav={{ footer: false }} pageWash="var(--kol-fg-02)" />
```

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<SiteLayout navTree={NAV} sideNav={{ footer: false }} pageWash="var(--kol-fg-02)" header={<TabsHeader />
```

From `kol-branding/apps/brand/src/hub/App.jsx`:

```jsx
<SiteLayout navTree={NAV} sideNav={{ bottomItems: BOTTOM, footer: false }} pageWash="var(--kol-fg-02)" />
```

From `kol-branding/apps/brand/src/sections/App.jsx`:

```jsx
<SiteLayout navTree={NAV} pageWash="var(--kol-fg-02)" />
```

From `kol-branding/apps/site/src/App.jsx`:

```jsx
<SiteLayout navTree={NAV_TREE} sideNav={{ isActive: isRowActive(pathname), footer: false }} pageWash={pathname === '/' ? undefined : 'var(--kol-fg-02)'} />
```
