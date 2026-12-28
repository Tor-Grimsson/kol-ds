# VectorLoader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor
- **Drawn by:** NavRail, SiteHero

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/chassis/AppFrame.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/HomeRail.jsx` |

## Import

```jsx
import { VectorLoader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/chassis/HomeRail.jsx`:

```jsx
<VectorLoader src="/svg/favicon.svg" size={size} />
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<VectorLoader src="/svg/favicon.svg" size={18} />
```
