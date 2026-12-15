# WindowLineSwell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |

## Import

```jsx
import { WindowLineSwell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<WindowLineSwell anchor={fxPlusAnchor} onClose={() => setOpen(null)} onPick={(t) => {
          replaceFx(() => {
            beginTransaction()
            sel.map(fxView).forEach((l) => updateLayer(l.id, { content: [...contentOf(l), makeContent('lineSwell', { form: t.form, values: valuesOn(l, t.form, t.values) })] }))
            commitTransaction()
          })
          setOpen(null)
        }} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<WindowLineSwell anchor={fxPlusAnchor} onClose={close} onPick={(t) => {
          const r = makeContent('lineSwell', { form: t.form, values: valuesOn(layer, t.form, t.values) })
          writeContent([...content, r]); setOpen(`fx:${r.key}`); reveal('Effects')
        }} />
```
