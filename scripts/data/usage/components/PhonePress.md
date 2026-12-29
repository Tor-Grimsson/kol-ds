# PhonePress

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 6 across 2 files in 1 apps
- **Weighted inbound:** 7★ across 2 edges: 1×4★ · 1×3★
- **Used in:** kol-chess
- **Drawn by:** HomeSections, which reach kol-foundry, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-chess/src/play/NewGamePhone.jsx` |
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

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhonePress field icon={TIME_CLASS_ICON[picked.klass]} aria-haspopup="dialog" onClick={() =>
```

From `kol-chess/src/play/NewGamePhone.jsx`:

```jsx
<PhonePress tone="accent" onClick={start} data-start-game>Start game</PhonePress>
      </PhoneStack>
      <PhoneStack className="pt-4">
        <PhonePress icon="chess-knight" onClick={() => setStep('opponent')} data-way="opponent">Opponent</PhonePress>
        {tune && <PhonePress icon="settings-sliders-solid" onClick={() => setStep('tune')} data-way="tune">More</PhonePress>}
        {bookPath && <PhonePress icon="info-solid" onClick={() => navigate(bookPath)} data-way="bot">How the bot works</PhonePress>}
      </PhoneStack>
    </>
```
