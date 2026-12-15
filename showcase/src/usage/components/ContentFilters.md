# ContentFilters

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 8 across 8 files in 2 apps
- **Weighted inbound:** 24★ across 8 edges — 8×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** CatalogPage, MediaInspector, MediaLibrary, MediaLibraryProvider, PrintsGrid, SettingsScaffold, StudioCreate, StudioCreateAction, which reach kol-atlas, kol-chess, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/LibraryLocal.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Work.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/prints/PrintsGrid.jsx` |

## Import

```jsx
import { ContentFilters } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<ContentFilters
      className={className}
      items={shown}
      title={title}
      totalCount={items.length}
      /* `tags` (kol-icons KOL_ICON_TAGS, 2026-11-05): search finds an icon by what it is for — "lab" finds the flasks */
      searchKeys={['name', 'tags']}
      searchValue={searchValue}
      onS
```

From `kol-website/apps/record/src/brand/pages/IconsGallery.jsx`:

```jsx
<ContentFilters
        tone="sunken"
        items={items}
        title="Icons"
        totalCount={items.length}
        searchKeys={['name']}
        /* TYPE first — the short group takes the first column; TAGS flows after it */
        filterGroups={[
          { label: 'Type', key: 'type', values: TYPES },
```

From `kol-website/apps/record/src/brand/pages/LibraryLocal.jsx`:

```jsx
<ContentFilters
          tone="sunken"
          items={items}
          title="Images"
          totalCount={items.length}
          searchKeys={['name']}
          filterGroups={[{ label: 'Group', key: 'group', values: groups }]}
          mutuallyExclusiveFilters={['group']}
          showCountOnlyWhenFilterin
```

From `kol-website/apps/web/src/routes/prints/PrintsGrid.jsx`:

```jsx
<ContentFilters
            layoutPlacement="header"
            items={ordered}
            title="All Prints"
            totalCount={prints.length}
            filterGroups={filterGroups}
            renderItem={renderPrints}
            layoutOptions={[{ value: 'list', label: 'LIST' }, { value: 'grid', label: 'GRID' }]}
            layoutClassName="kol-helper-14"
            defaultLayout="grid"
          />
```

From `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx`:

```jsx
<ContentFilters showCountOnlyWhenFiltering
          items={typefaces}
          title="All Typefaces"
          titleIcon={titleIcon}
          totalCount={totalCount}
          filterGroups={filterGroups}
          renderItem={renderItems}
          layoutPlacement="header"
          layoutOptions={layoutOptions}
          layoutClassName="kol-helper-14"
          defaultLayout="list"
          mutuallyExclusiveFilters={['name']}
          onFilterChange={handleFilterChange}
          customFilterKeys={['axis']}
        />
```
