# ContentCard

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-client-hrafn/apps/web/src/components/site/ProjectCard.jsx#L38-L52`
- **Real-world usages found:** 17 across 15 files in 5 apps
- **Weighted inbound:** 45★ across 15 edges: 15×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-website
- **Drawn by:** CatalogPage, CatalogSearch, CategoryPage, MediaInspector, StudioCreate, StudioCreateAction, which reach kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ParallaxShelf.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/shared/StackLatest.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Stack.jsx` |
| … | | _3 more_ |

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

From `kol-chess/src/screens/Games.jsx`:

```jsx
<ContentCard file={{ id: i.id, name: i.title, icon: 'user' }} media={<Text variant="title" className="truncate px-4">{i.title}</Text>}
                  meta={<span>{`${i.games} ${i.games === 1 ? 'game' : 'games'}`}</span>} selected={picked === i.id} onSelect={() => setPicked(i.id)} onOpen={() => openItem(i)} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<ContentCard key={p.id} file={p} meta={section === 'trash' ? 'In trash, open to restore' : agoShort(p.updated)} onSelect={open} onOpen={open}
          media={<Specimen data-project={p.id} text={specimenText(p)} params={p.params} locks={p.locks} overrides={p.overrides} className="h-25 max-w-67.5 text-oq-96" data-card-specimen={specimenText(p)} />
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
