# SettingsSwitch

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-monitor`
- **Real-world usages found:** 6 across 2 files in 1 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-monitor
- **Drawn by:** MediaInspector, SettingsSections, which reach kol-atlas, kol-branding, kol-fxr, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/stage/StageParams.jsx` |

## Import

```jsx
import { SettingsSwitch } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsSwitch on={allEnabled} onChange={toggleAll} label="Running" />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsSwitch on={dockOpen} onChange={() => setDockOpen(v => !v)} label="Modules" />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsSwitch on={bgVideo} onChange={() => setBgVideo(v => !v)} label="Background video" />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsSwitch on={gridOn} onChange={() => setGridOn(v => !v)} label="Grid dots" />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsSwitch on={outputOnly} onChange={() => setOutputOnly(v => !v)} label="Output only" />
```
