# DocsTopRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/docs/DocsPage.jsx` |

## Import

```jsx
import { DocsTopRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<DocsTopRail markSvg={mark} name="fxr" sections={sections} current={group?.section} onSearch={search} menuOpen={menu} onMenu={() => setMenu(!menu)} onGo={navigate} back={{ label: 'Open fxr', href: '/' }} />
```
