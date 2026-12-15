# FlipCard

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/pages/dev/CardFlipPage.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCard.jsx` |

## Import

```jsx
import { FlipCard } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/pages/dev/CardFlipPage.jsx`:

```jsx
<FlipCard
        flipped={flipped !== (hoverFlip && over)}
        front={<ContentCard variant="app" title={name} date={Date.parse('2026-10-24')} media={front.src} mark={{ icon: 'nav-rack', label: 'Patch' }} fit="cover" />
```

From `kol-website/apps/record/src/components/DashboardCard.jsx`:

```jsx
<FlipCard height={240} front={front} back={back} />
```
