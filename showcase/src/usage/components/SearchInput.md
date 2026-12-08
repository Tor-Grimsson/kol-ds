# SearchInput

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 4 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-foundry, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/tabs/TabsDocument.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Behaviours.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/WorkViewToggle.jsx` |

## Import

```jsx
import { SearchInput } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<SearchInput variant="float" size="md" className="!h-9 w-full !rounded-lg" placeholder="Search projects" value={query}
              onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
```

From `kol-website/apps/web/src/components/content/WorkViewToggle.jsx`:

```jsx
<SearchInput
        expanding
        size="lg"
        iconSize={16}
        open={open}
        onOpenChange={handleOpenChange}
        value={query}
        onChange={(e) => onQuery?.(e.target.value)}
        placeholder={placeholder}
        triggerLabel="Search projects"
      />
```

From `kol-fxr/src/editor/tabs/TabsDocument.jsx`:

```jsx
<SearchInput variant="outline" size="sm" value={q} onChange={(e) => setQ(e.target?.value ?? e)} onClear={() => setQ('')} placeholder="Search tabs" shortcutHint="⇧⌘Y" />
```

From `kol-website/apps/metric/src/dashboard/Behaviours.jsx`:

```jsx
<SearchInput variant="outline" size="sm" value={q} onChange={(e) => setQ(e.target?.value ?? e)} onClear={() => setQ('')} placeholder="Search" />
```
