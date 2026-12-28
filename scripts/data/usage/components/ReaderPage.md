# ReaderPage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-fxr
- **Drawn by:** DocsArticle, which reach kol-chess, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/docs/DocsPage.jsx` |

## Import

```jsx
import { ReaderPage } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<ReaderPage bare {...rail} toc={toc}>
          <main className="mx-auto w-full max-w-320 pb-16"><DocsHome title="fxr" onSearch={search} sections={HOME}
            line="How fxr works and how to use it: the frame every screen shares, the Editor and its layers, and the apps beside it." />
```

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<ReaderPage {...rail} crumbs={<Breadcrumb items={crumbs} className="mb-3" />
```

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<ReaderPage {...rail} title="Not here" source="No doc lives at this address. [Back to the docs](/docs)." />
```
