# SearchInput

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 6 across 6 files in 3 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-foundry, kol-fxr, kol-website
- **Drawn by:** CollectionTable, Combobox, ContentFilters, DetailsOverlay, HomePhone, JourneyExplorer, MediaInspector, MenuList, MobileSettingsRow, RecordManager, ScreenActivity, ScreenFile and 6 more, which reach kol-atlas, kol-branding, kol-chess, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/tabs/TabsDocument.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/content/WorkViewToggle.jsx` |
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

From `kol-website/apps/foundry/src-c/components/content/WorkViewToggle.jsx`:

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

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<SearchInput value="" onChange={noop} placeholder="Find files or folders" aria-label="Find files or folders" />
```

From `kol-fxr/src/editor/tabs/TabsDocument.jsx`:

```jsx
<SearchInput variant="outline" size="sm" value={q} onChange={(e) => setQ(e.target?.value ?? e)} onClear={() => setQ('')} placeholder="Search tabs" shortcutHint="⇧⌘Y" />
```

From `kol-website/apps/metric/src/dashboard/Behaviours.jsx`:

```jsx
<SearchInput variant="outline" size="sm" value={q} onChange={(e) => setQ(e.target?.value ?? e)} onClear={() => setQ('')} placeholder="Search" />
```
