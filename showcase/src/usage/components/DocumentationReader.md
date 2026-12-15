# DocumentationReader

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** docs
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
| 3 | 1 | `kol-website/apps/web/src/routes/workshop/WorkshopPage.jsx` |

## Import

```jsx
import { DocumentationReader } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-website/apps/web/src/routes/workshop/WorkshopPage.jsx`:

```jsx
<DocumentationReader
      inventory={PAGE_INVENTORY}
      modules={PAGE_MODULES}
      docHref={pageHref}
      docId={id}
      rail={false}
      fields={FIELDS}
      actions={actions}
      routes={{ docsIndex: '/workshop' }}
    />
```

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<DocumentationReader inventory={docs} modules={DOC_MODULES} docHref={hrefOf} routes={{ docsIndex: `/${space}` }} blocks={cardBlocks} />
```
