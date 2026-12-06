# TakeoverMenu

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** website
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/layout/website/Navbar.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx` |

## Import

```jsx
import { TakeoverMenu } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-website/apps/web/src/components/layout/website/Navbar.jsx`:

```jsx
<TakeoverMenu open={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} logomark={logomark} name={name} navItems={navItems} {...takeover} />
```

From `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx`:

```jsx
<TakeoverMenu open={menuOpen} onClose={() => setMenuOpen(false)} {...TAKEOVER} />
```
