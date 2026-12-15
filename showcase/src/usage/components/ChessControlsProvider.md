# ChessControlsProvider

- **Package:** `@kolkrabbi/kol-chess`
- **Category:** context
- **Family:** Chess
- **Tags:** `family/chess` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-chess
- **Drawn by:** ChessBoardWithControls, ChessBoardWithSidebar

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/App.jsx` |

## Import

```jsx
import { ChessControlsProvider } from '@kolkrabbi/kol-chess'
```

## Real usage

From `kol-chess/src/App.jsx`:

```jsx
<ChessControlsProvider externalGame={loadedGame} chessData={chessData}>
        <EngineProvider>
          {/* stacked (<lg) scrolls as a page — board, then the rail at its
              natural height. lg+ the board owns the height (Stage). */}
          <Stage railTab={railTab} />
```
