# NotationPanel

- **Package:** `@kolkrabbi/kol-chess`
- **Category:** apparatus
- **Family:** Chess
- **Tags:** `family/chess` `used-by/kol-chess`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-chess
- **Drawn by:** AlternativeControlsMock

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/board/Rail.jsx` |
| 3 | 1 | `kol-chess/src/engine/ReviewPanel.jsx` |
| 3 | 1 | `kol-chess/src/play/PlayPage.jsx` |

## Import

```jsx
import { NotationPanel } from '@kolkrabbi/kol-chess'
```

## Real usage

From `kol-chess/src/board/Rail.jsx`:

```jsx
<NotationPanel
                notationPairs={notationPairs}
                activePly={moveIndex}
                onSelectPly={selectPly}
                isLoading={isLoading}
                sidelines={sidelines}
                activeSideline={activeSideline}
                onSelectSidelineMove={goToSidelineMove}
              />
```

From `kol-chess/src/engine/ReviewPanel.jsx`:

```jsx
<NotationPanel
            notationPairs={notationPairs}
            activePly={moveIndex}
            onSelectPly={selectPly}
            decorate={(entry) => {
              const r = byPly.get(entry.ply)
              return r && r.classification !== 'excellent' ? (
                <Badge variant={BADGE_VARIANT[r.classification]} size="sm">
                  {r.classification}
                </Badge>
              ) : null
            }}
          />
```

From `kol-chess/src/play/PlayPage.jsx`:

```jsx
<NotationPanel notationPairs={pairs} activePly={moves.length} />
```
