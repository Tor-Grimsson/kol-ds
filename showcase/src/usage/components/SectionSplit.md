# SectionSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-atlas, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/About.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/LeftRail.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/RailSections.jsx` |

## Import

```jsx
import { SectionSplit } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/RailSections.jsx`:

```jsx
<SectionSplit token="kol-type-layers">
      {layerOps && <LayersPanel ch={letterCh} ops={layerOps} onAdd={() => lab.update((p) => addLayer(p, letterCh))} />
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<SectionSplit layout="Media left" media={<div className="aspect-4/3 overflow-hidden rounded-md"><Photo src={img('people-landmannalaugar.jpg')} ramp="oxide" dot={4} width={1200} height={900} alt={ABOUT_BUILT.alt} />
```

From `kol-fxr/src/editor/ui/LeftRail.jsx`:

```jsx
<SectionSplit token="kol-kolbox-pages">{pagesSection}{layersSection}</SectionSplit> : <>{pagesSection}{layersSection}</>
```
