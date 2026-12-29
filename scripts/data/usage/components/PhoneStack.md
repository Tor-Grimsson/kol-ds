# PhoneStack

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 10 across 4 files in 1 apps
- **Weighted inbound:** 14★ across 4 edges: 2×4★ · 2×3★
- **Used in:** kol-chess
- **Drawn by:** HomeSections, which reach kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-chess/src/screens/Analysis.jsx` |
| 4 | 3 | `kol-chess/src/screens/Games.jsx` |
| 3 | 2 | `kol-chess/src/play/NewGamePhone.jsx` |
| 3 | 2 | `kol-chess/src/stats/StatsScope.jsx` |

## Import

```jsx
import { PhoneStack } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhoneStack className="pt-4">
        <PhonePress icon="chess-knight" onClick={() => setStep('opponent')} data-way="opponent">Opponent</PhonePress>
        {tune && <PhonePress icon="settings-sliders-solid" onClick={() => setStep('tune')} data-way="tune">More</PhonePress>}
        {bookPath && <PhonePress icon="info-solid" onClick={() => navigate(bookPath)} data-way="bot">How the bot works</PhonePress>}
      </PhoneStack>
    </>
```

From `kol-chess/src/stats/StatsScope.jsx`:

```jsx
<PhoneStack className={phone ? '' : 'pb-4'}>
      {[{ timeClass: ALL }, ...scopes].map((s) => (
        <PhoneListRow key={s.timeClass} variant="tile" icon={iconOf(s.timeClass)} label={s.timeClass === ALL ? 'All' : capital(s.timeClass)} value={s.rating}
          lit={s.timeClass === value} onClick={() => { onChange(s.timeClass); close() }} data-scope={s.timeClass} />
```

From `kol-chess/src/stats/StatsScope.jsx`:

```jsx
<PhoneStack className="pb-2"><PhonePress field icon={iconOf(value)} aria-haspopup="dialog" onClick={() => setOpen(true)} data-block="scope">{name}</PhonePress></PhoneStack>
        {open && <PhoneWindowRail title="Time class" onClose={close} flush>{list}</PhoneWindowRail>}
      </>
```

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<PhoneStack><Input type="search" size="lg" placeholder="Search" aria-label="Search" value={find} onChange={(e) => setFind(e.target.value)} onClear={() => setFind('')} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<PhoneStack><Input type="search" size="lg" placeholder="Search" aria-label="Search" value={typed} onChange={(e) => setTyped(e.target.value)} onClear={() => setTyped('')} />
```
