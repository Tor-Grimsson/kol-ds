# PhoneLayout

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/chassis/AppFrame.jsx` |
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Recap.jsx` |

## Import

```jsx
import { PhoneLayout } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<PhoneLayout nav={!OWN_FOOT.includes(screen?.path)} currentPath={screen?.path ?? (home ? '/' : pathname)} onNavigate={(to) => navigate(to)}
            places={[...SCREENS.map((s) => ({ path: s.path, label: s.label, icon: s.icon })), { id: 'settings', label: 'Settings', icon: 'settings-01', onPress: () => openSettings() }]}>
            <Outlet />
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<PhoneLayout title={TITLE} data-app="media"
        rail={overviewOpen ? { title: 'What is in the buckets', onClose: overview.onClose, content: <KindOverview phone {...overview} />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<PhoneLayout wide title={<a href="/" className="text-auto no-underline" data-metric-title>METRIC</a>} data-app="metric"
          end={<Button variant="ghost" iconOnly="settings-01" aria-label="Settings" onClick={() => setSettings(true)} />
```

From `kol-website/apps/metric/src/dashboard/Recap.jsx`:

```jsx
<PhoneLayout title={<a href="/" className="text-auto no-underline" data-metric-title>METRIC</a>} data-app="metric">
        <div className="flex flex-col gap-6 text-fg-88 [--kol-pad-card-lg:20px]" data-recap data-type-free>
          <DashboardBar scroll>{choices}</DashboardBar>
          {report}
        </div>
      </PhoneLayout>
      {own}
    </>
```
