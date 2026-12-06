# Breadcrumb

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-atlas, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Docs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/home/BrowserTopBar.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx` |

## Import

```jsx
import { Breadcrumb } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/home/BrowserTopBar.jsx`:

```jsx
<Breadcrumb size="lg" items={crumbs} className="flex-1" />
```

From `kol-atlas/apps/website/src/site/pages/Docs.jsx`:

```jsx
<Breadcrumb page={page} group={group} />
```

From `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx`:

```jsx
<Breadcrumb size="lg" items={[{ label: 'Media' }, ...[[bucketLabel, ''], ...crumbs.map((c, i) => [c, `${crumbs.slice(0, i + 1).join('/')}/`])].map(([label, p]) => ({ label, onPress: () => { setPrefix(p); setFile(null) } }))]} />
```
