---
title: Your first page
description: A page from parts
---

## One site and its pieces

| Piece | Part | Package |
|---|---|---|
| The site, whole | `DocsSite` | kol-shell |
| The page | [[reader-page\|ReaderPage]] | kol-shell |
| The left rail | [[docs-rail\|DocsRail]] | kol-shell |
| The front page's cards | `DocsCards` | kol-shell |
| Callouts, in-app links in place | `MarkdownBody` | kol-framework |

![[docs-reader-1440-dark.png|An app's written page, drawn with DocsArticle]]

## Use

```jsx
<DocsSite name="KOL" markSvg={mark} line="Set KOL up." sections={sections} />
```

> [!NOTE]
> It fills the window and stands inside the app's router.
