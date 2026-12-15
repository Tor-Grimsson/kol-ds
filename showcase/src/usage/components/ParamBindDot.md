# ParamBindDot

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |

## Import

```jsx
import { ParamBindDot } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<ParamBindDot align="start" bound={bound} label={param.label ?? param.key} minWidth={220}
      tooltip={bound ? `Modulated (${mode}) — shape it in the Animation tab` : 'Modulate'}
      items={entries.map((e) => ({ label: e.label, checked: mode === e.value, onClick: () => pick(e.value) }))} />
```
