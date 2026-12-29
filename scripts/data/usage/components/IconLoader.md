# IconLoader

- **Package:** `@kolkrabbi/kol-icons`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 92 across 49 files in 7 apps
- **Weighted inbound:** 161★ across 49 edges: 2×5★ · 10×4★ · 37×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** Accordion, AccordionPanel, Alert, AppItemMenuProvider, Avatar, AvatarGroup, Badge, Breadcrumb, ButtonBase, ButtonGrip, CatalogSearch, CodeBlock and 112 more, which reach kol-chrome-vcap, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionCardItem.jsx` |
| 5 | 3 | `kol-website/apps/web/src/components/sections/blocks/SectionCardItem.jsx` |
| 4 | 5 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 4 | 5 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Behaviours.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/document/DocumentLibrary.jsx` |
| 4 | 3 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 4 | 3 | `kol-chess/src/chess/dashboards/ChessHero.jsx` |
| 4 | 3 | `kol-fxr/src/fx/FxScreen.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNextKol.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/ui/ImageLightbox.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx` |
| … | | _37 more_ |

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

From `kol-branding/apps/brand/src/deck/DeckEditor.jsx`:

```jsx
<IconLoader name="drag-handle" size={size} className={orientation === 'horizontal' ? 'rotate-90' : undefined} />
```

From `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx`:

```jsx
<IconLoader name={timeIcon} variant="solid" size={24} className="text-oq-64 @max-xl:size-4!" />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<IconLoader name="plus" size={26} className="text-oq-96" />
```

From `kol-fxr/src/typelab/RailSections.jsx`:

```jsx
<IconLoader name={state === 'drawn' ? 'bezier' : 'pen-nib'} size={10} />
```
