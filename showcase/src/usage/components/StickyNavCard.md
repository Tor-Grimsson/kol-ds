# StickyNavCard

- **Package:** `@kolkrabbi/kol-content`
- **Category:** prose
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/routes/StackArticle.jsx` |

## Import

```jsx
import { StickyNavCard } from '@kolkrabbi/kol-content'
```

## Real usage

From `kol-website/apps/web/src/routes/StackArticle.jsx`:

```jsx
<StickyNavCard
                            heading={section.heading}
                            body={section.body}
                            bullets={section.bullets}
                            index={index}
                            isActive={isActive}
                            collapsed={collapsed}
```
