# ContentCollection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 25 across 17 files in 3 apps
- **Weighted inbound:** 53★ across 17 edges — 2×4★ · 15×3★
- **Used in:** kol-branding, kol-chess, kol-website
- **Drawn by:** CategoryPage

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 2 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/shared/StackLatest.jsx` |
| 3 | 2 | `kol-website/apps/web/src/routes/Work.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-chess/src/play/PlayLobby.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |
| … | | _5 more_ |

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
