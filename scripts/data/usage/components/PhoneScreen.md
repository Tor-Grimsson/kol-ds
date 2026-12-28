# PhoneScreen

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/play/NewGamePhone.jsx` |
| 3 | 1 | `kol-chess/src/screens/Play.jsx` |

## Import

```jsx
import { PhoneScreen } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhoneScreen nav bar={{ title: 'Play' }} data-b-region="play">
      <PhoneHero icon="chess-pawn" />
```

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<PhoneScreen data-b-region="explore" bar={{ title: 'Explore', start: 'back', onStart: shut }} under={strip}
        foot={[{ icon: 'skip-start', label: 'Reset', disabled: first, onClick: c.goToStart }, flip, ...steps]}>
        <ChessPhoneBoard>{board}</ChessPhoneBoard>
        <Explore bare fen={c.activeFen} onMove={c.playMove} />
```

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<PhoneScreen data-b-region="board" scroll={false} under={strip} footLabels={false}
        bar={{ title: name, start: 'close', startLabel: 'Close', onStart: () =>
```

From `kol-chess/src/screens/Play.jsx`:

```jsx
<PhoneScreen data-b-region="play" scroll={false}
        bar={{ title: opponent.label, start: 'back', onStart: () => navigate(path('')) }}
        under={<ChessMoveStrip notationPairs={pairs} activePly={at} onSelectPly={see} />
```
