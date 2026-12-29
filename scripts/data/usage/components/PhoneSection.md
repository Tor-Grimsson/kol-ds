# PhoneSection

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-chess
- **Drawn by:** DocsArticle, HomePhone, HomeSections, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch, which reach kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-chess/src/screens/Home.jsx` |

## Import

```jsx
import { PhoneSection } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhoneSection title="Your games" count={games ? all.length.toLocaleString('en') : undefined} more="View all" onMore={() => go('games')}>
          <PhoneStrip>
            {recent.map((g) => <PhoneGame key={g.id} game={g} pieceSet={pieceSet} boardTheme={boardTheme} onClick={() => load(g)} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhoneSection title="Ratings" more="View all" onMore={() => go('stats')}>
          <PhoneStrip>
            {ratings.map(([t, r]) => <ChessRatingTile key={t} icon={TIME_CLASS_ICON[t] ?? 'clock'} value={r} label={t} onClick={() => go('stats')} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhoneSection title="Next" more="All insights" onMore={() => go('docs/insights')}>
          <PhoneListRow icon="highlighter-circle" label={top?.title ?? 'Reading the archive…'} onClick={() => go('docs/insights')} />
```
