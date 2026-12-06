# IconFrame

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 30 across 14 files in 4 apps
- **Weighted inbound:** 45★ across 14 edges — 3×4★ · 11×3★
- **Used in:** kol-branding, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 9 | `kol-fxr/src/editor/pages/Home.jsx` |
| 4 | 4 | `kol-website/apps/media/src/App.jsx` |
| 4 | 3 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 3 | 2 | `kol-monitor/src/rack/Workbench.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/SpecimenHeader.jsx` |
| 3 | 1 | `kol-fxr/src/editor/files/kindIcon.js` |
| 3 | 1 | `kol-fxr/src/editor/layout/Table.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/FileCard.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/HomeRail.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| … | | _2 more_ |

## Import

```jsx
import { IconFrame } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/media/src/App.jsx`:

```jsx
<IconFrame
      name="mode-toggle-01"
      variant="nav"
      size="sm"
      onClick={cycle}
      title={dark ? 'Switch to light' : 'Switch to dark'}
      aria-label={dark ? 'Switch to light' : 'Switch to dark'}
    />
```

From `kol-branding/fixtures/media-fixture/src/tool.jsx`:

```jsx
<IconFrame name="mode-toggle-01" variant="primary" size="sm" onClick={cycle} aria-label={dark ? 'Switch to light' : 'Switch to dark'} />
```

From `kol-monitor/src/rack/Workbench.jsx`:

```jsx
<IconFrame name="trash" variant="ghost" size="xs" iconSize={16} className="hover:[--kol-tone-fg:var(--kol-surface-on-primary)]" aria-label={`Delete ${def.label}`} onClick={(e) => { e.stopPropagation(); onDelete?.(mod.id) }} />
```

From `kol-fxr/src/editor/files/kindIcon.js`:

```jsx
<IconFrame {...kindTile(type)} />
```

From `kol-branding/fixtures/media-fixture/src/tool.jsx`:

```jsx
<IconFrame name="folder" variant="primary" size="sm" onClick={media.clearChanges} aria-label="Clear changes" />
```
