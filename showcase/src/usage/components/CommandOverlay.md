# CommandOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/search/`
- **Real-world usages found:** 10 across 8 files in 4 apps
- **Weighted inbound:** 24★ across 8 edges — 8×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-website
- **Drawn by:** AppHub, CommandPalette, MediaInspector, ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellNavColumn, ShellSearchOverlay, ShellSearchScopeContext, ShortcutsOverlay, ToolRow, which reach kol-atlas, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/App.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/search/ModalSearchHost.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowShortcuts.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/ModalSearchModules.jsx` |
| 3 | 1 | `kol-website/apps/record/src/App.jsx` |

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

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<CommandOverlay open={open} onClose={onClose} query={q} onQueryChange={setQ} results={results} suggestions={suggestions} placeholder="Search"
      selectLabel="Filter"
      onSelect={(r) => onPick(r.item.section ? { section: r.item.section } : { key: r.item.key, op: 'eq', value: r.item.value })} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<CommandOverlay open={overlay === 'search'} onClose={() => setOverlay(null)} query={query} onQueryChange={setQuery}
        results={[...commands, ...pageRows].filter((c) => match(c.label))} suggestions={commands} onSelect={(r) => { setOverlay(null); r.run() }}
        placeholder="Search tools, actions, pages…" shortcutHint="⌘K" selectLabel="Run" enterLabel="Run"
        tabs={[{ id: 'all', label: 'All' }, { id: 'actions', label: 'Actions' }, { id: 'tools', label: 'Tools' }, { id: 'pages', label: 'Pages' }]} />
```

From `kol-fxr/src/monitor/rack/ModalSearchModules.jsx`:

```jsx
<CommandOverlay
      open={open}
      onClose={close}
      query={query}
      onQueryChange={setQuery}
      placeholder="Search modules…"
      groups={groups}
      active={active}
      onActive={setActive}
      onSelect={(item) => {
        const s = SCOPES.find((x) => x.id === item.id)
        if (s) return setScope(s)
        const row = findCompatibleRow(rows, item, capacity)
        if (row) onAdd(item.id, row.id)
        close()
      }}
    />
```
