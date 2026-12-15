# LeftRail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-fxr`
- **Real-world usages found:** 5 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-atlas, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Dashboard.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Docs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { LeftRail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<LeftRail
      variant="editor"
      float={float}
      collapsed={!float && layout.leftCollapsed}
      onCollapse={toggleMinimize}
      file={(
        /* the file title is a SPLIT BUTTON (his words 2026-11-19: "this is a split button"), the DS's own
           `ButtonSplit variant="joined"` in the gho
```

From `kol-atlas/apps/website/src/site/pages/Dashboard.jsx`:

```jsx
<LeftRail current={screen.id} open={menu} onClose={() => setMenu(false)} org={org} onOrg={pickOrg} />
```

From `kol-atlas/apps/website/src/site/pages/Docs.jsx`:

```jsx
<LeftRail groups={GROUPS} current={page} open={menu} onClose={() => setMenu(false)} filterRef={filter} />
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<LeftRail variant="labs" rows={[...rows, RANDOMISER_ROW]} onPick={pick} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<LeftRail variant="labs" rows={rows} onPick={(r) => r.run?.()} />
```
