# PopoverPaint

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr
- **Drawn by:** PopoverSolid

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Sections.jsx` |

## Import

```jsx
import { PopoverPaint } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<PopoverPaint
        anchor={fillAnchor}
        open={open === 'color-fill'}
        onClose={closeIf('color-fill')}
        layer={layer}
        palette={palette}
        color={shown(layer.color, palette) ?? undefined}
        opacity={Math.round((layer.fillOpacity ?? 1) * 100)}
        onChange={({ value, opacity }) => edit.patch({ color: value.toLowerCase(), fillOpacity: opacity / 100 })}
      />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<PopoverPaint
        anchor={strokeAnchor}
        open={open === 'color-stroke'}
        onClose={closeIf('color-stroke')}
        layer={layer}
        slot="stroke"
        palette={palette}
        color={shown(layer.stroke, palette) ?? undefined}
        opacity={Math.round((layer.strokeOpacity ?? 1) * 100)}
        onChange={({ value, opacity }) => edit.patch({ stroke: value.toLowerCase(), strokeOpacity: opacity / 100 })}
      />
```

From `kol-fxr/src/editor/shell/properties/Canvas.jsx`:

```jsx
<PopoverPaint anchor={pageAnchor} open={painting} onClose={() => setPainting(false)} paint={pagePaint} onPaint={setPagePaint} kinds={BOX_KINDS} palette={palette}
          color={resolved?.toUpperCase()} opacity={alpha} onChange={({ value, opacity: o }) => write(withAlpha(value.toLowerCase(), o))} />
```

From `kol-fxr/src/editor/shell/properties/Sections.jsx`:

```jsx
<PopoverPaint anchor={anchor} open={open} onClose={() => setOpen(false)} layer={layer} layers={layers} slot={slot} kinds={kinds} palette={palette}
        color={hex && /^#/.test(hex) ? hex.toUpperCase() : undefined} opacity={Math.round(opacity ?? 100)}
        onChange={({ value, opacity: o }) => { onColor(value.toLowerCase()); if (o !== Math.round(opacity ?? 100)) onOpacity?.(o) }} />
```
