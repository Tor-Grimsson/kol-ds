# HubSettingsRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 7 across 7 files in 5 apps
- **Weighted inbound:** 21★ across 7 edges: 7×3★
- **Used in:** kol-chess, kol-foundry, kol-fxr, kol-monitor, kol-website
- **Drawn by:** ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellSearchScopeContext

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSettings.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/AppFrame.jsx` |
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { HubSettingsRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<HubSettingsRail frame="window" open={overlay === 'settings'} onOpen={() => setOverlay('settings')} onClose={() => setOverlay(null)} display={false}
        tab={settingsTab} onTabChange={setSettingsTab} sections={settingSections} shortcuts={SHORTCUTS}
        extra={[{ id: 'metrics', label: 'Metrics', draw: () => <SettingsSections sections={metricSections} />
```

From `kol-fxr/src/editor/shell/windows/WindowSettings.jsx`:

```jsx
<HubSettingsRail frame="window" open onClose={onClose} title={title} tab={tab} onTabChange={setTab}
      account={user ? { content: <Profile touch={mobile} />
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<HubSettingsRail frame="window" open={shown} onOpen={() => openSettings()} onClose={closeSettings} tab={tab} onTabChange={setTab}
          sections={settings.sections} shortcuts={SHORTCUT_SECTIONS} app={{ name: 'About', about: ABOUT, links: LINKS }} />
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<HubSettingsRail
        frame="window"
        display={{ styleDefault: 'kolbox' }}
        open={railTab != null}
        onOpen={() => setRailTab('settings')}
        onClose={() => setRailTab(null)}
        tab={railTab ?? 'settings'}
        onTabChange={setRailTab}
        sections={mediaSettingsSections({ settings, onChange: applySettings })}
        shortcuts={SHORTCUTS}
        onReset={() => applySettings(null)}
        foot={settingsFooter}
      />
```

From `kol-chess/src/screens/Frame.jsx`:

```jsx
<HubSettingsRail
          frame="window"
          open={open}
          onOpen={() => openSettings()}
          onClose={closeSettings}
          tab={tab}
          onTabChange={setTab}
          sections={everywhere ? sections.map((s) => (s.label === 'Database' ? s : { ...s, screen: undefined })) : sections}
          screen={screen}
          display={style ? { style: false, colors: false } : {}}
          shortcuts={SHORTCUTS}
          app={{ name: 'About', about: ABOUT, links: ABOUT_LINKS }}
        />
```
