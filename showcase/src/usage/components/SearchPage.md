# SearchPage

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** search
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-hq`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-hq/apps/site/src/App.jsx` |

## Import

```jsx
import { SearchPage } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<SearchPage items={searchItems} spaces={SPACES.map((s) => ({ value: s.id, label: s.label }))} />
```
