# DocSection

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** docs
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-hq` `used-by/kol-website`
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-hq, kol-website
- **Drawn by:** DocumentationReader

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-hq/apps/site/src/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |

## Import

```jsx
import { DocSection } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<DocSection id="repos" title="Repos">
        <LinkList items={SPACES.map((s) => [s.path, s.label, `${searchItems.filter((i) => i.space === s.id).length} docs`])} />
```

From `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx`:

```jsx
<DocSection key={id} id={id} title={heading}>
            {blocks.map((block, index) => renderBlock(block, `${id}-${block.type}-${index}`))}
          </DocSection>
```

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<DocSection id="chapters" title="Chapters">
        <LinkList items={tree.map((g) => [g.children[0]?.path, g.category && g.label !== g.category ? `${g.category} / ${g.label}` : g.label, `${g.children.length} page${g.children.length === 1 ? '' : 's'}`])} />
```
