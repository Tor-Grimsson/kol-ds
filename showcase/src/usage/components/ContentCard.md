# ContentCard

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 13 across 12 files in 4 apps
- **Weighted inbound:** 36★ across 12 edges — 12×3★
- **Used in:** kol-branding, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/pages/dev/CardFlipPage.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevCards.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Prints.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ParallaxShelf.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/shared/StackLatest.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Work.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/WorkDetail.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/prints/PrintsGrid.jsx` |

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

From `kol-website/apps/record/src/brand/pages/IconsGallery.jsx`:

```jsx
<ContentCard
                  key={item.name}
                  variant="catalog"
                  ratio="auto"
                  plateRule={false}
                  title={copied === item.name ? 'copied!' : item.name}
                  detail={item.group}
                  media={<Glyph name={item.name} size={size} bgLight={bgLight} guide={guide} />
```

From `kol-fxr/src/pages/DevCards.jsx`:

```jsx
<ContentCard key={f.id} {...homeCard(f)} />
```

From `kol-branding/apps/site/src/pages/BrandGuide.jsx`:

```jsx
<ContentCard key={b.file} variant="article" ratio={`${b.w} / ${b.h}`}
    media={<Board file={b.file} w={b.w} h={b.h} title={b.title || b.file} />
```
