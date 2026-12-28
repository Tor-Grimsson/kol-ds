# TabsDocument

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/tabs/TabsDocument.jsx#L117`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr
- **Drawn by:** DatabaseTabs, TypeScreenChrome, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/KolboxView.jsx` |
| 3 | 1 | `kol-fxr/src/editor/tabs/TabsDocument.jsx` |

## Import

```jsx
import { TabsDocument } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/tabs/TabsDocument.jsx`:

```jsx
<TabsDocument ariaLabel="Open files" tabs={strip} value={active} onChange={activateTab} onClose={closeTabId} closeLabel="Close tab" shrink
        onNew={askCreate} newLabel="Create" dragRegion={drag} inset={TAURI ? 80 : undefined}
        trailing={<Button ref={more} size="md" iconOnly="chevron-down" iconSize={16} aria-label="Search tabs" aria-haspopup="menu" aria-expanded={open}
          onClick={() => setOpen((o) => !o)} data-tabs-more />
```

From `kol-fxr/src/editor/KolboxView.jsx`:

```jsx
<TabsDocument />
```
