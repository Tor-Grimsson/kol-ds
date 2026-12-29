# HomeSections

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess
- **Drawn by:** CatalogFrame, CatalogHome, MobileHome, which reach kol-foundry, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Home.jsx` |

## Import

```jsx
import { HomeSections } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Home.jsx`:

```jsx
<HomeSections phone sections={[{ title: 'Start', presses: [
          { label: 'New game', icon: 'plus', onClick: () => go('play', { act: 'new' }) },
          { label: 'Paste game', icon: 'edit', onClick: () => go('analysis', { act: 'paste' }) },
        ] }]} />
```
