# ShellSearchOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/morph/StepPicker.jsx` |
| 3 | 1 | `kol-mirror/src/pages/MirrorPlayground.jsx` |

## Import

```jsx
import { ShellSearchOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/morph/StepPicker.jsx`:

```jsx
<ShellSearchOverlay
      open
      onClose={onClose}
      suggestions={suggestions}
      results={results}
      query={query}
      onQueryChange={setQuery}
      onSelect={onSelect}
      placeholder="Search presets and files"
      selectLabel="Add step"
    />
```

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
