# PhoneScreen

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-monitor
- **Drawn by:** PhoneLayout, which reach kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/Play.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/WorkScreen.jsx` |

## Import

```jsx
import { PhoneScreen } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<PhoneScreen data-b-region="explore" bar={{ title: 'Explore', start: 'back', onStart: shut }} under={strip}
        foot={[{ icon: 'skip-start', label: 'Reset', disabled: first, onClick: c.goToStart }, flip, ...steps]}>
        <ChessPhoneBoard>{board}</ChessPhoneBoard>
        <Explore bare fen={c.activeFen} onMove={c.playMove} />
```

From `kol-monitor/src/chassis/WorkScreen.jsx`:

```jsx
<PhoneScreen scroll={false} foot={presses}>
        <div className="min-h-0 flex-1 pt-[calc(var(--kol-safe-top)+var(--kol-phone-top))]" data-bleed data-density="desk">{children}</div>
      </PhoneScreen>
      {(left || right) && <WorkRail key={left ? 'left' : 'right'} label={title} top={bar} onClose={onClose}>{left || right}</WorkRail>}
    </>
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
