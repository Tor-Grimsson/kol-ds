# ResizableHandle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** ColumnBrowser, Rail, which reach kol-chess, kol-chrome-vcap, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Sections.jsx` |

## Import

```jsx
import { ResizableHandle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Sections.jsx`:

```jsx
<ResizableHandle axis="y"
          onDrag={(d) => { if (base.current == null) base.current = ref.current.offsetHeight; setH(Math.max(120, Math.round(base.current + d))) }}
          onEnd={() => { base.current = null; try { localStorage.setItem(heightKey(id), String(ref.current.offsetHeight)) } catch {} }} />
```

From `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx`:

```jsx
<ResizableHandle aria-label={t("studio.pane.resizeControls")} onDoubleClick={saveAfterReset} />
```

From `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx`:

```jsx
<ResizableHandle aria-label={t("studio.pane.resizeCode")} onDoubleClick={saveAfterReset} />
```
