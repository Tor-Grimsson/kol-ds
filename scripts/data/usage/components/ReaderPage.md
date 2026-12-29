# ReaderPage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chrome-vcap`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chrome-vcap
- **Drawn by:** DocsArticle, DocsCopyPage, DocsHome, DocsSearchField, DocsSite, DocsTopRail, which reach kol-chess, kol-fxr, kol-hq, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chrome-vcap/web/options/Options.jsx` |

## Import

```jsx
import { ReaderPage } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chrome-vcap/web/options/Options.jsx`:

```jsx
<ReaderPage title="vcap" lede="skinless tab recording, driven from the devtools console." meta={`v${chrome.runtime.getManifest().version}`} toc={TOC}>
        <MarkdownBody variant="docs" source={SOURCE} blocks={BLOCKS} />
```
