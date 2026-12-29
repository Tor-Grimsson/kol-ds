# PhoneStrip

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess
- **Drawn by:** HomeSections, which reach kol-foundry, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-chess/src/screens/Home.jsx` |

## Import

```jsx
import { PhoneStrip } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhoneStrip>
            {recent.map((g) => <PhoneGame key={g.id} game={g} pieceSet={pieceSet} boardTheme={boardTheme} onClick={() => load(g)} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhoneStrip>
            {ratings.map(([t, r]) => <ChessRatingTile key={t} icon={TIME_CLASS_ICON[t] ?? 'clock'} value={r} label={t} onClick={() => go('stats')} />
```
