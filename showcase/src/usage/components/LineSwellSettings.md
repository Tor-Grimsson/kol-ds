# LineSwellSettings

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/LineSwellLabs.jsx` |

## Import

```jsx
import { LineSwellSettings } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/LineSwellLabs.jsx`:

```jsx
<LineSwellSettings form={form} spec={spec} values={values} slotStore={slotStore}
        onChange={(name, v) => edit.patch({ [keyOf(name)]: v })} onValues={(vals) => edit.patch(toLayer(vals))} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<LineSwellSettings key={`${row.key}-${row.params.form}`} form={row.params.form} values={row.params.values}
            layerSource={r.hits.every((h) => h.l.type === 'shape' || h.l.type === 'path')}
            onChange={(k, v) => setOn((c) => ({ values: { ...c.params.values, [k]: v } }))} onValues={(values) => setOn(() => ({ values }))} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<LineSwellSettings key={`${row.key}-${row.params.form}`} form={row.params.form} values={row.params.values}
            layerSource={layer.type === 'shape' || layer.type === 'path'}
            onChange={(k, v) => setParams({ values: { ...row.params.values, [k]: v } })} onValues={(values) => setParams({ values })} />
```
