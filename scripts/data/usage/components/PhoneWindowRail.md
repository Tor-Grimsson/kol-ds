# PhoneWindowRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 12 across 7 files in 1 apps
- **Weighted inbound:** 23★ across 7 edges: 2×4★ · 5×3★
- **Used in:** kol-chess
- **Drawn by:** CatalogFrame, CatalogHome, DocsArticle, HomePhone, HubSettingsRail, MobileSettingsRow, PhoneLayout, PhoneNav, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch and 1 more, which reach kol-branding, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-chess/src/play/NewGamePhone.jsx` |
| 4 | 3 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/screens/FilterPhone.jsx` |
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-chess/src/screens/Play.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsScope.jsx` |

## Import

```jsx
import { PhoneWindowRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/database/DatabaseHome.jsx`:

```jsx
<PhoneWindowRail title="Table" onClose={() => setPicking(false)} flush>
          {reads.map((r, i) => <PhoneListRow key={r.title} label={r.title} lit={i === at} onClick={() => { setAt(i); setPicking(false) }} />
```

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhoneWindowRail title="Choose time" onClose={back}>
          <ChessTimeGrid groups={GROUPS} value={draft.controlId} onChange={(id) => { set('controlId')(id); back() }} />
```

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhoneWindowRail title="Opponent" onClose={back}>
          <LabeledControl label="You play"><ToggleGroup className="w-full" ariaLabel="You play" options={COLOURS} value={draft.colour} onChange={set('colour')} />
```

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhoneWindowRail title="New game" onClose={onClose} flush>{form}</PhoneWindowRail>
  return (
    <PhonePage title="Play" bleed data-b-region="play">
      <PhoneHero icon="chess-pawn" />
```

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<PhoneWindowRail title="Find a game" onClose={shut} flush>
            <PhoneStack><Input type="search" size="lg" placeholder="Search" aria-label="Search" value={find} onChange={(e) => setFind(e.target.value)} onClear={() => setFind('')} />
```
