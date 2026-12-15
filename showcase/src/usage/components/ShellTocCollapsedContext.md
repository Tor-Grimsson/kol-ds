# ShellTocCollapsedContext

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website
- **Drawn by:** PageLayout, ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellNavColumn, ShellSearchScopeContext, ShellTocContext, SiteLayout, which reach kol-branding, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { ShellTocCollapsedContext } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<ShellTocCollapsedContext.Provider value={setTocCollapsed}>
```
