# CatalogPage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 6 across 5 files in 3 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-mirror/src/pages/LibraryPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/LibraryPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/dev/AppCardPage.jsx` |

## Import

```jsx
import { CatalogPage } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<CatalogPage variant="kolbox">
      <BrowserTopBar
        crumbs={['Library', ...(slug != null ? [file?.name ?? 'File not found'] : [])]}
      />
```

From `kol-monitor/src/pages/dev/AppCardPage.jsx`:

```jsx
<CatalogPage
      preset="app"
      header={{ title: 'App card', subtitle: 'CatalogPage preset="app" on your files' }}
      key={view}
      items={view === 'modules' ? MODULES : library}
      views={VIEWS}
      view={view}
      onViewChange={setView}
      searchKeys={['title', 'name']}
      toCard={toCard}
    />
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

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<CatalogPage variant="kolbox">
      <BrowserTopBar crumbs={crumbs} />
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogPage variant="kolbox"
      sidebar={!railHidden && (
        <HomeRail
          account={{ name: user?.name || user?.email || 'Not signed in', initial: (user?.name || user?.email)?.[0], picture: user?.picture ?? user?.avatar }}
          accountMenu={accountMenu}
          homeMenu={homeMenu}
          starred={starred}
          search={query}
          onSearch={setQuery}
          recent={recent}
          items={PLACES.map((p) => ({ ...p, selected: p.id === place, onClick: p.run ?? (() => setPlace(p.id)), onDrop: DROPS[p.id], action: p.id === DRAFTS.id ? { label: 'New file', icon: 'plus', run: create } : undefined }))}
        />
```
