# PopoverEffect

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 6 across 4 files in 1 apps
- **Weighted inbound:** 13★ across 4 edges: 1×4★ · 3×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/InkPopover.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TunePopover.jsx` |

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

From `kol-fxr/src/typelab/InkPopover.jsx`:

```jsx
<PopoverEffect anchor={anchor} open={open} onClose={onClose} name="Ink" icon="pen-nib" width={240}
      foot={<div className="flex flex-col gap-2" data-ink-popover>
        {row('Ink on all glyphs', onAll, 'data-ink-all')}
        {row('Ink on this glyph', onThis, 'data-ink-this')}
        {row('Expand', onExpand, 'data-ink-expand')}
      </div>} />
```

From `kol-fxr/src/typelab/TunePopover.jsx`:

```jsx
<PopoverEffect anchor={anchor} open={!!s} onClose={onClose} name="Tune" icon="bezier" width={280}
      tabs={TABS.map((t) => t.label)} tab={label(s?.tab)} onTab={(word) => store.set({ tab: TABS.find((t) => t.label === word).value })}
      foot={s && <div className="-mx-4 -mb-4 [&_.kol-section--rail]:before:hidden" data-tune-popover><TunePanels store={store} shape />
```
