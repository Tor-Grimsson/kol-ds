# DocsArticle

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 3 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Docs.jsx` |
| 3 | 1 | `kol-monitor/src/docs/DocsPage.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |

## Import

```jsx
import { DocsArticle } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx`:

```jsx
<DocsArticle>
        {showFrontmatter && <DocsFrontmatter metadata={doc.metadata} docId={docId} fields={fields} />
```

From `kol-monitor/src/docs/DocsPage.jsx`:

```jsx
<DocsArticle current={page.route} file="Monitor" pages={phone ? FOLDERS : PAGES} onNavigate={(href) =>
```

From `kol-chess/src/screens/Docs.jsx`:

```jsx
<DocsArticle current={page.at} file="Chess" pages={pages} foldersOpen="current" onNavigate={(href) => navigate(href)} phone={phone}
      title={page.title} lede={page.lede} byline={byline} meta={meta}
      crumbs={[{ label: 'Chess', onPress: () => navigate(path('')) }, 'Docs', page.folder && folderOf(page.folder).label, page.label].filter(Boolean)}
      actions={!page.folder && <Button variant="outline" size="xs" onClick={() => navigate(path('play'), { state: { act: 'new', at: Date.now() } })}>Play the bot</Button>}>
      <MarkdownBody variant="docs" source={page.source} resolve={resolve} blocks={BLOCKS} renderLink={renderLink} />
```
