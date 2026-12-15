# ChessBoard

- **Package:** `@kolkrabbi/kol-chess`
- **Category:** apparatus
- **Family:** Chess
- **Tags:** `family/chess` `used-by/kol-chess`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-chess
- **Drawn by:** ChessBoardFullscreen, ChessBoardWithControls, ChessBoardWithSidebar

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/board/Stage.jsx` |
| 3 | 1 | `kol-chess/src/lib/rules.test.js` |
| 3 | 1 | `kol-chess/src/play/PlayPage.jsx` |

## Import

```jsx
import { ChessBoard } from '@kolkrabbi/kol-chess'
```

## Real usage

From `kol-chess/src/board/Stage.jsx`:

```jsx
<ChessBoard
      fen={activeFen}
      size="fluid"
      orientation={orientation}
      lastMove={lastMove}
      pieceSet={pieceSet}
      boardTheme={boardTheme}
      interactive={!isEditMode}
      onMove={playMove}
      onSquareClick={isEditMode ? placePiece : null}
    />
```

From `kol-chess/src/play/PlayPage.jsx`:

```jsx
<ChessBoard
            fen={fen}
            size="fluid"
            orientation={myColour}
            interactive={myTurn && !over && !promotion}
            dests={dests}
            onMove={onMove}
          />
```

From `kol-chess/src/lib/rules.test.js`:

```jsx
<ChessBoard dests>
```
