# PhoneListRow

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 5 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess
- **Drawn by:** DocsArticle, HomePhone, MobileSettingsRow, PhoneNav, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings, which reach kol-branding, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-chess/src/screens/FilterPhone.jsx` |
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/screens/Home.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsScope.jsx` |

## Import

```jsx
import { PhoneListRow } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/stats/StatsScope.jsx`:

```jsx
<PhoneListRow key={s.timeClass} variant="tile" icon={iconOf(s.timeClass)} label={s.timeClass === ALL ? 'All' : capital(s.timeClass)} value={s.rating}
          lit={s.timeClass === value} onClick={() => { onChange(s.timeClass); close() }} data-scope={s.timeClass} />
```

From `kol-chess/src/database/DatabaseHome.jsx`:

```jsx
<PhoneListRow key={r.title} label={r.title} lit={i === at} onClick={() => { setAt(i); setPicking(false) }} />
```

From `kol-chess/src/screens/FilterPhone.jsx`:

```jsx
<PhoneListRow label="All time" lit={whole && (filter.days ?? ALL) === ALL} onClick={() => span(ALL)} />
```

From `kol-chess/src/screens/FilterPhone.jsx`:

```jsx
<PhoneListRow key={y} label={y} lit={filter.from === `${y}-01` && filter.to === `${y}-12`} onClick={() => span(y)} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<PhoneListRow icon="highlighter-circle" label={top?.title ?? 'Reading the archive…'} onClick={() => go('docs/insights')} />
```
