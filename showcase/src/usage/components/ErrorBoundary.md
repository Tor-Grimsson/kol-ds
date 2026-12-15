# ErrorBoundary

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/web/src/components/errors/ErrorBoundary.jsx#L1-L102`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/App.jsx` |

## Import

```jsx
import { ErrorBoundary } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/App.jsx`:

```jsx
<ErrorBoundary>
      <HelmetProvider>
        {/* basename: the dev-only kolbox copy at /d sets it (vite.config.js kolboxCopy); unset everywhere else */}
        <BrowserRouter basename={window.__KOL_BASE}>
          <AppRoutes />
```
