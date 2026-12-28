# FontWindow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Type lab
- **Tags:** `family/type-lab` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |

## Import

```jsx
import { FontWindow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/TypeScreen.jsx`:

```jsx
<FontWindow onClose={() => setFontOpen(false)} lab={{ params, setParam, randomise, resetParams, paramLocks, toggleParamLock, setNib: (on) => setParams((p) => ({ ...p, nib: on })), setEnds: (v) => setParams((p) => ({ ...p, ends: v })), nibs, addNib, setNamed, removeNib, project, update, focus, target, lockOn, toggleLock, kern, kernOf }} />
```
