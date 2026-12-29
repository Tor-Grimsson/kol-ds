# IconFrame

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/layout/Table.jsx#L66`
- **Real-world usages found:** 26 across 13 files in 4 apps
- **Weighted inbound:** 41★ across 13 edges: 2×4★ · 11×3★
- **Used in:** kol-branding, kol-fxr, kol-monitor, kol-website
- **Drawn by:** ContentFilters, MediaInspector, ProfileCard, SettingsScaffold, ShellContentWidthContext, ShellFullHeightContext, ShellHeader, ShellLayout, ShellNavCollapsedContext, ShellSearchScopeContext, StudioCreate, StudioCreateAction, which reach kol-chess, kol-chrome-vcap, kol-foundry, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-fxr/src/editor/pages/Home.jsx` |
| 4 | 3 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/SpecimenHeader.jsx` |
| 3 | 1 | `kol-fxr/src/editor/files/kindIcon.js` |
| 3 | 1 | `kol-fxr/src/editor/layout/Table.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-monitor/src/pages/shipped.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/pages/FontsInUse.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/SpecimenSectionHeader.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/SpecimenSectionHeader.jsx` |
| … | | _1 more_ |

## Import

```jsx
import { IconFrame } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/fixtures/media-fixture/src/tool.jsx`:

```jsx
<IconFrame name="mode-toggle-01" variant="primary" size="sm" onClick={cycle} aria-label={dark ? 'Switch to light' : 'Switch to dark'} />
```

From `kol-monitor/src/pages/shipped.jsx`:

```jsx
<IconFrame size="3xs" name={MARKS[type].icon} {...FILLS[type]} />
```

From `kol-website/apps/foundry/src/pages/FontsInUse.jsx`:

```jsx
<IconFrame name="chevron-right" variant="accent" size="lg" iconSize={16} className="shrink-0 !bg-surface-on-primary !text-surface-primary transition-colors group-hover:!bg-accent-primary group-hover:!text-white" />
```

From `kol-fxr/src/editor/files/kindIcon.js`:

```jsx
<IconFrame {...kindTile(type)} />
```

From `kol-branding/fixtures/media-fixture/src/tool.jsx`:

```jsx
<IconFrame name="folder" variant="primary" size="sm" onClick={media.clearChanges} aria-label="Clear changes" />
```
