# RailHeader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 7 across 7 files in 3 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor
- **Drawn by:** ControlSection, DeckScreenChrome, EditorRightRail, HomeRail, InspectorSection, LabeledControlSection, LeftRail, RailFile, RailModules, RailPill, RailPillRight, RailRack and 15 more, which reach kol-atlas, kol-branding, kol-chess, kol-foundry, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| 3 | 1 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/ModuloSidebar.jsx` |
| 3 | 1 | `kol-monitor/src/rack/Workbench.jsx` |

## Import

```jsx
import { RailHeader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/pages/DevWriteTop.jsx`:

```jsx
<RailHeader docked size="sm" title={<Input size="md" text iconLeft="file" aria-label="File name" value="a-first-page.html" readOnly className="-my-1.25 -ml-1 min-w-0 flex-1" />
```

From `kol-monitor/src/rack/Workbench.jsx`:

```jsx
<RailHeader title={VIEWS.find((v) => v.id === view)?.label} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailHeader title="Patch table" />
```

From `kol-mirror/src/components/mirror/Workbench.jsx`:

```jsx
<RailHeader title={current.label} />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<RailHeader title="Stage" />
```
