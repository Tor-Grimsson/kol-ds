# PhoneCatalog

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { PhoneCatalog } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<PhoneCatalog title="Choose a piece" rows={pickerRows} onPicked={() => setPicker(false)} onClose={layer ? () => setPicker(false) : undefined} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<PhoneCatalog title="Choose a piece" rows={rows} onPicked={() => setCatalog(false)} onClose={() => setCatalog(false)} />
```
