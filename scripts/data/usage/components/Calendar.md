# Calendar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-website
- **Drawn by:** DatePicker, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/cli/src/versions/e/pages.jsx` |

## Import

```jsx
import { Calendar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/cli/src/versions/e/pages.jsx`:

```jsx
<Calendar iso={p?.publishedAt} dates={data.map((x) => x.publishedAt)} />
```
