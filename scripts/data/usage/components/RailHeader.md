# RailHeader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 10 across 7 files in 3 apps
- **Weighted inbound:** 22★ across 7 edges: 1×4★ · 6×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor
- **Drawn by:** DeckScreenChrome, DocsRail, EditorRightRail, HomeRail, LabeledControlSection, LeftRail, RailFile, RailFileDetails, RailFileImages, RailFileInfo, RailModules, RailModulesCase and 12 more, which reach kol-branding, kol-chess, kol-foundry, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 2 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 1 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| 3 | 1 | `kol-monitor/src/pages/CreatePage.jsx` |

## Import

```jsx
import { RailHeader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/fx/FxScreen.jsx`:

```jsx
<RailHeader docked size="sm"
      title={(
        <span ref={fileAt} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<RailHeader docked title="Case" subtitle={totalModules} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailHeader title="Patch table" />
```

From `kol-fxr/src/morfx/MorfxScreen.jsx`:

```jsx
<RailHeader docked size="sm" title="Morfx" subtitle="Type under a field" />
```

From `kol-fxr/src/pages/DevWriteTop.jsx`:

```jsx
<RailHeader docked size="sm" title={<Input size="md" text iconLeft="file" aria-label="File name" value="a-first-page.html" readOnly className="-my-1.25 -ml-1 min-w-0 flex-1" />
```
