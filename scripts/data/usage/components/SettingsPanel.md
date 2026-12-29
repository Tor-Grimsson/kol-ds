# SettingsPanel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-mirror`
- **Origin:** `kol-r2b2 on kol-component 0.100.1`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-mirror
- **Drawn by:** AppItemMenuProvider, HubSettings, HubSettingsRail, MediaInspector, SettingsSections, ShortcutsOverlay, which reach kol-branding, kol-chess, kol-chrome-vcap, kol-foundry, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/mirror/StudioRail.jsx` |

## Import

```jsx
import { SettingsPanel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<SettingsPanel open={open} onClose={onClose} variant="rail" role="page" title="Studio" footer={<SettingsFooter onReset={reset} />
```
