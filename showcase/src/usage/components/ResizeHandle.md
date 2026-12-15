# ResizeHandle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website
- **Drawn by:** ColumnBrowser, which reach kol-atlas, kol-branding, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Sections.jsx` |

## Import

```jsx
import { ResizeHandle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Sections.jsx`:

```jsx
<ResizeHandle axis="y"
          onDrag={(d) => { if (base.current == null) base.current = ref.current.offsetHeight; setH(Math.max(120, Math.round(base.current + d))) }}
          onEnd={() => { base.current = null; try { localStorage.setItem(key, String(ref.current.offsetHeight)) } catch {} }} />
```
