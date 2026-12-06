# Figure

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 6 across 6 files in 3 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-atlas, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/docs/blocks/Code.jsx` |
| 3 | 1 | `kol-fxr/src/writer/Writer.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioDocument.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioWrite.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/prose/ImageBlock.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/prose/VideoBlock.jsx` |

## Import

```jsx
import { Figure } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/content/prose/ImageBlock.jsx`:

```jsx
<Figure label={label} caption={caption}>
      <ProseImage
        image={value}
        alt={alt || ''}
        imageUrl={imageUrl}
        className="w-full h-full object-cover"
      />
```

From `kol-atlas/apps/website/src/site/docs/blocks/Code.jsx`:

```jsx
<Figure label={DOCS.run} />
```

From `kol-fxr/src/writer/Writer.jsx`:

```jsx
<Figure variant="folio" {...figureOf(props)} />
```

From `kol-website/apps/web/src/components/content/prose/VideoBlock.jsx`:

```jsx
<Figure label={value?.label} caption={value?.caption} aspect={embedSrc ? '16/9' : ''}>
      {embedSrc ? (
        <iframe
          src={embedSrc}
          title={value?.label || value?.caption || 'Embedded video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
```

From `kol-website/apps/record/src/folio/FolioDocument.jsx`:

```jsx
<Figure {...props} />
```
