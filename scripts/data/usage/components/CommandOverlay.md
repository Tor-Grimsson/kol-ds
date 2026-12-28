# CommandOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/search/`
- **Real-world usages found:** 16 across 12 files in 7 apps
- **Weighted inbound:** 36★ across 12 edges: 12×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AppHub, DatabaseSearch, MediaInspector, ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellSearchScopeContext, ShortcutsOverlay, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 2 | `kol-monitor/src/chassis/AppFrame.jsx` |
| 3 | 2 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/App.jsx` |
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/search/ModalSearchHost.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowShortcuts.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/ModalSearchModules.jsx` |
| 3 | 1 | `kol-mirror/src/pages/MirrorPlayground.jsx` |
| 3 | 1 | `kol-monitor/src/rack/ModuleSearch.jsx` |

## Import

```jsx
import { CommandOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/site/src/App.jsx`:

```jsx
<CommandOverlay
        open={open}
        onClose={() => { setOpen(false); setQ('') }}
        query={q}
        onQueryChange={setQ}
        results={search(q)}
        onSelect={(r) => { setOpen(false); setQ(''); navigate(r.to) }}
        placeholder="Search boards"
      />
```

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<CommandOverlay open={finder} onClose={closeFinder} query={find} onQueryChange={setFind} results={found}
        suggestions={finder ? games.slice(0, 20).map(gameRow) : []} onSelect={(row) => row.run?.()}
        placeholder="Find a game by name or opening…" selectLabel="Load game" aria-label="Find a game" />
```

From `kol-fxr/src/editor/search/ModalSearchHost.jsx`:

```jsx
<CommandOverlay size="md"
      open={open}
      onClose={() => setOpen(false)}
      query={query}
      onQueryChange={setQuery}
      tabs={TABS}
      tab={tab}
      onTab={setTab}
      groups={groups}
      active={active}
      onActive={setActive}
      onSelect={run}
      empty={mode === 'editor' ? 'Search files, layers, pages, tools, menu actions and shortcuts by name.' : 'Search files, pages, menu actions and shortcuts by name.'}
    />
```

From `kol-mirror/src/pages/MirrorPlayground.jsx`:

```jsx
<CommandOverlay
        size="lg"
        open={palette === 'search'}
        onClose={() => { setPalette(null); setModuleQuery('') }}
        query={moduleQuery}
        onQueryChange={setModuleQuery}
        results={moduleQuery.trim() ? searchModules(moduleQuery).map(moduleRow) : []}
        suggestions={MODULE_ROWS}
        placeholder="Search modules…"
        selectLabel="Add module"
        onSelect={(m) => m.add?.(paletteApi)}
      />
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<CommandOverlay open={command} onClose={closeCommand} query={query} onQueryChange={setQuery} results={results} suggestions={rows}
          onSelect={(row) => row.run?.()} placeholder="Go to, search patches and modules…" selectLabel="Open" />
```
