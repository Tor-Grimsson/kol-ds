# WalkthroughPanel

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-monitor
- **Drawn by:** CatalogPage, which reach kol-branding, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |

## Import

```jsx
import { WalkthroughPanel } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<WalkthroughPanel steps={walkthrough.map((s) => (s.actions ? { ...s, actions: s.actions.map((a) => ({ ...a, onClick: () => { setTouring(false); a.onClick() } })) } : s))} iconComponent={IconLoader} onClose={() => setTouring(false)} />
```
