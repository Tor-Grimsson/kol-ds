# MarkdownBody

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 3 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor
- **Drawn by:** ReaderPage, which reach kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Docs.jsx` |
| 3 | 1 | `kol-fxr/src/docs/DocsPage.jsx` |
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

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<MarkdownBody key={pathname} variant="docs" source={page ? source : 'No doc lives at this address. [Back to the docs](/docs).'} featureOf={featureOf} />
```

From `kol-monitor/src/docs/DocsPage.jsx`:

```jsx
<MarkdownBody key={page.route} variant="docs" className={page.module ? PICTURE : ''} source={textOf(page)} resolve={resolverOf(page, headingId)} blocks={BLOCKS} renderLink={renderLink} />
```
