# Meter

- **Package:** `@kolkrabbi/kol-terminal`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-website`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/cli/src/versions/a/pages.jsx` |

## Import

```jsx
import { Meter } from '@kolkrabbi/kol-terminal'
```

## Real usage

From `kol-website/apps/cli/src/versions/a/pages.jsx`:

```jsx
<Meter value={n - lines.length} max={4} width={32} />
```

From `kol-website/apps/cli/src/versions/a/pages.jsx`:

```jsx
<Meter value={k} max={max} />
```
