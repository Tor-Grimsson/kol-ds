# Box

- **Package:** `@kolkrabbi/kol-terminal`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-mirror` `used-by/kol-website`
- **Real-world usages found:** 33 across 5 files in 2 apps
- **Weighted inbound:** 20★ across 5 edges: 2×5★ · 1×4★ · 2×3★
- **Used in:** kol-mirror, kol-website
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, TerminalHome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 19 | `kol-mirror/src/components/mirror/tape/decks.jsx` |
| 5 | 8 | `kol-website/apps/cli/src/shared/cli/kolapps.jsx` |
| 4 | 3 | `kol-website/apps/cli/src/versions/a/pages.jsx` |
| 3 | 2 | `kol-website/apps/cli/src/versions/a/index.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/versions/a/parts.jsx` |

## Import

```jsx
import { Box } from '@kolkrabbi/kol-terminal'
```

## Real usage

From `kol-mirror/src/components/mirror/tape/decks.jsx`:

```jsx
<Box x={22} y={16} s={110}>{flange(a, wound)}</Box>
      <Box x={188} y={16} s={110}>{flange(b, 1 - wound)}</Box>
      <rect x="140" y="112" width="40" height="14" rx="2" fill="#08080a" />
```

From `kol-website/apps/cli/src/shared/cli/kolapps.jsx`:

```jsx
<Box title="visitors" name="traffic" state={traffic}>{(d) => [
        kv([['visitors', `${d.visitors?.today}  ${d.visitors?.delta ?? ''}`], ['pageviews', `${d.pageviews?.today}  ${d.pageviews?.delta ?? ''}`],
          ['session', d.session?.avg], ['bounce', d.bounce?.rate]]),
        `\n${spark((d.dailyVisits ?? []).map((x) => x.total))}  daily`,
      ].join('\n')}</Box>
```

From `kol-mirror/src/components/mirror/tape/decks.jsx`:

```jsx
<Box x={188} y={16} s={110}>{flange(b, 1 - wound)}</Box>
      <rect x="140" y="112" width="40" height="14" rx="2" fill="#08080a" />
```

From `kol-mirror/src/components/mirror/tape/decks.jsx`:

```jsx
<Box x={26} y={18} s={104}>{reel(a, wound)}</Box>
      <Box x={190} y={18} s={104}>{reel(b, 1 - wound)}</Box>
      <rect x="20" y="128" width="280" height="1" fill="#26262b" />
```

From `kol-mirror/src/components/mirror/tape/decks.jsx`:

```jsx
<Box x={190} y={18} s={104}>{reel(b, 1 - wound)}</Box>
      <rect x="20" y="128" width="280" height="1" fill="#26262b" />
```
