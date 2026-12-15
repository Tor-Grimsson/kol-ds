# PopoverEffect

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 4 across 2 files in 1 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |

## Import

```jsx
import { PopoverEffect } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<PopoverEffect
          key={openFx.key}
          anchor={fxRowAnchor}
          open
          onClose={closeIf(`fx:${openFx.key}`)}
          name={openFx.label}
          icon={openFx.icon ?? 'sliders-rows'}
          {...fxSettings}
        />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<PopoverEffect
          anchor={headAnchor}
          open
          onClose={closeIf('shape-params')}
          name="Shape parameters"
          icon="sliders-rows"
          params={shapeParams.map(({ when: _w, ...p }) => p)}
          values={Object.fromEntries(shapeParams.map((p) => [p.key, layer[p.key] ?? p.default]))}
          onChange={(k, v) => set(k, v)}
        />
```

From `kol-fxr/src/editor/shell/properties/Canvas.jsx`:

```jsx
<PopoverEffect key={openFx.key} anchor={fxRowAnchor ?? fxPlusAnchor} open onClose={closeIf(`fx:${openFx.key}`)}
          name={def?.label ?? openFx.id} icon={FX_ICONS[openFx.id] ?? 'sparkles'}
          params={def?.params ?? []}
          values={{ ...Object.fromEntries((def?.params ?? []).map((p) =>
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<PopoverEffect key={openFx.key} anchor={fxRowAnchor} open onClose={closeIf(`fx:${openFx.key}`)} name={openFx.label} icon={openFx.icon ?? 'sliders-rows'} {...fxSettings} />
```
