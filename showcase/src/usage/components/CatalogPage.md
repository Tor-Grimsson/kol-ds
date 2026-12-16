# CatalogPage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 7 across 6 files in 4 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-branding, kol-fxr, kol-mirror, kol-monitor
- **Drawn by:** AppStudio, CatalogHome, HubHome, NotesCatalog, which reach kol-atlas, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DecksCatalog.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-mirror/src/pages/LibraryPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/LibraryPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/dev/AppCardPage.jsx` |

## Import

```jsx
import { CatalogPage } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DecksCatalog.jsx`:

```jsx
<CatalogPage
      preset="shelf"
      header={header ?? {
        title: 'Decks',
        subtitle: 'Every presentation. Open one to edit or present it; export as PDF, PNG or PPTX from its File menu.',
      }}
      items={(decks ?? []).map((d) =>
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogPage browser sidebar={rail}>
        {topBar}
        <CatalogSearch {...s.results} onOpen={openHit}
          card={(item) => (item.folderCard
            ? <ContentCard file={{ id: item.id, name: item.title, icon: 'folder' }} meta={<span>Edited {ago(item.modified)}</span>} onOpen={() => openHit(item)} />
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
<CatalogPage browser>
      <BrowserTopBar
        crumbs={['Library', ...(slug != null ? [file?.name ?? 'File not found'] : [])]}
      />
```
