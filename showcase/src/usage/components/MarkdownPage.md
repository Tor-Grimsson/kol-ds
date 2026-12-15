# MarkdownPage

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 10 across 9 files in 2 apps
- **Weighted inbound:** 27★ across 9 edges — 9×3★
- **Used in:** kol-branding, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Clients.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Finances.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Opportunities.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/PortfolioProject.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Prints.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Studio.jsx` |

## Import

```jsx
import { MarkdownPage } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<MarkdownPage key={t.id} source={docSource(t.file)} numbered={t.numbered} toc={toc} linkNotes={t.notes} resolveLink={resolveLink} assetUrl={assetOf(t.file)} />
```

From `kol-website/apps/record/src/pages/Clients.jsx`:

```jsx
<MarkdownPage key={d.id} source={d.body} toc={false} />
```

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<MarkdownPage key={name} source={src} toc={toc} resolveLink={resolveLink} assetUrl={assetOf('')} />
```

From `kol-branding/apps/workspace/src/App.jsx`:

```jsx
<MarkdownPage key={shown ? shown.id : active} source={md} toc={false} resolveLink={resolveLink} />
```

From `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx`:

```jsx
<MarkdownPage key={row.id} source={row.source} {...page} />
```
