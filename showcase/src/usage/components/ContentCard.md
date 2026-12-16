# ContentCard

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-client-hrafn/apps/web/src/components/site/ProjectCard.jsx#L38-L52`
- **Real-world usages found:** 19 across 17 files in 4 apps
- **Weighted inbound:** 51★ across 17 edges — 17×3★
- **Used in:** kol-branding, kol-fxr, kol-monitor, kol-website
- **Drawn by:** CatalogHome, CatalogLibrary, CatalogPage, CatalogSearch, CategoryPage, ContentItem, MediaInspector, ParallaxShelf, PrintsGrid, StudioCreate, StudioCreateAction, which reach kol-atlas, kol-hq, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 2 | `kol-monitor/src/pages/dev/CardFlipPage.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevCards.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Prints.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ParallaxShelf.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| … | | _5 more_ |

## Import

```jsx
import { ContentCard } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/App.jsx`:

```jsx
<ContentCard key={a.id} variant="article" ratio="16 / 9" eyebrow={a.eyebrow} title={a.label} body={a.body}
            media={a.media && <img src={a.media} alt="" className="size-full object-cover" />
```

From `kol-monitor/src/pages/dev/CardFlipPage.jsx`:

```jsx
<ContentCard
                  key={name}
                  variant="app"
                  title={name}
                  date={Date.parse('2026-10-24')}
                  media={front.src}
                  back={back.src}
                  backReveal={mode}
                  mark={{ icon: 'nav-rack', label: 'Patch' }}
                  fit="cover"
                />
```

From `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx`:

```jsx
<ContentCard
                key={typeface.link}
                variant="typeface"
                title={typeface.name}
                body={typeface.styles}
                href={base + typeface.link}
                onNavigate={go(typeface.link)}
                media={
                  <div className="w-
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<ContentCard file={{ id: item.id, name: item.title, icon: 'folder' }} meta={<span>Edited {ago(item.modified)}</span>} onOpen={() => openHit(item)} />
```

From `kol-branding/apps/site/src/pages/BrandGuide.jsx`:

```jsx
<ContentCard key={b.file} variant="article" ratio={`${b.w} / ${b.h}`}
    media={<Board file={b.file} w={b.w} h={b.h} title={b.title || b.file} />
```
