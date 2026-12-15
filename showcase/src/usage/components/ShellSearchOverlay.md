# ShellSearchOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror` `used-by/kol-monitor`
- **Origin:** `kol-monorepo/apps/web/src/components/shell/ShellSearchOverlay.jsx#L1-L118`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/pages/MirrorPlayground.jsx` |
| 3 | 1 | `kol-monitor/src/rack/ModuleSearch.jsx` |

## Import

```jsx
import { ShellSearchOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/pages/MirrorPlayground.jsx`:

```jsx
<ShellSearchOverlay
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

From `kol-monitor/src/rack/ModuleSearch.jsx`:

```jsx
<ShellSearchOverlay
      open={open}
      onClose={close}
      query={query}
      onQueryChange={setQuery}
      results={results}
      suggestions={suggestions}
      placeholder="Search modules…"
      selectLabel="Add module"
      /* the KOL's back arrow (kol-component 0.265.0, CommandOverlayModes): it, or Ba
```
