# SettingsScaffold

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-chess
- **Drawn by:** HubSettings, SettingsSections, which reach kol-atlas, kol-branding, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/SettingsPage.jsx` |

## Import

```jsx
import { SettingsScaffold } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/SettingsPage.jsx`:

```jsx
<SettingsScaffold
      tabs={TABS}
      defaultTab="settings"
      header={{ voice: 'mono', size: 'sm' }}
      themeToggle={<ThemeToggle variant="button" fill="subtle" size="sm" label={false} />
```
