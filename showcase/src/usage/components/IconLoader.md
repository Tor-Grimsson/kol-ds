# IconLoader

- **Package:** `@kolkrabbi/kol-icons`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 83 across 38 files in 4 apps
- **Weighted inbound:** 127★ across 38 edges — 2×5★ · 9×4★ · 27×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-website
- **Drawn by:** ActionButton, AlignmentGrid, AppCarousel, AppFloatNav, AppItemMenuProvider, Avatar, Badge, ButtonGrip, ButtonSplit, Card, CardFeatureItem, CatalogSearch and 165 more, which reach kol-atlas, kol-chess, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionCardItem.jsx` |
| 5 | 3 | `kol-website/apps/web/src/components/sections/blocks/SectionCardItem.jsx` |
| 4 | 11 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 4 | 5 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 4 | 5 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Behaviours.jsx` |
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNextKol.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/ui/ImageLightbox.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx` |
| 3 | 2 | `kol-branding/fixtures/media-fixture/src/FileFormats.jsx` |
| … | | _26 more_ |

## Import

```jsx
import { IconLoader } from '@kolkrabbi/kol-icons'
```

## Real usage

From `kol-website/apps/web/src/components/workshop/exhibit/ExhibitLinkCard.jsx`:

```jsx
<IconLoader
            name={icon}
            size={64}
            className="text-auto transition-transform duration-300 group-hover:scale-105"
          />
```

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<IconLoader name="drag-handle" size={size} className={orientation === 'horizontal' ? 'rotate-90' : undefined} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<IconLoader name={NAV.find(([id]) => id === section)[1]} size={40} />
```

From `kol-fxr/src/typelab/RailSections.jsx`:

```jsx
<IconLoader name={state === 'drawn' ? 'bezier' : 'pen-nib'} size={10} />
```

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<IconLoader name={layersOpen ? 'chevron-down' : 'chevron-right'} size={12} />
```
