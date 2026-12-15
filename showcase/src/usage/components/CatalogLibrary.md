# CatalogLibrary

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Library.jsx` |

## Import

```jsx
import { CatalogLibrary } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<CatalogLibrary
          title="Library"
          subtitle="Everything the app ships with, by chrome."
          tabs={VIEWS} tab={tab} onTab={setTab}
          label={`All ${CHROMES[tab].label}`}
          filters={s.filters} onFilters={(filters) => set({ filters })}
          query={s.query} onQuery={(query) => set({ query })}
          count={s.filters && `${files.length} of ${all.length}`}
          view={s.view} onView={(view) => { kept.scroll = 0; set({ view }) }}
          groups={{ label: 'Group', options: groups, selected: s.groups, onToggle: toggleGroup }}
          cards={files.map((f) => (f.kind ? { ...f, icon: <IconFrame {...kindTile(f.kind)} />
```
