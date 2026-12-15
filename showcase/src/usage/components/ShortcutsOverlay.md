# ShortcutsOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** AppHub, which reach kol-atlas, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/stationery/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckEditor.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Prints.jsx` |

## Import

```jsx
import { ShortcutsOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/stationery/App.jsx`:

```jsx
<ShortcutsOverlay shortcuts={SHORTCUTS} onClose={() => setSheet(false)} />
```

From `kol-website/apps/web/src/routes/Prints.jsx`:

```jsx
<ShortcutsOverlay shortcuts={SHORTCUTS} onClose={() => setShowShortcuts(false)} />
```

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<ShortcutsOverlay onClose={() => setShortcuts(false)} shortcuts={DECK_SHORTCUTS} />
```
