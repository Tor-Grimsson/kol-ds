# Breadcrumb

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/pages/Library.jsx#L300`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor, kol-website
- **Drawn by:** BrowserTopBar, DocsCopyPage, DocsHome, DocsSearchField, DocsSite, DocsTopRail, Files, MediaInspector, MediaLibrary, MediaLibraryProvider, which reach kol-branding, kol-chess, kol-foundry, kol-fxr, kol-hq, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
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
