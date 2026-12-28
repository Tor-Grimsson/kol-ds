# PhonePage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess
- **Drawn by:** DocsArticle, PhoneDeskOnly, PhoneRailPage, PhoneRow, which reach kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-chess/src/screens/Home.jsx` |
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |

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

From `kol-chess/src/screens/Stats.jsx`:

```jsx
<PhonePage title="Statistics" bleed data-b-region="stats">
        <StatsPhone stats={stats} o={overview} scopes={scopes} games={filtered ?? []} all={games} filter={filter} onChange={setFilter}
          note={error ?? (!games ? 'Loading the full archive…' : filtered && !filtered.length ? 'No games match.' : null)} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<PhonePage title="Games" bleed onScroll={(e) => { const el = e.currentTarget; if (drawn < held.length && el.scrollHeight - el.scrollTop - el.clientHeight < 1200) setDrawn((n) => n + PAGE) }} end={<Button iconOnly="plus" radius="full" variant="accent" aria-label="New game" onClick={() => navigate(frame.path('play'), { state: { act: 'new', at: Date.now() } })} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhonePage title="Home" bleed end={<Avatar initial={initialsOf(PLAYER)} size="md" data-type-free />
```
