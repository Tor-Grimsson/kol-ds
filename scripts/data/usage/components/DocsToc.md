# DocsToc

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-branding`
- **Origin:** `kol-monorepo/apps/web/src/components/workshop/docs/DocsToc.jsx#L1-L63`
- **Real-world usages found:** 7 across 6 files in 1 apps
- **Weighted inbound:** 18★ across 6 edges: 6×3★
- **Used in:** kol-branding
- **Drawn by:** DocsArticle, MarkdownPage, ReaderPage, which reach kol-chess, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/hub/PageToc.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/Brand.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutText.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutType.jsx` |

## Import

```jsx
import { DocsToc } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/site/src/hub/PageToc.jsx`:

```jsx
<DocsToc variant="rail" toc={toc} onNavigate={scrollToAnchor} className="hidden xl:flex" />
```

From `kol-branding/packages/kol-styleguide/src/Brand.jsx`:

```jsx
<DocsToc key={view} variant="rail" toc={brandToc(brand, view)} onNavigate={scrollToAnchor} className="hidden xl:flex" />
```

From `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx`:

```jsx
<DocsToc variant="rail" toc={guideToc(brand, sections)} onNavigate={scrollToAnchor} className="hidden xl:flex" />
```

From `kol-branding/packages/kol-styleguide/src/LayoutText.jsx`:

```jsx
<DocsToc toc={toc} variant="rail" className="[&_.kol-toc-child]:h-4" />
```

From `kol-branding/packages/kol-styleguide/src/LayoutType.jsx`:

```jsx
<DocsToc toc={SCALE_TOC} variant="rail" className="[&_.kol-toc-child]:h-4" />
```
