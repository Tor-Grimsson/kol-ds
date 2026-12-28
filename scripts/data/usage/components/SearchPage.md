# SearchPage

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** search
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-hq` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-hq, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-hq/apps/site/src/App.jsx` |
| 3 | 1 | `kol-monitor/src/App.jsx` |

## Import

```jsx
import { SearchPage } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<SearchPage items={searchItems} spaces={SPACES.map((s) => ({ value: s.id, label: s.label }))} />
```

From `kol-monitor/src/App.jsx`:

```jsx
<SearchPage />
```
