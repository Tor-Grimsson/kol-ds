# ContentCollection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 17 across 13 files in 3 apps
- **Weighted inbound:** 39★ across 13 edges — 13×3★
- **Used in:** kol-branding, kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/shared/StackLatest.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-chess/src/play/PlayLobby.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/LibraryLocal.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Prints.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Work.jsx` |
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

From `kol-chess/src/play/PlayLobby.jsx`:

```jsx
<ContentCollection cols={3} minCol="360px" gap={8}>
          {OPPONENTS.map((o) => (
            <OpponentRow
              key={o.key}
              opponent={o}
              positions={positions[o.key]}
              onPick={onPickOpponent}
            />
```

From `kol-website/apps/record/src/brand/pages/IconsGallery.jsx`:

```jsx
<ContentCollection form={list ? 'list' : 'grid'} cols={6}>
              {rows.map((item) => list ? (
                <ContentRow
                  key={item.name}
                  variant="catalog"
                  title={copied === item.name ? 'copied!' : item.name}
                  detail={item.group}
                  onClick={() => copy(item.name)}
                />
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
