# TagModeProvider

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** tags
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-hq` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-hq/apps/site/src/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/tags/index.js` |

## Import

```jsx
import { TagModeProvider } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<TagModeProvider inventory={inventory} docHref={hrefOf}><Chrome />
```

From `kol-website/apps/web/src/components/workshop/tags/index.js`:

```jsx
<TagModeProvider inventory={...} docHref={...} tagHref={...}>
```
