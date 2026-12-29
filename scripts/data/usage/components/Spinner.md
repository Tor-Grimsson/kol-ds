# Spinner

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-website
- **Drawn by:** Button, which reach kol-branding, kol-chess, kol-chrome-vcap, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/cli/src/versions/a/index.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/versions/a/pages.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/versions/a/parts.jsx` |

## Import

```jsx
import { Spinner } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/cli/src/versions/a/index.jsx`:

```jsx
<Spinner label="dialling list server" />
```

From `kol-website/apps/cli/src/versions/a/pages.jsx`:

```jsx
<Spinner label={`reading ${what}`} />
```

From `kol-website/apps/cli/src/versions/a/parts.jsx`:

```jsx
<Spinner label={loading} />
```
