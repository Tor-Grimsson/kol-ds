# StudioCreateAction

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-mirror/src/pages/CreatePage.jsx` |

## Import

```jsx
import { StudioCreateAction } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-mirror/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="flip-vertical" label="Patch table" pressed={patchTable} onClick={() => channels.length && setPatchTable((v) => !v)} />
```

From `kol-mirror/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="grid" label="Case preview" pressed={showCase} onClick={() => setShowCase((v) => !v)} />
```

From `kol-mirror/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="x" label="Clear the mixer" onClick={clear} />
```
