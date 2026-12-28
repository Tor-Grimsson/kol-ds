# ContentRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-website`
- **Real-world usages found:** 8 across 8 files in 4 apps
- **Weighted inbound:** 24★ across 8 edges: 8×3★
- **Used in:** kol-branding, kol-fxr, kol-mirror, kol-website
- **Drawn by:** CatalogPage, MediaInspector, MediaLibrary, MediaLibraryProvider, StudioCreate, StudioCreateAction, which reach kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevCards.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/MobileStudio.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/shared/StackLatest.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Work.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/prints/PrintsGrid.jsx` |

## Import

```jsx
import { ContentRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<ContentRow
                key={item.name}
                variant="catalog"
                title={copied === item.name ? 'copied!' : item.name}
                detail={item.group}
                thumb={size === 'fit' ? undefined : size}
                minHeight={size === 'fit' ? undefined : Math.max(36, size + 8)}
                media={<RowGlyph item={item} size={size} ground={ground} guide={guide} />
```

From `kol-mirror/src/components/mirror/MobileStudio.jsx`:

```jsx
<ContentRow
                  key={v.id}
                  variant="file"
                  thumb={0}
                  minHeight={ROW}
                  title={v.title}
                  selected={state.activeVariant === v.id}
                  onClick={() => state.selectVariant(v.id)}
                />
```

From `kol-website/apps/foundry/src-c/components/foundry/TypefaceLibraryGridWithVariables.jsx`:

```jsx
<ContentRow
              key={typeface.link}
              variant="typeface"
              title={typeface.name}
              body={typeface.styles}
              detail={typeface.classification}
              date={typeface.year}
              href={base + typeface.link}
              onNavigate={go(typeface.link)}
              footer={<TypefaceAlphabet fontFamily={face.fontFamily} fontStyle={face.fontStyle} />
```

From `kol-fxr/src/pages/DevCards.jsx`:

```jsx
<ContentRow key={f.id} {...homeCard(f)} />
```

From `kol-website/apps/web/src/components/foundry/TypefaceLibraryGridWithVariables.jsx`:

```jsx
<ContentRow
              key={typeface.link}
              variant="typeface"
              title={typeface.name}
              body={typeface.styles}
              detail={typeface.classification}
              date={typeface.year}
              href={typeface.link}
              onNavigate={go(typeface.link)}
              footer={<TypefaceAlphabet fontFamily={face.fontFamily} fontStyle={face.fontStyle} />
```
