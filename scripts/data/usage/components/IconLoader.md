# IconLoader

- **Package:** `@kolkrabbi/kol-icons`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 100 across 48 files in 7 apps
- **Weighted inbound:** 159★ across 48 edges: 2×5★ · 11×4★ · 35×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** Accordion, AccordionPanel, Alert, AppItemMenuProvider, Avatar, AvatarGroup, Badge, Breadcrumb, ButtonBase, ButtonGrip, CatalogSearch, CodeBlock and 126 more, which reach kol-hq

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
| 4 | 3 | `kol-branding/apps/brand/src/document/DocumentLibrary.jsx` |
| 4 | 3 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 4 | 3 | `kol-chess/src/chess/dashboards/ChessHero.jsx` |
| 4 | 3 | `kol-fxr/src/fx/FxScreen.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNextKol.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/ui/ImageLightbox.jsx` |
| … | | _36 more_ |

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
<IconLoader name={NAV.find(([id]) => id === section)[1]} size={40} />
```

From `kol-fxr/src/typelab/RailSections.jsx`:

```jsx
<IconLoader name={state === 'drawn' ? 'bezier' : 'pen-nib'} size={10} />
```
