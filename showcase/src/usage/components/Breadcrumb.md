# Breadcrumb

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 4 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-atlas, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Docs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/home/BrowserTopBar.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |

## Import

```jsx
import { Breadcrumb } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/home/BrowserTopBar.jsx`:

```jsx
<Breadcrumb size="lg" items={crumbs} className="flex-1" />
```

From `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx`:

```jsx
<Breadcrumb size="lg" items={crumbs.map(([label, to]) => (to ? { label, onPress: () => navigate(to) } : label))} className="min-w-0 flex-1 max-md:hidden" />
```

From `kol-atlas/apps/website/src/site/pages/Docs.jsx`:

```jsx
<Breadcrumb page={page} group={group} />
```

From `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx`:

```jsx
<Breadcrumb size="lg" items={[{ label: 'Media' }, ...[[bucketLabel, ''], ...crumbs.map((c, i) => [c, `${crumbs.slice(0, i + 1).join('/')}/`])].map(([label, p]) => ({ label, onPress: () => { setPrefix(p); setFile(null) } }))]} />
```
