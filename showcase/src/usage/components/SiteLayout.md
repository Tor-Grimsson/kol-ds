# SiteLayout

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Real-world usages found:** 6 across 6 files in 2 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-branding, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand-hub/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand-sections/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/document/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/App.jsx` |
| 3 | 1 | `kol-website/apps/record/src/App.jsx` |

## Import

```jsx
import { SiteLayout } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/apps/brand/src/App.jsx`:

```jsx
<SiteLayout navTree={NAV} sideNav={{ footer: false }} pageWash="var(--kol-fg-02)" />
```

From `kol-website/apps/record/src/App.jsx`:

```jsx
<SiteLayout navTree={NAV_TREE} pageWash={pathname === '/' ? undefined : 'var(--kol-fg-02)'} bare />
```

From `kol-branding/apps/brand-hub/src/App.jsx`:

```jsx
<SiteLayout navTree={NAV} sideNav={{ bottomItems: BOTTOM, footer: false }} pageWash="var(--kol-fg-02)" />
```

From `kol-branding/apps/brand-sections/src/App.jsx`:

```jsx
<SiteLayout navTree={NAV} pageWash="var(--kol-fg-02)" />
```

From `kol-branding/apps/document/src/App.jsx`:

```jsx
<SiteLayout navTree={NAV} sideNav={{ footer: false }} pageWash="var(--kol-fg-02)" header={<TabsHeader />
```
