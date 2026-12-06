# HubSettingsRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { HubSettingsRail } from '@kolkrabbi/kol-shell'
```

## Real usage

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
