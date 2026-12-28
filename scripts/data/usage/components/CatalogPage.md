# CatalogPage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-mirror`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-branding, kol-mirror
- **Drawn by:** AppStudio

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/deck/DecksCatalog.jsx` |
| 3 | 1 | `kol-mirror/src/pages/LibraryPage.jsx` |

## Import

```jsx
import { CatalogPage } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DecksCatalog.jsx`:

```jsx
<CatalogPage
      preset="shelf"
      header={header ?? {
        title: 'Decks',
        subtitle: 'Every presentation. Open one to edit or present it; export as PDF, PNG or PPTX from its File menu.',
      }}
      items={(decks ?? []).map((d) =>
```

From `kol-mirror/src/pages/LibraryPage.jsx`:

```jsx
<CatalogPage
      key={view}
      preset="app"
      header={{ title: 'Library', subtitle: 'Modules and patches' }}
      items={files ? patches : modules}
      views={[{ value: 'patches', label: 'PATCHES' }, { value: 'modules', label: 'MODULES' }]}
      view={view}
      onViewChange={setView}
      filtersTitle={files ? 'All Patches' : 'All Modules'}
      filterGroups={files ? undefined : [{ label: 'Modules', key: 'group', values: MODULE_GROUP_VALUES }]}
      searchKeys={['title', 'name', 'group']}
      toCard={card}
    />
```
