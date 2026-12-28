# DocHeader

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** docs
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-hq`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-hq
- **Drawn by:** DocumentationReader, which reach kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-hq/apps/site/src/App.jsx` |

## Import

```jsx
import { DocHeader } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<DocHeader eyebrow="kol-hq" title="Estate docs" lede="Documentation from across the kol repos, one space per repo." />
```

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<DocHeader eyebrow="Repo" title={space} lede={`${searchItems.filter((i) => i.space === space).length} docs`} />
```
