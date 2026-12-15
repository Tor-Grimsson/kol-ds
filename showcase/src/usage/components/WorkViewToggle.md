# WorkViewToggle

- **Package:** `@kolkrabbi/kol-content`
- **Category:** flat
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/web/src/components/layout/Navbar.jsx#L10-L147`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/layout/website/Navbar.jsx` |
| 3 | 1 | `kol-website/apps/web/src/site.jsx` |

## Import

```jsx
import { WorkViewToggle } from '@kolkrabbi/kol-content'
```

## Real usage

From `kol-website/apps/web/src/site.jsx`:

```jsx
<WorkViewToggle
      className="max-sm:[&>:last-child]:hidden"
      view={viewMode}
      onView={setViewMode}
      query={searchQuery}
      onQuery={setSearchQuery}
      listIcon="view-list"
    />
```

From `kol-website/apps/foundry/src-c/components/layout/website/Navbar.jsx`:

```jsx
<WorkViewToggle />
```
