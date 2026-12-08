# IconLoader

- **Package:** `@kolkrabbi/kol-icons`
- **Category:** flat
- **Real-world usages found:** 102 across 49 files in 4 apps
- **Weighted inbound:** 160★ across 49 edges — 1×5★ · 11×4★ · 37×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-website/apps/web/src/components/sections/blocks/SectionCardItem.jsx` |
| 4 | 11 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 4 | 7 | `kol-fxr/src/docs/DocsPage.jsx` |
| 4 | 5 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 4 | 5 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 4 | 3 | `kol-fxr/src/docs/Blocks.jsx` |
| 4 | 3 | `kol-fxr/src/editor/params/Timeline.jsx` |
| 4 | 3 | `kol-fxr/src/typelab/LeftBar.jsx` |
| 4 | 3 | `kol-fxr/src/typelab/StrokePanel.jsx` |
| 4 | 3 | `kol-fxr/src/typelab/views/InfoBoxes.jsx` |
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

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<IconLoader name="drag-handle" size={size} className={orientation === 'horizontal' ? 'rotate-90' : undefined} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<IconLoader name={NAV.find(([id]) => id === section)[1]} size={40} />
```

From `kol-fxr/src/docs/Blocks.jsx`:

```jsx
<IconLoader name={f.icon} size={18} className="text-text" />
```

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<IconLoader name={layersOpen ? 'chevron-down' : 'chevron-right'} size={12} />
```
