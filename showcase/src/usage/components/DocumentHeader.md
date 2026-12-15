# DocumentHeader

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-branding`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/document/App.jsx` |

## Import

```jsx
import { DocumentHeader } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<DocumentHeader title={CLIENT} tabs={plain} value={plain.find((t) => t.id === pathname)?.id ?? ''} onChange={navigate} menus={menus} />
```
