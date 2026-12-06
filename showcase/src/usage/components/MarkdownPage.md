# MarkdownPage

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Real-world usages found:** 12 across 10 files in 3 apps
- **Weighted inbound:** 30★ across 10 edges — 10×3★
- **Used in:** kol-branding, kol-foundry, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/document/src/App.jsx` |
| 3 | 2 | `kol-foundry/tools/kol-kerner/src/pages/Chapter.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/pages/Tools.jsx` |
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

From `kol-branding/apps/document/src/App.jsx`:

```jsx
<MarkdownPage key={t.id} source={docSource(t.file)} numbered={t.numbered} toc={toc} linkNotes={t.notes} resolveLink={resolveLink} assetUrl={assetOf(t.file)} />
```

From `kol-foundry/tools/kol-kerner/src/pages/Chapter.jsx`:

```jsx
<MarkdownPage variant="article" toc="rail" source={'# Not found\n\nNo chapter at this address.'} />
```

From `kol-website/apps/record/src/pages/Clients.jsx`:

```jsx
<MarkdownPage key={d.id} source={d.body} toc={false} />
```

From `kol-branding/apps/document/src/App.jsx`:

```jsx
<MarkdownPage key={name} source={src} toc={toc} resolveLink={resolveLink} assetUrl={assetOf('')} />
```

From `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx`:

```jsx
<MarkdownPage key={row.id} source={row.source} {...page} />
```
