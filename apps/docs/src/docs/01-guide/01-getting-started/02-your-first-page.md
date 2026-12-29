---
title: Your first page
description: A page from parts
---

## One page, three pieces

| Piece | Part | Package |
|---|---|---|
| The page | [[reader-page\|ReaderPage]] | kol-shell |
| The left rail | [[docs-rail\|DocsRail]] | kol-shell |
| The front page's cards | `DocsCards` | kol-shell |
| Callouts, in-app links in place | `MarkdownBody` | kol-framework |

![[docs-reader-1440-dark.png|An app's written page, drawn with DocsArticle]]

## Use

```jsx
<ReaderPage variant="docs" left={<DocsRail sections={sections} current={href} />}
  top={<BrowserTopBar crumbs={['Docs', 'Guide', 'Install']} />} title="Install" lede="Add the packages." source={markdown} toc={toc}
  prev={{ label: 'Previous', title: 'Overview', href: '/docs' }} />
```

> [!NOTE]
> The parent is a flex column with a height. The page scrolls its own column.
