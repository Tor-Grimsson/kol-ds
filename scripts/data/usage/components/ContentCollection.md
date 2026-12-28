# ContentCollection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 21 across 13 files in 2 apps
- **Weighted inbound:** 41★ across 13 edges: 2×4★ · 11×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** CategoryPage

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 2 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 2 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/shared/StackLatest.jsx` |
| 3 | 2 | `kol-website/apps/web/src/routes/Work.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/prints/PrintsGrid.jsx` |
| … | | _1 more_ |

## Import

```jsx
import { ContentCollection } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/App.jsx`:

```jsx
<ContentCollection min="280px">
        {APPS.map((a) => (
          <ContentCard key={a.id} variant="article" ratio="16 / 9" eyebrow={a.eyebrow} title={a.label} body={a.body}
            media={a.media && <img src={a.media} alt="" className="size-full object-cover" />
```

From `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx`:

```jsx
<ContentCollection form={mode === 'card' ? 'grid' : 'list'} cols={{ md: 2, lg: 4 }} gap={24}>
          {weights.map((w) => (
            <TypefaceVariablePreview
              key={`${typeface.name}-${w.weight}`}
              typeface={typeface}
              weight={w.weight}
              weightValue={w.value}
              variant={mode}
            />
```

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<ContentCollection form="grid" {...cols}>
            {rows.map((item) => <Tile key={item.name} item={item} size={size} ground={ground} guide={guide} copied={copied} onCopy={onTile} labels={labels} selecting={selecting} selected={selectedSet.has(item.name)} onContextMenu={contextMenu} />
```

From `kol-branding/apps/site/src/pages/BrandGuide.jsx`:

```jsx
<ContentCollection min="360px" className="mt-12">
            {g.boards.map((b) => card(b, `/guide/${page.id}/${boardSlug(b.file)}`, navigate))}
          </ContentCollection>
```

From `kol-branding/apps/site/src/pages/BrandGuide.jsx`:

```jsx
<ContentCollection min="260px" className="mt-12">
            {uses.map((b) => card(b, `/guide/${b.page}/${boardSlug(b.file)}`, navigate))}
          </ContentCollection>
```
