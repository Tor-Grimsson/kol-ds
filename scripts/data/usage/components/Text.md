# Text

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 67 across 20 files in 3 apps
- **Weighted inbound:** 71★ across 20 edges: 1×5★ · 9×4★ · 10×3★
- **Used in:** kol-chess, kol-fxr, kol-website
- **Drawn by:** CardSection, HomeSections, which reach kol-foundry, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 4 | `kol-website/apps/cli/src/versions/f/pages.jsx` |
| 4 | 11 | `kol-chess/src/screens/Home.jsx` |
| 4 | 8 | `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx` |
| 4 | 6 | `kol-chess/src/screens/Play.jsx` |
| 4 | 5 | `kol-chess/src/screens/Analysis.jsx` |
| 4 | 5 | `kol-chess/src/screens/Explore.jsx` |
| 4 | 4 | `kol-website/apps/cli/src/versions/a/pages.jsx` |
| 4 | 3 | `kol-chess/src/chess/apparatus/ChessExploreRow.jsx` |
| 4 | 3 | `kol-chess/src/stats/StatsPage.jsx` |
| 4 | 3 | `kol-website/apps/cli/src/versions/e/pages.jsx` |
| 3 | 2 | `kol-chess/src/engine/ReviewPanel.jsx` |
| 3 | 2 | `kol-chess/src/play/NewGame.jsx` |
| … | | _8 more_ |

## Import

```jsx
import { Text } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/chess/apparatus/ChessExploreRow.jsx`:

```jsx
<Text variant="value" ink="scream">{san}</Text>
      <Text variant="value" ink="body" className="text-right" data-explore-count>{games.toLocaleString('en')}</Text>
      <ProportionBar segments={[{ value: scorePct, label: 'Score' }, { value: 100 - scorePct, label: 'Rest' }]} />
```

From `kol-fxr/src/fx/Rows.jsx`:

```jsx
<Text label={label} value={v} onCommit={(x) => set(p.key, x)} />
```

From `kol-website/apps/cli/src/versions/a/pages.jsx`:

```jsx
<Text v={p.description} />
```

From `kol-chess/src/chess/apparatus/ChessExploreRow.jsx`:

```jsx
<Text variant="value" ink="body" className="text-right" data-explore-count>{games.toLocaleString('en')}</Text>
      <ProportionBar segments={[{ value: scorePct, label: 'Score' }, { value: 100 - scorePct, label: 'Rest' }]} />
```

From `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx`:

```jsx
<Text key={i} variant="title" ink="emphasis" className="tabular-nums">{n}</Text>)}
                </div>
              )}
              {result && <span className="flex shrink-0 @max-xl:col-start-4 @max-xl:row-start-2 @max-xl:justify-self-center" data-field="mark"><ChessResultMark result={result} />
```
