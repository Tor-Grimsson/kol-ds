# Breadcrumb

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/pages/Library.jsx#L300`
- **Real-world usages found:** 3 across 3 files in 3 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor, kol-website
- **Drawn by:** BrowserTopBar, Files, MediaInspector, MediaLibrary, MediaLibraryProvider, which reach kol-branding, kol-chess, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/docs/DocsPage.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldViewport.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |

## Import

```jsx
import { Breadcrumb } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/field/FieldViewport.jsx`:

```jsx
<Breadcrumb aria-label="Levels" items={crumbs.map((c, i) => ({ label: c.name, onPress: () => leaveTo(i) }))} />
```

From `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx`:

```jsx
<Breadcrumb size="lg" items={crumbs.map(([label, to]) => (to ? { label, onPress: () => navigate(to) } : label))} className="min-w-0 flex-1 max-md:hidden" />
```

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<Breadcrumb items={crumbs} className="mb-3" />
```
