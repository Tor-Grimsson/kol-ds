# PhonePress

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 7 across 3 files in 1 apps
- **Weighted inbound:** 10★ across 3 edges: 1×4★ · 2×3★
- **Used in:** kol-chess
- **Drawn by:** HomeSections, which reach kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-chess/src/play/NewGamePhone.jsx` |
| 3 | 1 | `kol-chess/src/screens/Home.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsScope.jsx` |

## Import

```jsx
import { PhonePress } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhonePress icon="chess-knight" onClick={() => setStep('opponent')} data-way="opponent">Opponent</PhonePress>
        {tune && <PhonePress icon="settings-sliders-solid" onClick={() => setStep('tune')} data-way="tune">More</PhonePress>}
        {bookPath && <PhonePress icon="info-solid" onClick={() => navigate(bookPath)} data-way="bot">How the bot works</PhonePress>}
      </PhoneStack>
    </>
```

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhonePress icon="settings-sliders-solid" onClick={() => setStep('tune')} data-way="tune">More</PhonePress>}
        {bookPath && <PhonePress icon="info-solid" onClick={() => navigate(bookPath)} data-way="bot">How the bot works</PhonePress>}
      </PhoneStack>
    </>
```

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhonePress icon="info-solid" onClick={() => navigate(bookPath)} data-way="bot">How the bot works</PhonePress>}
      </PhoneStack>
    </>
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhonePress tone="accent" onClick={() => go('play', { act: 'new' })} data-home-play>Play</PhonePress>}>
        <PhoneSection title="Your games" count={games ? all.length.toLocaleString('en') : undefined} more="View all" onMore={() => go('games')}>
          <PhoneStrip>
            {recent.map((g) => <PhoneGame key={g.id} game={g} pieceSet={pieceSet} boardTheme={boardTheme} onClick={() => load(g)} />
```

From `kol-chess/src/stats/StatsScope.jsx`:

```jsx
<PhonePress field icon={iconOf(value)} aria-haspopup="dialog" onClick={() => setOpen(true)} data-block="scope">{name}</PhonePress></PhoneStack>
        {open && <PhoneWindowRail title="Time class" onClose={close} flush>{list}</PhoneWindowRail>}
      </>
```
