# GameArchiveTable

- **Package:** `@kolkrabbi/kol-chess`
- **Category:** apparatus
- **Family:** Chess
- **Tags:** `family/chess` `used-by/kol-chess`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-chess
- **Drawn by:** ChessAnalysisLayout

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/App.jsx` |
| 3 | 1 | `kol-chess/src/database/DatabasePage.jsx` |

## Import

```jsx
import { GameArchiveTable } from '@kolkrabbi/kol-chess'
```

## Real usage

From `kol-chess/src/App.jsx`:

```jsx
<GameArchiveTable
            chessData={chessData}
            onGameLoad={(game) => {
              setLoadedGame(game)
              setArchiveOpen(false)
            }}
          />
```

From `kol-chess/src/database/DatabasePage.jsx`:

```jsx
<GameArchiveTable chessData={chessData} onGameLoad={loadOnBoard} />
```
