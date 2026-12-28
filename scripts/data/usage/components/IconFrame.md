# IconFrame

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/layout/Table.jsx#L66`
- **Real-world usages found:** 31 across 13 files in 3 apps
- **Weighted inbound:** 42★ across 13 edges: 3×4★ · 10×3★
- **Used in:** kol-branding, kol-fxr, kol-website
- **Drawn by:** ContentFilters, MediaInspector, ProfileCard, SettingsScaffold, ShellContentWidthContext, ShellFullHeightContext, ShellHeader, ShellLayout, ShellNavCollapsedContext, ShellSearchScopeContext, StudioCreate, StudioCreateAction, which reach kol-chess, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 12 | `kol-fxr/src/editor/pages/Home.jsx` |
| 4 | 4 | `kol-website/apps/media/src/App.jsx` |
| 4 | 3 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/SpecimenHeader.jsx` |
| 3 | 1 | `kol-fxr/src/editor/files/kindIcon.js` |
| 3 | 1 | `kol-fxr/src/editor/layout/Table.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/pages/FontsInUse.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/SpecimenSectionHeader.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/SpecimenSectionHeader.jsx` |
| … | | _1 more_ |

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

From `kol-fxr/src/editor/files/kindIcon.js`:

```jsx
<IconFrame {...kindTile(type)} />
```

From `kol-branding/fixtures/media-fixture/src/tool.jsx`:

```jsx
<IconFrame name="folder" variant="primary" size="sm" onClick={media.clearChanges} aria-label="Clear changes" />
```

From `kol-branding/fixtures/media-fixture/src/tool.jsx`:

```jsx
<IconFrame name="grid" variant="primary" size="sm" onClick={() => setFormatsOpen(true)} aria-label="File formats" />
```
