# DocSection

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** docs
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-website
- **Drawn by:** DocumentationReader

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |

## Import

```jsx
import { DocSection } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx`:

```jsx
<DocSection key={id} id={id} title={heading}>
            {blocks.map((block, index) => renderBlock(block, `${id}-${block.type}-${index}`))}
          </DocSection>
```
