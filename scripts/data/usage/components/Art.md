# Art

- **Package:** `@kolkrabbi/kol-terminal`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-website`
- **Real-world usages found:** 3 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-website
- **Drawn by:** TerminalHome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/cli/src/versions/a/parts.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/versions/a/pages.jsx` |

## Import

```jsx
import { Art } from '@kolkrabbi/kol-terminal'
```

## Real usage

From `kol-website/apps/cli/src/versions/a/pages.jsx`:

```jsx
<Art text="" cols={t.cols} aspect={5 / 3} loading="reading the reel" />
```

From `kol-website/apps/cli/src/versions/a/parts.jsx`:

```jsx
<Art text={text} cols={c} aspect={aspect ?? aspectOf(src)} label={alt || 'ascii image'} />
```

From `kol-website/apps/cli/src/versions/a/parts.jsx`:

```jsx
<Art text={text} cols={c} aspect={aspect} label={label} loading="decoding video" />
```
