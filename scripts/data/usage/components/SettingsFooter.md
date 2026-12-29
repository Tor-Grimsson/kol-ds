# SettingsFooter

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-mirror
- **Drawn by:** AppItemMenuProvider, HubSettings, HubSettingsRail, MediaInspector, which reach kol-branding, kol-chess, kol-foundry, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/StudioRail.jsx` |

## Import

```jsx
import { SettingsFooter } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<SettingsFooter onReset={clearAll} />
```

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<SettingsFooter onReset={reset} />
```
