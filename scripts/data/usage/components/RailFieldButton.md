# RailFieldButton

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr
- **Drawn by:** RailAct, RailAlignment, RailAppearance, RailDim, RailEffectRow, RailHeadSplit, RailHeaderActions, RailLayout, RailPaintField, RailPosition, RailSizeRow, RailStrokeLine, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Styles.jsx` |

## Import

```jsx
import { RailFieldButton } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<RailFieldButton onClick={() => toggle('color-fill')} aria-label="Edit fill" aria-expanded={open === 'color-fill'} pressed={open === 'color-fill'}
                icon={<span aria-hidden className="size-4 shrink-0 rounded-sm bg-cover bg-center" style={layer.fill.type === 'gradient' || (layer.fill.type === 'image' && layer.fill.src && layer.fill.srcType !== 'video') ? paintBackground({ ...layer.fill, mode: 'fill' }, palette, layer) : undefined} />
```

From `kol-fxr/src/editor/shell/properties/Canvas.jsx`:

```jsx
<RailFieldButton onClick={() => toggle(`fx:${e.key}`)} pressed={open === `fx:${e.key}`} aria-expanded={open === `fx:${e.key}`} muted={!on}
                      icon={<Icon name={FX_ICONS[e.id] ?? 'sparkles'} className="text-oq-64" />
```

From `kol-fxr/src/editor/shell/properties/Styles.jsx`:

```jsx
<RailFieldButton icon={swatch(style, palette)} muted={hidden} onClick={onOpen} aria-label={`Style ${style.name}`}>{style.name}</RailFieldButton>
    )} />
```
