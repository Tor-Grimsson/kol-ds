# ContentFilters

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Work.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/prints/PrintsGrid.jsx` |

## Import

```jsx
import { ContentFilters } from '@kolkrabbi/kol-component'
```

## Real usage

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

From `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx`:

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

From `kol-website/apps/web/src/routes/Stack.jsx`:

```jsx
<ContentFilters
                layoutPlacement="header"
                items={otherArticles}
                title="Stack Articles"
                totalCount={otherArticles.length}
                filterGroups={filterGroups}
                mutuallyExclusiveFilters={['type']}
                renderItem={renderArticles}
                layoutOptions={[{ value: 'list', label: 'LIST' }, { value: 'grid', label: 'GRID' }]}
                /* LIST/GRID sits in the RECENT/SAVED spot here, so it wears that spot's voice */
                layoutClassName="kol-helper-14"
                defaultLayout="grid"
              />
```

From `kol-website/apps/web/src/routes/Work.jsx`:

```jsx
<ContentFilters
      layoutPlacement="header"
      items={projects.map((p) => ({ ...p, type: TYPE_LABELS[p.type] || p.type }))}
      title="All Projects"
      totalCount={total}
      filterGroups={filterGroups}
      mutuallyExclusiveFilters={['type']}
      layoutOptions={[{ value: 'list', label: 'LIST' }, { value: 'grid', label: 'GRID' }]}
      layoutClassName="kol-helper-14"
      renderItem={(filteredItems, _view, layout) => <ListRows projects={filteredItems} layout={layout} />
```
