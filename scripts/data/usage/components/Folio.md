# Folio

- **Package:** `@kolkrabbi/kol-folio`
- **Category:** flat
- **Family:** Reader
- **Tags:** `family/reader` `used-by/kol-hq` `used-by/kol-website`
- **Origin:** `kol-website/apps/record/src/App.jsx (ResumeProvider, /resume routes)`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-hq/apps/folio-hq/src/App.jsx` |
| 3 | 1 | `kol-website/apps/record/src/app.jsx` |

## Import

```jsx
import { Folio } from '@kolkrabbi/kol-folio'
```

## Real usage

From `kol-hq/apps/folio-hq/src/App.jsx`:

```jsx
<Folio client={client} library={library} pages={PAGES} account={{ name: 'Kolkrabbi', initial: 'K' }} />
```

From `kol-website/apps/record/src/app.jsx`:

```jsx
<Folio client={folioClient} library={{ BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }} pages={PAGES} places={PLACES} account={account} />
```
