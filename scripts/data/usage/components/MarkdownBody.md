# MarkdownBody

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-chess` `used-by/kol-chrome-vcap` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess, kol-chrome-vcap, kol-monitor
- **Drawn by:** DocsCopyPage, DocsHome, DocsSearchField, DocsSite, DocsTopRail, ReaderPage, which reach kol-fxr, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Docs.jsx` |
| 3 | 1 | `kol-chrome-vcap/web/options/Options.jsx` |
| 3 | 1 | `kol-chrome-vcap/web/src/App.jsx` |
| 3 | 1 | `kol-monitor/src/docs/DocsPage.jsx` |

## Import

```jsx
import { MarkdownBody } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-chess/src/screens/Docs.jsx`:

```jsx
<MarkdownBody variant="docs" source={page.source} resolve={resolve} blocks={BLOCKS} renderLink={renderLink} />
```

From `kol-chrome-vcap/web/options/Options.jsx`:

```jsx
<MarkdownBody variant="docs" source={SOURCE} blocks={BLOCKS} />
```

From `kol-monitor/src/docs/DocsPage.jsx`:

```jsx
<MarkdownBody key={page.route} variant="docs" className={page.module ? PICTURE : ''} source={textOf(page)} resolve={resolverOf(page, headingId)} blocks={BLOCKS} renderLink={renderLink} />
```

From `kol-chrome-vcap/web/src/App.jsx`:

```jsx
<MarkdownBody variant="docs" source={SOURCE} />
```
