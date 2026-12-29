# DashboardBar

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** layout
- **Family:** none
- **Tags:** `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Recap.jsx` |

## Import

```jsx
import { DashboardBar } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<DashboardBar id="section-site" lead={crumb} data-status={mobile ? undefined : ''} className={mobile ? 'min-w-0 flex-1' : ''}>
```

From `kol-website/apps/metric/src/dashboard/Recap.jsx`:

```jsx
<DashboardBar scroll>{choices}</DashboardBar>
          {report}
        </div>
      </PhoneLayout>
      {own}
    </>
```
