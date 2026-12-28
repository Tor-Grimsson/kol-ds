# HubSettingsRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 5 across 5 files in 4 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor, kol-website
- **Drawn by:** AppHub, ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellSearchScopeContext, which reach kol-branding, kol-hq, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSettings.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/AppFrame.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { HubSettingsRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Frame.jsx`:

```jsx
<HubSettingsRail
          frame="window"
          open={open}
          onOpen={() => openSettings()}
          onClose={closeSettings}
          tab={tab}
          onTabChange={setTab}
          sections={sections}
          screen={screen}
          display={style ? { style: false, colors: false } : {}}
          shortcuts={SHORTCUTS}
          app={{ name: 'About', about: ABOUT, links: ABOUT_LINKS }}
        />
```

From `kol-fxr/src/editor/shell/windows/WindowSettings.jsx`:

```jsx
<HubSettingsRail frame="window" open onClose={onClose} title={title} tab={tab} onTabChange={setTab}
      account={user ? { content: <Profile />
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<HubSettingsRail frame="window" open={shown} onOpen={() => openSettings()} onClose={closeSettings} tab={tab} onTabChange={setTab}
          sections={settings.sections} shortcuts={SHORTCUT_SECTIONS} app={{ name: 'About', about: ABOUT, links: LINKS }} />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<HubSettingsRail frame="window" display={{ styleDefault: 'kolbox' }} open={open} onOpen={onOpen} onClose={onClose}
    sections={sections} shortcuts={SHORTCUTS} extra={extra} />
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
