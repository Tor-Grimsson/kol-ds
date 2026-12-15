# ShellRail

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** shell
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-website`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges — 1×4★
- **Used in:** kol-website
- **Drawn by:** ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellNavColumn, ShellSearchScopeContext, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { ShellRail } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<ShellRail routes={routes} basePath={basePath} onNavigate={() => setIsNavDrawerOpen(false)} />
```

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<ShellRail routes={route.children ?? []} basePath={basePath} label={null} onNavigate={() => setIsTreeOpen(false)} />
```

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<ShellRail routes={routes} basePath={basePath} />
```
