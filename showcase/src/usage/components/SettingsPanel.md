# SettingsPanel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-mirror` `used-by/kol-website`
- **Origin:** `kol-r2b2 on kol-component 0.100.1`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-mirror, kol-website
- **Drawn by:** AppItemMenuProvider, HubSettings, HubSettingsRail, MediaInspector, SettingsSections, ShortcutsOverlay, which reach kol-atlas, kol-branding, kol-fxr, kol-hq, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/mirror/StudioRail.jsx` |
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |

## Import

```jsx
import { SettingsPanel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/media/src/App.jsx`:

```jsx
<SettingsPanel variant="rail" title="Settings" onClose={onClose} footer={<SettingsFooter onReset={onReset} resetLabel="Reset preferences">{footer}</SettingsFooter>}>
      <TabsRow look="text" size={12} tracked overflow="wrap" className="gap-x-6" tabs={RAIL_TABS} value={tab} onChange={onTab} ariaLabel="Settings tabs" />
```

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<SettingsPanel open={open} onClose={onClose} variant="rail" role="page" title="Studio" footer={<SettingsFooter onReset={reset} />
```
