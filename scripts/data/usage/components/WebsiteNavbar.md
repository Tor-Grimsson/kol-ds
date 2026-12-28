# WebsiteNavbar

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** website
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |

## Import

```jsx
import { WebsiteNavbar } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<WebsiteNavbar wordmark={wordmark} logomark={logomark} name="Kolkrabbi Foundry" navItems={NAV} takeover={{ social: SOCIAL }}
          tools={lines.length ? { routes: [''], node: <Button size="lg" variant="ghost" onClick={() => cart.show(true)}>{`Cart ${lines.length}`}</Button> } : undefined} />
```
