# PhoneStepper

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { PhoneStepper } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneStepper label={year} prevLabel="Earlier year" nextLabel="Later year"
            onPrev={at > 0 ? () => setYear(years[at - 1]) : undefined} onNext={at < years.length - 1 ? () => setYear(years[at + 1]) : undefined} />
```
