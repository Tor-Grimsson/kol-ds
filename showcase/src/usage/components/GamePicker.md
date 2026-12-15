# GamePicker

- **Package:** `@kolkrabbi/kol-chess`
- **Category:** apparatus
- **Family:** Chess
- **Tags:** `family/chess` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-chess
- **Drawn by:** AlternativeControlsMock, ChessSidebar

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/board/Rail.jsx` |

## Import

```jsx
import { GamePicker } from '@kolkrabbi/kol-chess'
```

## Real usage

From `kol-chess/src/board/Rail.jsx`:

```jsx
<GamePicker
          className="flex-shrink-0 [&>div:first-child]:min-w-0 [&_.kol-dd-trigger]:overflow-hidden"
          actions={
            <Button
              variant="ghost"
              size="sm"
              iconOnly="settings-01"
              className="lg:hidden"
              selected={mobileSettingsOpen}
              onClick={() => setMobileSettingsOpen((v) => !v)}
              title="Board settings"
              aria-label="Board settings"
            />
```
