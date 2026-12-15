# HubSettingsRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr, kol-website
- **Drawn by:** AppHub, ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellNavColumn, ShellSearchScopeContext, which reach kol-atlas, kol-branding, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSettings.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { HubSettingsRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/shell/windows/WindowSettings.jsx`:

```jsx
<HubSettingsRail frame="window" open onClose={onClose} title={title} tab={tab} onTabChange={setTab}
      sections={[...(user ? [PROFILE] : []), ...data]} shortcuts={shortcuts} app={APP} onReset={resetTo(defaults)} />
```

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<HubSettingsRail
            open={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
            sections={settingsSections}
            app={app}
            shortcuts={SHORTCUTS}
            onReset={resetSettings}
          />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<HubSettingsRail open={open} onClose={onClose} sections={sections} shortcuts={SHORTCUTS} extra={extra} />
```
