# MarkdownPage

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-branding`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/document/DocumentLibrary.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/App.jsx` |

## Import

```jsx
import { MarkdownPage } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<MarkdownPage key={t.id} source={docSource(t.file)} numbered={t.numbered} toc={toc} linkNotes={t.notes} resolveLink={resolveLink} assetUrl={assetOf(t.file)} />
```

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<MarkdownPage key={name} source={src} toc={toc} resolveLink={resolveLink} assetUrl={assetOf('')} />
```

From `kol-branding/apps/brand/src/document/DocumentLibrary.jsx`:

```jsx
<MarkdownPage key={row.id} source={row.source} {...page} />
```

From `kol-branding/apps/workspace/src/App.jsx`:

```jsx
<MarkdownPage key={shown ? shown.id : active} source={md} toc={false} resolveLink={resolveLink} />
```
