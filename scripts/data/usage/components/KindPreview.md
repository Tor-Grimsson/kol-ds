# KindPreview

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-branding` `used-by/kol-website`
- **Origin:** `kol-r2b2 on kol-component 0.100.1`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** DocumentEditor, Files, MarkdownBody, MediaInspector, MediaViewer, which reach kol-chess, kol-chrome-vcap, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/FileFormats.jsx` |
| 3 | 1 | `kol-website/apps/media/src/KindOverview.jsx` |

## Import

```jsx
import { KindPreview } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/fixtures/media-fixture/src/FileFormats.jsx`:

```jsx
<KindPreview fit="tile" o={sample} urlOf={() => url} />
```

From `kol-website/apps/media/src/KindOverview.jsx`:

```jsx
<KindPreview o={entry} urlOf={() => url} />
```
