# DocsSite

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-fxr` `used-by/kol-hq`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/docs/DocsPage.jsx` |
| 3 | 1 | `kol-hq/apps/docs-hq/src/App.jsx` |

## Import

```jsx
import { DocsSite } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<DocsSite name="fxr" markSvg={mark} home="/docs" sections={SECTIONS} unlisted={UNLISTED} back={{ label: 'Open fxr', href: '/' }} featureOf={featureOf}
      line="How fxr works and how to use it: the frame every screen shares, the Editor and its layers, and the apps beside it." />
```

From `kol-hq/apps/docs-hq/src/App.jsx`:

```jsx
<DocsSite name="Estate" line="Documentation from across the kol repos, one space per repo." sections={sections} resolve={resolve} />
```
