# ShellSidebar

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** shell
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-hq` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/web/src/components/shell/ShellSidebar.jsx#L1-L149`
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-hq/apps/site/src/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx` |

## Import

```jsx
import { ShellSidebar } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx`:

```jsx
<ShellSidebar
        routes={WORKSHOP_ROUTES}
        basePath="/workshop"
        label="Workshop"
        labelTo="/workshop"
        onNavigate={onNavigate}
      />
```

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<ShellSidebar routes={SPACES} basePath="/" label="Repos" onNavigate={onNavigate} />
```

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<ShellSidebar key={c || 'root'} routes={tree.filter((g) => g.category === c)} basePath="/" label={c || 'Overview'} onNavigate={onNavigate} />
```
