# Folio

- **Package:** `@kolkrabbi/kol-folio`
- **Category:** flat
- **Family:** Reader
- **Tags:** `family/reader` `used-by/kol-website`
- **Origin:** `kol-website/apps/record/src/App.jsx (ResumeProvider, /resume routes)`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/app.jsx` |

## Import

```jsx
import { Folio } from '@kolkrabbi/kol-folio'
```

## Real usage

From `kol-website/apps/record/src/app.jsx`:

```jsx
<Folio client={folioClient} library={{ BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }} pages={PAGES} places={PLACES} account={account} />
```
