# PhonePage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 7 across 7 files in 3 apps
- **Weighted inbound:** 21★ across 7 edges: 7×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor
- **Drawn by:** DocsArticle, HomePhone, MobileBrowse, MobileFiles, MobileHome, MobileSettingsRow, PhoneDeskOnly, PhoneLayout, PhoneRailPage, PhoneRow, ScreenActivity, ScreenFile and 2 more, which reach kol-foundry, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/play/NewGamePhone.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-chess/src/screens/Home.jsx` |
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |

## Import

```jsx
import { PhonePage } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/database/DatabaseHome.jsx`:

```jsx
<PhonePage title="Database" bleed data-b-region="database">
      <PhoneCard><PhoneValueRow label="Table" value={<span className="max-w-60 truncate">{reads[at].title}</span>} onClick={() => setPicking(true)} data-table-picker />
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<PhonePage title="Media" wide>
          {client.sample && <p className="text-help text-oq-64">{SAMPLE_LINE}</p>}
          <MediaLibrary variant="explorer" titled={false} client={client} title="Media" bucketLevel />
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<PhonePage title="Search results">{results}</PhonePage></div>
  return (
    <HomeFrame>
      <BrowserTopBar nav={nav(navigate)} crumbs={['Search results']} />
```

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhonePage title="Play" bleed data-b-region="play">
      <PhoneHero icon="chess-pawn" />
```

From `kol-chess/src/screens/Stats.jsx`:

```jsx
<PhonePage title="Statistics" bleed data-b-region="stats">
        <StatsPhone stats={stats} o={overview} scopes={scopes} games={filtered ?? []} all={games} filter={filter} onChange={setFilter}
          note={error ?? (!games ? 'Loading the full archive…' : filtered && !filtered.length ? 'No games match.' : null)} />
```
