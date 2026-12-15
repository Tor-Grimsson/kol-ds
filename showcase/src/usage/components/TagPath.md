# TagPath

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** tags
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-hq` `used-by/kol-website`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-hq, kol-website
- **Drawn by:** DocsFrontmatter, DocumentationReader, TagModeOverlay

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-hq/apps/site/src/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocsFrontmatter.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/tags/TagModeOverlay.jsx` |

## Import

```jsx
import { TagPath } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<TagPath tag={tag} />
```
