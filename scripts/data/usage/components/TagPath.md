# TagPath

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** tags
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-website
- **Drawn by:** DocumentationReader, TagModeOverlay

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocsFrontmatter.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/tags/TagModeOverlay.jsx` |

## Import

```jsx
import { TagPath } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/docs/DocsFrontmatter.jsx`:

```jsx
<TagPath tag={tag} />
```
