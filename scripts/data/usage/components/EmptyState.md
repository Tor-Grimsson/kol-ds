# EmptyState

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-hq`
- **Real-world usages found:** 4 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-hq
- **Drawn by:** HomePhone, MobileFileList, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch, which reach kol-chess, kol-foundry, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { EmptyState } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<EmptyState icon="log-in" title="Signed out" description="Sign in to see the board. It loads when you come back to this page.">{signIn}</EmptyState>
    : error ? <EmptyState icon="info" title="The board did not load" description={error.message} />
```

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<EmptyState icon="info" title="The board did not load" description={error.message} />
```

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<EmptyState icon="checklist" title="There is no board yet" />
```

From `kol-hq/apps/folio-hq/src/dashboard/Dashboard.jsx`:

```jsx
<EmptyState icon="folder" title="No projects" />
```
