# ContinueCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/folio/FolioIdentity.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioLibrary.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioShelf.jsx` |

## Import

```jsx
import { ContinueCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/record/src/folio/FolioIdentity.jsx`:

```jsx
<ContinueCard {...IN_PROGRESS[0]} className="w-full" />
```

From `kol-website/apps/record/src/folio/FolioLibrary.jsx`:

```jsx
<ContinueCard key={p.book.title} {...p} />
```

From `kol-website/apps/record/src/folio/FolioShelf.jsx`:

```jsx
<ContinueCard key={r.doc.key} {...r} />
```
