# TagGraph

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** tags
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website
- **Drawn by:** TagModeOverlay, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/workshop/tags/TagModeOverlay.jsx` |

## Import

```jsx
import { TagGraph } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/tags/TagModeOverlay.jsx`:

```jsx
<TagGraph
                  docs={hasFilters ? filteredDocs : inventory}
                  allDocs={inventory}
                  activeTag={activeTag}
                  onTagClick={(tag) => toggleTag(tag)}
                  tagHref={tagHref}
                />
```
