# LinkPreview

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-atlas, kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/workspace/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/document/App.jsx` |

## Import

```jsx
import { LinkPreview } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-atlas/apps/workspace/src/App.jsx`:

```jsx
<LinkPreview onGo={go} onView={(items, index) => setViewer({ items, index })} />
```

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<LinkPreview cardFor={cardFor} />
```
